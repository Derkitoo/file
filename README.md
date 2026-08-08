# Fil

Suivi de projets créés avec des assistants IA — Claude, Claude Code, ChatGPT,
Antigravity, Gemini, Cursor et les autres. L'idée : ne pas perdre le fil d'un
projet entre deux sessions, deux semaines ou deux outils.

Une seule page HTML, sans dépendance, sans serveur, sans compte.

## Utilisation

Ouvrir `index.html` dans un navigateur. C'est tout.

## Ce que garde chaque fiche

- Nom, outil utilisé, statut (idée, en cours, en pause, terminé, abandonné)
- **Prochaine action** — le champ qui évite de perdre le fil
- Les liens : conversation d'origine, app ou démo, dépôt Git, dossier local
- Un journal daté de ce qui s'est passé

## Fonctions

- **Scanner un dossier** — détecte les projets déjà sur le disque, devine l'outil
  aux traces laissées (`CLAUDE.md`, `.cursor/`, …), lit le dépôt Git et la
  description, sur deux niveaux de profondeur
- **À relancer** — les projets actifs qui n'avancent plus ou n'ont pas de
  prochaine action
- **Épingler** — garder en tête ce qui compte, quel que soit le tri
- **Copier le récap** — un résumé Markdown à coller dans une nouvelle
  conversation pour reprendre où on s'était arrêté
- **Exporter / Importer** — sauvegarde JSON, et seul moyen de passer d'un
  appareil à l'autre

## Stockage

Tout reste dans le navigateur (`localStorage`). Rien n'est envoyé nulle part.
Conséquence : les données ne se synchronisent pas entre appareils, et vider les
données de navigation les efface. D'où le bouton Exporter, et le rappel
automatique passé trente jours sans sauvegarde.
