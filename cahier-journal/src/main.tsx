import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App";
import { StoreProvider } from "./lib/store";

/**
 * Mise à jour fiable après un déploiement.
 * -----------------------------------------
 * Le service worker est en « autoUpdate » (skipWaiting + clientsClaim) : à
 * chaque nouveau déploiement, le nouveau SW prend la main immédiatement, MÊME
 * sur une page déjà ouverte qui tourne encore avec l'ancien code. Résultat :
 * l'ancienne page essaie de charger « à la demande » ses anciens morceaux de
 * code (génération PDF : html2canvas / jsPDF…) qui n'existent plus dans le
 * nouveau cache → le téléchargement PDF échouait pour TOUS les documents, et il
 * fallait fermer/rouvrir l'appli à la main.
 *
 * Correctif : dès qu'un nouveau SW prend le contrôle de la page, on recharge
 * UNE fois automatiquement. Le code exécuté correspond alors toujours au cache
 * actif → les diapos, leçons et PDF arrivent sans manip. On ne recharge pas
 * lors de la toute première installation (il n'y avait pas de contrôleur).
 */
if ("serviceWorker" in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloading || !hadController) return;
    reloading = true;
    window.location.reload();
  });

  // VÉRIFICATION ACTIVE d'une nouvelle version.
  // Problème observé : sur une appli installée (PWA), le navigateur ne vérifie
  // pas toujours tout seul s'il existe un nouveau code → la séance (données) est
  // à jour mais pas les « Documents à imprimer » (code). On force donc la
  // vérification : à l'ouverture, à chaque RETOUR sur l'appli, et toutes les
  // minutes. Dès qu'une nouvelle version est trouvée, elle s'active (autoUpdate)
  // → controllerchange → rechargement automatique.
  navigator.serviceWorker.ready
    .then((reg) => {
      const check = () => { reg.update().catch(() => {}); };
      check();
      window.setInterval(check, 60_000);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") check();
      });
      window.addEventListener("focus", check);
    })
    .catch(() => {});
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </StrictMode>,
);
