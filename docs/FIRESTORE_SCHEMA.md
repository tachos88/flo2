# Firestore Database Schema – Flo2

Dit document beschrijft het datamodel van de Firestore-database voor het Flo2-project.

> **Let op:** Firestore heeft geen expliciete schema-definitie. Collections en velden ontstaan wanneer je de eerste documenten schrijft. Het `users`-document wordt automatisch aangemaakt door de Cloud Function `createUserDoc` wanneer een gebruiker zich registreert.

---

## Collectie: `users`

Elke geregistreerde gebruiker (Firebase Auth) heeft één document in `users`, met als document-ID het Firebase Auth **uid**.

| Veld | Type | Verplicht | Beschrijving |
|------|------|-----------|--------------|
| `email` | string | ja | E-mailadres van de gebruiker |
| `displayName` | string | ja | Weergavenaam (kan leeg zijn) |
| `program` | `"4weeks"` \| `"8weeks"` \| null | ja | Gekozen programma |
| `onboardingComplete` | boolean | ja | Of de onboarding is afgerond |
| `startDate` | string (ISO) of Timestamp | ja | Startdatum van het programma |
| `createdAt` | string (ISO) of Timestamp | ja | Aanmaakdatum van het document |
| `goals` | object | ja | Doelen per categorie (zie hieronder) |
| `completedCards` | string[] | ja | IDs van voltooide kenniskaarten |
| `completedExercises` | string[] | ja | IDs van voltooide oefeningen |
| `favorites` | string[] | ja | IDs van favoriete tips (in de app: `favoriteTips`) |

### Structuur `goals`

```ts
{
  Slaap:   { goal: string, progress: number },  // 0–100
  Voeding: { goal: string, progress: number },
  Beweging: { goal: string, progress: number },
  Mindset: { goal: string, progress: number }
}
```

### Voorbeelddocument `users/{uid}`

```json
{
  "email": "gebruiker@voorbeeld.nl",
  "displayName": "Jan",
  "program": "4weeks",
  "onboardingComplete": true,
  "startDate": "2025-02-15T00:00:00.000Z",
  "createdAt": "2025-02-15T10:00:00.000Z",
  "goals": {
    "Slaap": { "goal": "", "progress": 0 },
    "Voeding": { "goal": "", "progress": 0 },
    "Beweging": { "goal": "", "progress": 0 },
    "Mindset": { "goal": "", "progress": 0 }
  },
  "completedCards": [],
  "completedExercises": [],
  "favorites": []
}
```

---

## Security rules

- **`users/{uid}`**: lezen en schrijven alleen als `request.auth.uid == uid`.
- Alle overige paden: geen toegang.

Zie `firestore.rules` in de projectroot.

---

## Gerelateerde code

| Bestand | Rol |
|---------|-----|
| `types.ts` | TypeScript-interfaces `User` en `UserDoc` |
| `lib/users.ts` | CRUD voor `users`: `getUser`, `setUser`, `updateUser` |
| `functions/src/index.ts` | Cloud Function `createUserDoc` maakt `users/{uid}` bij registratie |

---

## Toevoegen van nieuwe collections (toekomst)

Als je later bijvoorbeeld `knowledgeCards`, `exercises` of `nutritionTips` als Firestore-collections wilt gebruiken (nu mogelijk nog lokaal/static), voeg dan hier het schema voor die collections toe en pas `firestore.rules` en eventueel `firestore.indexes.json` aan.
