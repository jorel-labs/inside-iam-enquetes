# Enquêtes de sécurité

![Six indices au tableau. Chaque lab terminé en relie un.](images/piece.webp)

6 enquêtes guidées dans Keycloak : trouver qui est entré, d’où, avec quel compte, puis fermer la porte sans effacer les preuves.

[![Ouvrir dans GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/jorel-labs/inside-iam-enquetes)

**[Suivre les labs sur le site](https://jorel-labs.github.io/inside-iam/enquete/)**, avec les cases à cocher, le chronomètre et l’attestation.

## Démarrer

1. Clique sur le bouton **Open in GitHub Codespaces**, puis attends que le terminal soit prêt.
2. Lance la commande ci-dessous. Compte quelques minutes.
3. Ouvre le premier lab.

```bash
./labo enquete demarrer
```

## Ce que tu vas faire marcher

1. **Un inconnu** essaie d’entrer.
2. **Le journal** note l’heure, l’adresse et le compte.
3. **Toi** relies les traces.
4. **L’accès** se ferme.
5. **Les preuves** restent intactes.

## Tes accès

| Où | Identifiant ou commande | Mot de passe |
|---|---|---|
| Keycloak, port 8080 | `admin` | `admin-labo` |

Tout est fictif : les personnes, l’entreprise et les mots de passe.

## Les 6 labs

| | Lab | Durée | Ce que tu y fais |
|---|---|---|---|
| 0 | [Préparer la salle d’enquête](labs/00-preparer-la-salle-d-enquete.md) | 10 min | Créer un domaine Keycloak réservé aux enquêtes, avec neuf personnes et un robot. |
| 1 | [Allumer les traces](labs/01-allumer-les-traces.md) | 20 min | Sans journal, pas d’enquête. Tu l’actives, puis tu y cherches une réponse. |
| 2 | [Un compte visé](labs/02-un-compte-vise.md) | 30 min | Karim appelle : une connexion qui n’est pas la sienne. Quelqu’un a-t-il trouvé son mot de passe ? |
| 3 | [Un mot de passe, tous les comptes](labs/03-un-mot-de-passe-tous-les-comptes.md) | 30 min | Aucune alerte, aucun compte bloqué. Pourtant, quelqu’un est entré. |
| 4 | [Un compte apparu dans la nuit](labs/04-un-compte-apparu-dans-la-nuit.md) | 30 min | Un compte que personne ne connaît est là ce matin, avec des droits d’administration. |
| 5 | [La clé du robot a fuité](labs/05-la-cle-du-robot-a-fuite.md) | 30 min | La clé d’un robot traîne dans un dépôt public. Quelqu’un l’a-t-il déjà utilisée ? |
| 6 | [Défi : le rapport de 10 heures](labs/06-defi-le-rapport-de-10-heures.md) | 1 h | Lundi, 8 h. Il s’est passé quelque chose ce week-end. La direction veut une réponse à 10 h. |

Fais-les dans l’ordre : chacun utilise ce que tu as construit avant. Une commande vérifie ton travail à la fin de chaque lab.

## À la fin, tu sauras

- Lire des traces de connexion
- Reconnaître une attaque
- Fermer un accès au bon moment
- Garder les preuves et écrire le rapport

## Arrêter et recommencer

- `./labo arreter` éteint le labo. Arrête aussi le Codespace pour garder ton quota.
- `./labo reparer` relance ce qui bloque.
- `./labo zero` remet tout à neuf et efface tes réglages.

Les autres parcours : https://jorel-labs.github.io/inside-iam/

© Jorel. Licence [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.fr) : partage avec le lien, sans vendre ni publier une version modifiée.
