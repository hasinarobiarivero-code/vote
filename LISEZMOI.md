# voix. — Élection de promotion

Prototype frontend mobile-first pour une élection étudiante, réalisé avec React et Vite.

## Démarrer

```bash
npm install
npm run dev
```

Créer la version de production avec `npm run build`.

## Interfaces

- `src/interfaces/EcranAcces.jsx` — accès par numéro de carte étudiante.
- `src/interfaces/BulletinVote.jsx` — présentation et sélection d’un candidat.
- `src/composants/DialogueConfirmation.jsx` — confirmation du choix définitif.
- `src/interfaces/ConfirmationVote.jsx` — confirmation de participation.
- `src/interfaces/EcranResultats.jsx` — résultats et taux de participation.
- `src/donnees/candidats.js` — données de démonstration des candidatures.

Les couleurs de la maquette sont définies comme variables CSS dans `src/styles-globaux.css`.

## Limites du prototype

L’accès, l’éligibilité, le vote et les résultats sont simulés côté navigateur. Aucune identité ni aucun vote ne sont transmis ou enregistrés sur un serveur. Ce prototype ne garantit donc ni l’anonymat cryptographique ni la prévention du double vote ; ces garanties nécessiteront un backend et une base de données.

Les fichiers techniques requis par npm et Vite (`package.json`, `package-lock.json`, `index.html` et `vite.config.js`) conservent leurs noms conventionnels.
