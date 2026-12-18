# AgenceLocationVehicule

Application de gestion de la location des véhicules d'une agence, en version naïve : un seul fichier, sans conception (pas de couches, pas de classes).
Aucune persistance ni interface graphique : les données vivent en mémoire et `npm start` joue un scénario de démonstration.

```bash
npm install
npm test     # tests des règles métier
npm start    # scénario de démonstration dans la console
```

## 1. Les acteurs et leurs principales actions

- Agence
    - Possède une flotte de véhicules répartis en catégories
    - Fixe le tarif journalier de chaque catégorie
- Client
    - Loue un véhicule disponible pour une période donnée
    - Annule sa location

## 2. Glossaire des termes métier

| Terme | Définition |
| --- | --- |
| **Véhicule** | Véhicule de la flotte, identifié par son immatriculation, appartenant à une catégorie. |
| **Catégorie** | Famille de véhicules : citadine, berline ou utilitaire. |
| **Tarif journalier** | Prix d'une journée de location, fixé par catégorie. |
| **Grille tarifaire** | Ensemble des tarifs journaliers de l'agence, une entrée par catégorie. |
| **Client** | Personne qui loue un véhicule. |
| **Période** | Intervalle de jours entiers `[début, fin[` : du 10 au 13 = 3 jours, véhicule rendu le 13. |
| **Location** | Réservation d'un véhicule par un client sur une période, avec son montant. |
| **Disponibilité** | Un véhicule est disponible sur une période si aucune location active ne la chevauche. |
| **Montant** | Prix de la location en centimes = nombre de jours × tarif journalier. Figé à la réservation. |
| **Annulation** | Abandon de la location par le client, possible uniquement avant son début. |

## 3. Règles métier essentielles

- Un véhicule ne peut être loué que s'il est disponible : aucune location active (`RESERVEE`) ne chevauche la période demandée.
- Une location peut commencer le jour où la précédente se termine.
- Le montant est calculé à la réservation : `nombre de jours × tarif journalier de la catégorie`. Il n'est pas recalculé si le tarif change ensuite.
- Seul le client de la location peut l'annuler, et seulement avant la date de début.
- Une location annulée libère le véhicule.

## 4. États d'une location

```mermaid
%%{init: {'theme': 'neutral'}}%%
stateDiagram-v2
    direction LR
    [*] --> RESERVEE : louer (Client)
    RESERVEE --> ANNULEE : annuler avant le début (Client)
    ANNULEE --> [*]
```

## 5. Organisation du code

```
src/app.js         # données en mémoire (tableaux), fonctions louer / annuler / vehiculesDisponibles, scénario de démo
tests/app.test.js  # tests des règles métier
```

Les clients, véhicules et locations sont de simples objets dans des tableaux ; les règles sont écrites directement dans les fonctions.

---

**Pistes pour la suite :**

- Statuts supplémentaires (`EN_COURS`, `TERMINEE`) : prise et restitution du véhicule
- Frais d'annulation selon le délai avant le début
- Historique des tarifs / tarifs saisonniers
