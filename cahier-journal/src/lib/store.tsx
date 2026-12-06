/**
 * Store applicatif (contexte React)
 * ---------------------------------
 * Source unique de vérité côté interface. Charge les réglages et toutes les
 * journées depuis IndexedDB au démarrage (échelle personnelle : peu de
 * données → tout en mémoire, lecture instantanée), puis persiste chaque
 * modification automatiquement (autosave anti-rebond).
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Day, Plan, Reminder, Ritual, Sequence, Settings, StudentNote, Template } from "./types";
import { SCHEMA_VERSION } from "./types";
import {
  daysDB,
  isStorageAvailable,
  plansDB,
  remindersDB,
  ritualsDB,
  sequencesDB,
  settingsDB,
  studentNotesDB,
  templatesDB,
  wipeAll,
} from "./db";
import { defaultSettings } from "./defaults";
import { syncFromCloud, type SyncResult } from "./cloud";
import { SEQUENCES_PLAN } from "./sequencesPlan";
import { emptyActivity } from "./factory";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

/**
 * Robustesse des données : d'anciennes journées (ou des données synchronisées
 * d'une version antérieure) peuvent contenir des champs attendus en TABLEAU
 * mais stockés en chaîne (ex. roleEnseignant). Les rendus (PrintDay, fiche de
 * prép…) font .map()/.join() dessus → plantage de toute la journée. On
 * normalise à la lecture pour ne jamais planter, quelle que soit la donnée. */
function toStrArray(v: unknown): string[] {
  if (Array.isArray(v)) return v.filter((x) => typeof x === "string");
  if (typeof v === "string") return v.trim() ? [v] : [];
  return [];
}
export function normalizeDay(d: Day): Day {
  if (!d || !Array.isArray(d.slots)) return d;
  return {
    ...d,
    slots: d.slots.map((s, i) => {
      const activities = (Array.isArray(s.activities) ? s.activities : []).map((a) => ({
        ...a,
        niveaux: toStrArray(a.niveaux),
        organisation: toStrArray(a.organisation),
        roleEnseignant: toStrArray(a.roleEnseignant),
        deroulement: Array.isArray(a.deroulement) ? a.deroulement : [],
      }));
      return {
        ...s,
        // id manquant → tous les créneaux auraient le même id (undefined) et
        // s'écraseraient mutuellement à la moindre édition. On en garantit un, stable.
        id: s.id || `slot-${s.start || "x"}-${s.end || i}`,
        // discipline du créneau absente → on la déduit de la 1re activité, pour
        // que la matière (nom + couleur) s'affiche bien dans la journée.
        disciplineId:
          s.disciplineId ||
          (activities[0] as { disciplineId?: string } | undefined)?.disciplineId ||
          "",
        activities,
      };
    }),
  };
}

interface StoreValue {
  ready: boolean;
  storageOK: boolean;
  settings: Settings;
  daysMap: Record<string, Day>;
  templates: Template[];
  plans: Plan[];
  sequences: Sequence[];
  rituals: Ritual[];
  reminders: Reminder[];
  studentNotes: StudentNote[];
  saveStatus: SaveStatus;

  saveSettings: (next: Settings) => void;
  saveDay: (day: Day) => void;
  removeDay: (date: string) => Promise<void>;
  saveTemplate: (t: Template) => Promise<void>;
  removeTemplate: (id: string) => Promise<void>;
  savePlan: (p: Plan) => void;
  removePlan: (id: string) => Promise<void>;
  saveSequence: (s: Sequence) => void;
  removeSequence: (id: string) => Promise<void>;
  saveRitual: (r: Ritual) => void;
  removeRitual: (id: string) => Promise<void>;
  saveReminder: (r: Reminder) => Promise<void>;
  removeReminder: (id: string) => Promise<void>;
  saveStudentNote: (n: StudentNote) => Promise<void>;
  removeStudentNote: (studentId: string) => Promise<void>;
  flush: () => Promise<void>;
  reloadAll: () => Promise<void>;
  resetEverything: () => Promise<void>;
  syncCloud: (overwrite?: boolean) => Promise<SyncResult>;
  lastCloudSync: number | null;
}

const StoreContext = createContext<StoreValue | null>(null);

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore doit être utilisé dans <StoreProvider>.");
  return ctx;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [storageOK] = useState(isStorageAvailable());
  const [settings, setSettings] = useState<Settings>(defaultSettings());
  const [daysMap, setDaysMap] = useState<Record<string, Day>>({});
  const [templates, setTemplates] = useState<Template[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [sequences, setSequences] = useState<Sequence[]>([]);
  const [rituals, setRituals] = useState<Ritual[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [studentNotes, setStudentNotes] = useState<StudentNote[]>([]);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [lastCloudSync, setLastCloudSync] = useState<number | null>(null);
  const autoSyncDone = useRef(false);
  const seedDone = useRef(false);

  // --- File d'attente d'autosave (anti-rebond) ---
  const pendingDays = useRef<Map<string, Day>>(new Map());
  const pendingPlans = useRef<Map<string, Plan>>(new Map());
  const pendingSequences = useRef<Map<string, Sequence>>(new Map());
  const pendingRituals = useRef<Map<string, Ritual>>(new Map());
  const pendingSettings = useRef<Settings | null>(null);
  const timer = useRef<number | null>(null);

  const flush = useCallback(async () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    const days = Array.from(pendingDays.current.values());
    const plansList = Array.from(pendingPlans.current.values());
    const seqList = Array.from(pendingSequences.current.values());
    const ritList = Array.from(pendingRituals.current.values());
    const s = pendingSettings.current;
    pendingDays.current.clear();
    pendingPlans.current.clear();
    pendingSequences.current.clear();
    pendingRituals.current.clear();
    pendingSettings.current = null;
    if (
      days.length === 0 &&
      plansList.length === 0 &&
      seqList.length === 0 &&
      ritList.length === 0 &&
      !s
    )
      return;
    try {
      for (const d of days) await daysDB.put(d);
      for (const p of plansList) await plansDB.put(p);
      for (const seq of seqList) await sequencesDB.put(seq);
      for (const r of ritList) await ritualsDB.put(r);
      if (s) await settingsDB.put(s);
      setSaveStatus("saved");
    } catch {
      setSaveStatus("error");
    }
  }, []);

  const scheduleFlush = useCallback(() => {
    setSaveStatus("saving");
    if (timer.current) clearTimeout(timer.current);
    timer.current = window.setTimeout(() => void flush(), 500);
  }, [flush]);

  // Chargement initial
  const reloadAll = useCallback(async () => {
    if (!isStorageAvailable()) {
      setReady(true);
      return;
    }
    let s = await settingsDB.get();
    if (!s) {
      s = defaultSettings();
      await settingsDB.put(s);
    }
    // Migration légère : complète les champs manquants d'anciens schémas.
    s = { ...defaultSettings(), ...s, schemaVersion: SCHEMA_VERSION, key: "app" };
    const [allDays, allTemplates, allPlans, allSequences, allRituals, allReminders, allNotes] =
      await Promise.all([
        daysDB.getAll(),
        templatesDB.getAll(),
        plansDB.getAll(),
        sequencesDB.getAll(),
        ritualsDB.getAll(),
        remindersDB.getAll(),
        studentNotesDB.getAll(),
      ]);
    const map: Record<string, Day> = {};
    for (const d of allDays) map[d.date] = normalizeDay(d);
    setSettings(s);
    setDaysMap(map);
    setTemplates(allTemplates);
    setPlans(allPlans);
    setSequences(allSequences);
    setRituals(allRituals);
    setReminders(allReminders);
    setStudentNotes(allNotes);
    setReady(true);
  }, []);

  useEffect(() => {
    void reloadAll();
  }, [reloadAll]);

  // Sauvegarde avant fermeture de l'onglet (sécurité anti-perte).
  useEffect(() => {
    const handler = () => {
      if (
        pendingDays.current.size > 0 ||
        pendingPlans.current.size > 0 ||
        pendingSequences.current.size > 0 ||
        pendingRituals.current.size > 0 ||
        pendingSettings.current
      ) {
        void flush();
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [flush]);

  // Application du thème (clair / sombre / auto)
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const isDark =
        settings.theme === "dark" ||
        (settings.theme === "auto" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);
      root.classList.toggle("dark", isDark);
    };
    apply();
    if (settings.theme === "auto") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      mq.addEventListener("change", apply);
      return () => mq.removeEventListener("change", apply);
    }
  }, [settings.theme]);

  const saveSettings = useCallback(
    (next: Settings) => {
      setSettings(next);
      pendingSettings.current = next;
      scheduleFlush();
    },
    [scheduleFlush],
  );

  const saveDay = useCallback(
    (day: Day) => {
      const stamped = { ...day, updatedAt: Date.now() };
      setDaysMap((prev) => ({ ...prev, [stamped.date]: stamped }));
      pendingDays.current.set(stamped.date, stamped);
      scheduleFlush();
    },
    [scheduleFlush],
  );

  const removeDay = useCallback(async (date: string) => {
    await daysDB.delete(date);
    setDaysMap((prev) => {
      const next = { ...prev };
      delete next[date];
      return next;
    });
  }, []);

  const saveTemplate = useCallback(async (t: Template) => {
    await templatesDB.put(t);
    setTemplates((prev) => {
      const others = prev.filter((x) => x.id !== t.id);
      return [...others, t];
    });
  }, []);

  const removeTemplate = useCallback(async (id: string) => {
    await templatesDB.delete(id);
    setTemplates((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const savePlan = useCallback(
    (p: Plan) => {
      const stamped = { ...p, updatedAt: Date.now() };
      setPlans((prev) => {
        const others = prev.filter((x) => x.id !== stamped.id);
        return [...others, stamped];
      });
      pendingPlans.current.set(stamped.id, stamped);
      scheduleFlush();
    },
    [scheduleFlush],
  );

  const removePlan = useCallback(async (id: string) => {
    pendingPlans.current.delete(id);
    await plansDB.delete(id);
    setPlans((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const saveSequence = useCallback(
    (seq: Sequence) => {
      const stamped = { ...seq, updatedAt: Date.now() };
      setSequences((prev) => {
        const others = prev.filter((x) => x.id !== stamped.id);
        return [...others, stamped];
      });
      pendingSequences.current.set(stamped.id, stamped);
      scheduleFlush();
    },
    [scheduleFlush],
  );

  const removeSequence = useCallback(async (id: string) => {
    pendingSequences.current.delete(id);
    await sequencesDB.delete(id);
    setSequences((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const saveRitual = useCallback(
    (r: Ritual) => {
      const stamped = { ...r, updatedAt: Date.now() };
      setRituals((prev) => {
        const others = prev.filter((x) => x.id !== stamped.id);
        return [...others, stamped];
      });
      pendingRituals.current.set(stamped.id, stamped);
      scheduleFlush();
    },
    [scheduleFlush],
  );

  const removeRitual = useCallback(async (id: string) => {
    pendingRituals.current.delete(id);
    await ritualsDB.delete(id);
    setRituals((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const saveReminder = useCallback(async (r: Reminder) => {
    const stamped = { ...r, updatedAt: Date.now() };
    await remindersDB.put(stamped);
    setReminders((prev) => [...prev.filter((x) => x.id !== stamped.id), stamped]);
  }, []);

  const removeReminder = useCallback(async (id: string) => {
    await remindersDB.delete(id);
    setReminders((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const saveStudentNote = useCallback(async (n: StudentNote) => {
    const stamped = { ...n, updatedAt: Date.now() };
    await studentNotesDB.put(stamped);
    setStudentNotes((prev) => [...prev.filter((x) => x.studentId !== stamped.studentId), stamped]);
  }, []);

  const removeStudentNote = useCallback(async (studentId: string) => {
    await studentNotesDB.delete(studentId);
    setStudentNotes((prev) => prev.filter((x) => x.studentId !== studentId));
  }, []);

  const resetEverything = useCallback(async () => {
    await wipeAll();
    const s = defaultSettings();
    await settingsDB.put(s);
    setSettings(s);
    setDaysMap({});
    setTemplates([]);
    setPlans([]);
    setSequences([]);
    setRituals([]);
    setReminders([]);
    setStudentNotes([]);
  }, []);

  const syncCloud = useCallback(
    async (overwrite = false): Promise<SyncResult> => {
      const result = await syncFromCloud(overwrite);
      setLastCloudSync(Date.now());
      if (result.added > 0 || result.updated > 0) {
        await reloadAll();
      }
      return result;
    },
    [reloadAll],
  );

  // Amorçage unique : crée dans la Bibliothèque les séquences-plan (squelettes
  // issus de la programmation) pour toutes les matières, afin qu'elles soient
  // éditables dans la rubrique « Séquences ». Ne s'exécute qu'une seule fois.
  useEffect(() => {
    if (!ready || seedDone.current || settings.seqPlanSeeded) return;
    seedDone.current = true;
    (async () => {
      const existingIds = new Set((await sequencesDB.getAll()).map((s) => s.id));
      const seeded: Sequence[] = [];
      for (const disc of SEQUENCES_PLAN) {
        if (disc.disciplineId === "eps") continue; // EPS déjà présente (riche)
        disc.sequences.forEach((seq, si) => {
          const id = `plan-${disc.disciplineId}-${si}`;
          if (existingIds.has(id)) return;
          const seances = seq.seances.map((s) => ({
            ...emptyActivity(["classe"]),
            title: s.titre,
            progPeriode: seq.periode ?? "",
            progSeance: String(s.n),
            progRef: s.quand ?? "",
          }));
          seeded.push({
            id,
            title: seq.titre,
            disciplineId: disc.disciplineId,
            niveaux: ["classe"],
            objectif: [seq.objectif, seq.note].filter(Boolean).join(" — "),
            seances,
            updatedAt: Date.now(),
          });
        });
      }
      for (const s of seeded) await sequencesDB.put(s);
      if (seeded.length > 0) setSequences((prev) => [...prev, ...seeded]);
      saveSettings({ ...settings, seqPlanSeeded: true });
    })().catch(() => {
      /* échec d'amorçage : on réessaiera au prochain démarrage */
      seedDone.current = false;
    });
  }, [ready, settings, saveSettings]);

  // Synchronisation automatique (silencieuse) au démarrage : récupère les
  // nouvelles journées publiées, sans écraser les modifications locales.
  useEffect(() => {
    if (!ready || autoSyncDone.current) return;
    autoSyncDone.current = true;
    void syncFromCloud(false)
      .then((r) => {
        setLastCloudSync(Date.now());
        if (r.added > 0 || r.updated > 0) void reloadAll();
      })
      .catch(() => {
        /* hors ligne ou pas de fichier : on ignore silencieusement */
      });
  }, [ready, reloadAll]);

  // Re-synchronisation à chaque RETOUR sur l'appli (onglet ré-affiché, appli
  // ré-ouverte depuis l'arrière-plan) : c'est le cas le plus fréquent d'une
  // PWA installée. Ainsi les mises à jour publiées arrivent sans avoir à
  // fermer/rouvrir l'appli. Anti-rebond de 15 s pour ne pas spammer.
  const lastFocusSyncRef = useRef(0);
  useEffect(() => {
    if (!ready) return;
    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      const now = Date.now();
      if (now - lastFocusSyncRef.current < 15000) return;
      lastFocusSyncRef.current = now;
      void syncFromCloud(false)
        .then((r) => {
          setLastCloudSync(Date.now());
          if (r.added > 0 || r.updated > 0) void reloadAll();
        })
        .catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, [ready, reloadAll]);

  const value = useMemo<StoreValue>(
    () => ({
      ready,
      storageOK,
      settings,
      daysMap,
      templates,
      plans,
      sequences,
      rituals,
      reminders,
      studentNotes,
      saveStatus,
      saveSettings,
      saveDay,
      removeDay,
      saveTemplate,
      removeTemplate,
      savePlan,
      removePlan,
      saveSequence,
      removeSequence,
      saveRitual,
      removeRitual,
      saveReminder,
      removeReminder,
      saveStudentNote,
      removeStudentNote,
      flush,
      reloadAll,
      resetEverything,
      syncCloud,
      lastCloudSync,
    }),
    [
      ready,
      storageOK,
      settings,
      daysMap,
      templates,
      plans,
      sequences,
      rituals,
      reminders,
      studentNotes,
      saveStatus,
      saveSettings,
      saveDay,
      removeDay,
      saveTemplate,
      removeTemplate,
      savePlan,
      removePlan,
      saveSequence,
      removeSequence,
      saveRitual,
      removeRitual,
      saveReminder,
      removeReminder,
      saveStudentNote,
      removeStudentNote,
      flush,
      reloadAll,
      resetEverything,
      syncCloud,
      lastCloudSync,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}
