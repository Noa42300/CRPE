/**
 * Éditeur d'une séance (activité)
 * -------------------------------
 * Toutes les rubriques pédagogiques d'une séance. Les sections détaillées
 * sont repliables pour garder une saisie rapide : seul l'essentiel est
 * visible par défaut.
 */
import { useState, type ReactNode } from "react";
import type { Activity, Settings, Step } from "../lib/types";
import {
  ORGANISATION_OPTIONS,
  ROLE_OPTIONS,
  DEROULEMENT_SUGGESTIONS,
} from "../lib/defaults";
import { niveauBadgeClass } from "../lib/lookup";
import { emptyStep } from "../lib/factory";
import { AutoTextarea, ChipGroup, Disclosure, Field, Plus, Trash, Printer, Search } from "./ui";
import { Attachments } from "./Attachments";
import { FichePrepA4 } from "./FichePrepA4";
import { PrintPortal } from "./PrintPortal";
import { PreviewModal } from "./PreviewModal";
import { printArea } from "../lib/print";
import { downloadElementPdf, safeFileName } from "../lib/pdf";
import { supportsForActivity } from "./supports";

export function ActivityEditor({
  settings,
  activity,
  onChange,
  onRemove,
  showRemove,
  date,
  disciplineId,
  start,
  end,
}: {
  settings: Settings;
  activity: Activity;
  onChange: (a: Activity) => void;
  onRemove?: () => void;
  showRemove?: boolean;
  date?: string;
  disciplineId?: string;
  start?: string;
  end?: string;
}) {
  const masques = activity.supportsMasques ?? [];
  const allSupports = supportsForActivity(activity.id);
  const supports = allSupports.filter((s) => !masques.includes(s.key));
  const nbMasques = allSupports.length - supports.length;
  const [preview, setPreview] = useState<{ title: string; node: ReactNode; cid: string; name: string } | null>(null);

  const downloadPdf = async (containerId: string, name: string) => {
    const container = document.getElementById(containerId) as HTMLElement | null;
    const el = (container?.querySelector(".fiche-a4") as HTMLElement | null) ?? container;
    if (!el) {
      alert("Document introuvable. Ouvre d'abord l'aperçu (🔍), puis réessaie le PDF.");
      return;
    }
    try {
      // Garde-fou « une seule A4 » : une fiche élève (.fiche-a4) sans saut de
      // page explicite (.fiche-pagebreak) est forcée sur UNE page (mise à
      // l'échelle si besoin) — jamais de 2e feuille gaspillée.
      const isFiche = (el as HTMLElement).classList?.contains("fiche-a4");
      const isPaysage = (el as HTMLElement).classList?.contains("fiche-a4-landscape");
      const hasBreak = !!el.querySelector?.(".fiche-pagebreak");
      // La FICHE DE PRÉPARATION (enseignant) n'est PAS une fiche élève « une
      // seule A4 » : elle est longue et doit se PAGINER (portrait) au
      // téléchargement, sinon elle est écrasée en un mince « rouleau » illisible.
      const isPrep = containerId.startsWith("print-prep-");
      const opts = isPrep
        ? {}
        : isPaysage
        // Paysage : une seule feuille par défaut (mise à l'échelle), MAIS si la
        // fiche a un saut de page explicite (.fiche-pagebreak), on pagine en
        // plusieurs feuilles paysage (ex. grosse fiche « le nom » en 2 pages).
        ? (hasBreak ? { orientation: "landscape" as const } : { orientation: "landscape" as const, singlePage: true })
        : isFiche
          ? (hasBreak ? {} : { singlePage: true })
          // Document non-fiche (ex. un diaporama à projeter) : instantané sur
          // UNE page en paysage, plutôt qu'une pagination bancale/vide.
          : { orientation: "landscape" as const, singlePage: true };
      await downloadElementPdf(el, `${safeFileName(name)}.pdf`, opts);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      alert(
        "Le PDF n'a pas pu être généré (" + msg + ").\n\n" +
        "Solution de secours : la fenêtre d'impression va s'ouvrir — choisis « Enregistrer au format PDF ».",
      );
      printArea(containerId);
    }
  };

  const ficheCid = `print-prep-${activity.id}`;
  const ficheName = `Fiche prep - ${activity.title || "seance"}`;
  const ficheNode = (
    <FichePrepA4 activity={activity} settings={settings} date={date} disciplineId={disciplineId} start={start} end={end} />
  );
  const set = <K extends keyof Activity>(key: K, value: Activity[K]) =>
    onChange({ ...activity, [key]: value });

  const toggleArr = (key: "organisation" | "roleEnseignant", value: string) => {
    const cur = activity[key];
    set(
      key,
      cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value],
    );
  };

  const toggleNiveau = (id: string) => {
    const cur = activity.niveaux;
    set(
      "niveaux",
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id],
    );
  };

  // --- Déroulement (étapes) ---
  const addStep = (label = "") =>
    set("deroulement", [...activity.deroulement, emptyStep(label)]);
  const updateStep = (id: string, patch: Partial<Step>) =>
    set(
      "deroulement",
      activity.deroulement.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    );
  const removeStep = (id: string) =>
    set(
      "deroulement",
      activity.deroulement.filter((s) => s.id !== id),
    );

  return (
    <div className="space-y-3">
      {/* Niveaux + intitulé */}
      <div className="flex flex-wrap items-center gap-1.5">
        {settings.niveaux.map((n) => {
          const on = activity.niveaux.includes(n.id);
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => toggleNiveau(n.id)}
              className={`niveau-badge transition ${
                on
                  ? niveauBadgeClass(n.id)
                  : "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500"
              }`}
            >
              {n.label}
            </button>
          );
        })}
        {showRemove && onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="ml-auto text-slate-400 hover:text-rose-500"
            title="Supprimer cette activité"
          >
            <Trash />
          </button>
        )}
      </div>

      <input
        className="input font-medium"
        placeholder="Intitulé — ex : Lecture, comprendre un texte documentaire"
        value={activity.title}
        onChange={(e) => set("title", e.target.value)}
      />

      <Disclosure title="Objectif & compétence">
        <div className="space-y-3">
          <Field label="Objectif pédagogique">
            <AutoTextarea
              value={activity.objectif}
              onChange={(e) => set("objectif", e.target.value)}
              placeholder="Ce que les élèves doivent apprendre / savoir-faire"
            />
          </Field>
          <Field label="Compétence visée">
            <AutoTextarea
              value={activity.competence}
              onChange={(e) => set("competence", e.target.value)}
            />
          </Field>
          <Field label="Référence aux programmes" hint="Facultatif">
            <input
              className="input"
              value={activity.competenceRef}
              onChange={(e) => set("competenceRef", e.target.value)}
              placeholder="ex : BO — Français, cycle 2, lecture"
            />
          </Field>
        </div>
      </Disclosure>

      <Disclosure title="Programmation / progression">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <ShortField label="Période" value={activity.progPeriode} onChange={(v) => set("progPeriode", v)} placeholder="P1" />
          <ShortField label="Domaine" value={activity.progDomaine} onChange={(v) => set("progDomaine", v)} placeholder="Grammaire" />
          <ShortField label="Séquence" value={activity.progSequence} onChange={(v) => set("progSequence", v)} placeholder="Le groupe nominal" />
          <ShortField label="Séance n°" value={activity.progSeance} onChange={(v) => set("progSeance", v)} placeholder="2" />
          <ShortField label="Réf. progression" value={activity.progRef} onChange={(v) => set("progRef", v)} placeholder="P1-FR-GN-2" />
        </div>
      </Disclosure>

      <Disclosure title="Organisation & rôle de l'enseignant">
        <div className="space-y-3">
          <Field label="Organisation">
            <ChipGroup
              options={ORGANISATION_OPTIONS}
              selected={activity.organisation}
              onToggle={(v) => toggleArr("organisation", v)}
            />
          </Field>
          <Field label="Rôle de l'enseignant">
            <ChipGroup
              options={ROLE_OPTIONS}
              selected={activity.roleEnseignant}
              onToggle={(v) => toggleArr("roleEnseignant", v)}
            />
          </Field>
        </div>
      </Disclosure>

      {/* Déroulement — visible par défaut car central */}
      <div>
        <div className="mb-1 flex items-center justify-between">
          <span className="label mb-0">Déroulement</span>
        </div>
        <div className="space-y-2">
          {activity.deroulement.map((step, i) => (
            <div key={step.id} className="flex items-start gap-2">
              <span className="mt-2 w-5 shrink-0 text-right text-xs font-semibold text-slate-400">
                {i + 1}.
              </span>
              <div className="flex-1 space-y-1">
                <input
                  className="input py-1.5"
                  value={step.label}
                  onChange={(e) => updateStep(step.id, { label: e.target.value })}
                  placeholder="Étape"
                />
                <AutoTextarea
                  className="text-[13px]"
                  value={step.note ?? ""}
                  onChange={(e) => updateStep(step.id, { note: e.target.value })}
                  placeholder="Précisions (facultatif)"
                />
              </div>
              <button
                type="button"
                onClick={() => removeStep(step.id)}
                className="mt-1.5 text-slate-400 hover:text-rose-500"
                title="Supprimer l'étape"
              >
                <Trash />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={() => addStep()} className="btn-outline py-1 text-xs">
            <Plus className="h-3.5 w-3.5" /> Étape
          </button>
          <span className="text-xs text-slate-400">Modèles :</span>
          {DEROULEMENT_SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => addStep(s)}
              className="toggle-chip toggle-chip-off"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <Field label="Matériel / supports">
        <AutoTextarea
          value={activity.materiel}
          onChange={(e) => set("materiel", e.target.value)}
          placeholder="ex : MHM p.42 + ardoise + fiche différenciée"
        />
      </Field>

      <Field label="🎬 Vidéo explicative (lien)" hint="Une courte vidéo (2-3 min) qui explique la notion aux élèves — à projeter en lancement.">
        <input
          type="url"
          className="input"
          value={activity.video ?? ""}
          onChange={(e) => set("video", e.target.value)}
          placeholder="https://www.youtube.com/watch?v=…"
        />
        {activity.video && (
          <a
            href={activity.video}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-700 hover:underline dark:text-ink-200"
          >
            ▶️ Regarder la vidéo
          </a>
        )}
      </Field>

      <Disclosure title="Différenciation">
        <div className="space-y-3">
          <Field label="Adaptations prévues" hint="PPRE, PAP, allophones, consigne simplifiée, temps supplémentaire…">
            <AutoTextarea
              value={activity.differenciation}
              onChange={(e) => set("differenciation", e.target.value)}
            />
          </Field>
          <Field label="Activités de dépassement / autonomie" hint="Pour les élèves qui terminent avant les autres">
            <AutoTextarea
              value={activity.depassement}
              onChange={(e) => set("depassement", e.target.value)}
            />
          </Field>
        </div>
      </Disclosure>

      <Disclosure title="✅ Correction / attendus" defaultOpen={!!activity.correction}>
        <Field label="Correction" hint="Réponses attendues, production visée — pour la recopie collective ou la fiche de prép.">
          <AutoTextarea
            className="min-h-[70px]"
            value={activity.correction ?? ""}
            onChange={(e) => set("correction", e.target.value)}
            placeholder="ex : 23 = 20 + 3 = 10 + 10 + 3 = 30 − 7 = 11 + 12…"
          />
        </Field>
      </Disclosure>

      <Disclosure title="⚠️ Erreurs fréquentes & remédiation" defaultOpen={!!activity.obstacles}>
        <Field label="Erreurs possibles & remédiation rapide" hint="Ce qui bloque souvent les élèves + comment les débloquer sur le moment.">
          <AutoTextarea
            className="min-h-[80px]"
            value={activity.obstacles ?? ""}
            onChange={(e) => set("obstacles", e.target.value)}
            placeholder="ex : Erreur — l'élève confond… → Remédiation : je lui fais…"
          />
        </Field>
      </Disclosure>

      <Disclosure title="🧰 Coin méthode & leviers didactiques" defaultOpen={!!activity.leviers}>
        <Field label="Méthode / techniques à donner (pour le maître)" hint="Comment expliquer simplement, les techniques et analogies concrètes à donner sur le moment (ex. multiplication → « on fait des paquets égaux »).">
          <AutoTextarea
            className="min-h-[80px]"
            value={activity.leviers ?? ""}
            onChange={(e) => set("leviers", e.target.value)}
            placeholder="ex : Pour 28 − 7 : je décompose… / Technique des paquets… / Analogie…"
          />
        </Field>
      </Disclosure>

      <Disclosure title="Bilan (après la séance)">
        <div className="space-y-3">
          <Field label="Bilan à chaud" hint="Ce qui a fonctionné / n'a pas fonctionné, difficultés, élèves à revoir">
            <AutoTextarea
              value={activity.bilan}
              onChange={(e) => set("bilan", e.target.value)}
            />
          </Field>
          <Field label="À reprendre">
            <AutoTextarea
              value={activity.aReprendre}
              onChange={(e) => set("aReprendre", e.target.value)}
              placeholder="ex : Revoir la soustraction posée avec les CE1"
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Devoirs / leçons">
              <AutoTextarea
                value={activity.devoirs}
                onChange={(e) => set("devoirs", e.target.value)}
              />
            </Field>
            <Field label="Notes pour la prochaine fois">
              <AutoTextarea
                value={activity.notesProchaine}
                onChange={(e) => set("notesProchaine", e.target.value)}
              />
            </Field>
          </div>
        </div>
      </Disclosure>

      {/* ---- Documents à imprimer : une seule et même rubrique ---- */}
      <div className="rounded-xl border border-dashed border-ink-300 bg-ink-50/40 p-3 dark:border-ink-500/40 dark:bg-ink-500/10">
        <div className="mb-2 text-sm font-semibold text-ink-700 dark:text-ink-200">
          📄 Documents à imprimer
        </div>

        <div className="space-y-2">
          {/* Fiche de préparation (générée) */}
          <div className="flex flex-wrap items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 dark:border-stone-700 dark:bg-stone-900/40">
            <span className="min-w-0 flex-1 truncate text-sm font-medium text-stone-800 dark:text-stone-100">
              Fiche de préparation (A4)
            </span>
            <button
              type="button"
              onClick={() => setPreview({ title: "Fiche de préparation", node: ficheNode, cid: ficheCid, name: ficheName })}
              className="btn-outline py-1 text-xs"
              title="Aperçu de la fiche"
            >
              <Search className="h-3.5 w-3.5" /> Aperçu
            </button>
            <button type="button" onClick={() => void downloadPdf(ficheCid, ficheName)} className="btn-primary py-1 text-xs">⬇️ PDF</button>
            <button type="button" onClick={() => printArea(ficheCid)} className="btn-outline py-1 text-xs"><Printer className="h-3.5 w-3.5" /> Imprimer</button>
          </div>

          {/* Supports élèves fournis (générés) */}
          {supports.map((sup) => {
            const cid = `print-support-${activity.id}-${sup.key}`;
            return (
              <div key={sup.key} className="flex flex-wrap items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 dark:border-stone-700 dark:bg-stone-900/40">
                <span className="min-w-0 flex-1 truncate text-sm font-medium text-stone-800 dark:text-stone-100">{sup.label}</span>
                <button
                  type="button"
                  onClick={() => setPreview({ title: sup.label, node: sup.node, cid, name: sup.label })}
                  className="btn-outline py-1 text-xs"
                  title="Aperçu du support"
                >
                  <Search className="h-3.5 w-3.5" /> Aperçu
                </button>
                <button type="button" onClick={() => void downloadPdf(cid, sup.label)} className="btn-primary py-1 text-xs">⬇️ PDF</button>
                <button type="button" onClick={() => printArea(cid)} className="btn-outline py-1 text-xs"><Printer className="h-3.5 w-3.5" /> Imprimer</button>
                <button
                  type="button"
                  onClick={() => set("supportsMasques", [...masques, sup.key])}
                  className="btn-ghost py-1 text-xs text-rose-500"
                  title="Retirer ce document de la liste"
                >
                  <Trash className="h-3.5 w-3.5" /> Supprimer
                </button>
                <PrintPortal id={cid}>{sup.node}</PrintPortal>
              </div>
            );
          })}

          {nbMasques > 0 && (
            <div className="flex items-center gap-2 px-1 text-xs text-stone-400">
              <span>{nbMasques} document{nbMasques > 1 ? "s" : ""} masqué{nbMasques > 1 ? "s" : ""}.</span>
              <button
                type="button"
                onClick={() => set("supportsMasques", [])}
                className="font-semibold text-ink-600 underline hover:text-ink-700 dark:text-ink-300"
              >
                Tout réafficher
              </button>
            </div>
          )}
        </div>

        {/* Mes propres documents ajoutés (PDF/images), au même endroit */}
        <div className="mt-3 border-t border-ink-200/70 pt-3 dark:border-ink-500/30">
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-stone-400">
            Mes documents ajoutés
          </div>
          <Attachments refId={`activity:${activity.id}`} bare />
        </div>
      </div>

      {/* Zone d'impression dédiée (A4) de la fiche, montée dans <body> via un portail */}
      <PrintPortal id={ficheCid}>{ficheNode}</PrintPortal>

      {/* Aperçu (loupe) des documents générés */}
      {preview && (
        <PreviewModal
          title={preview.title}
          onClose={() => setPreview(null)}
          onDownload={() => void downloadPdf(preview.cid, preview.name)}
          onPrint={() => printArea(preview.cid)}
        >
          <div className="rounded-lg bg-white p-1 shadow-2xl">{preview.node}</div>
        </PreviewModal>
      )}
    </div>
  );
}

function ShortField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <input
        className="input py-1.5"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
