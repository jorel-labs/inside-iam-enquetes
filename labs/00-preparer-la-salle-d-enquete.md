# Lab 0 : Préparer la salle d’enquête

Créer un domaine Keycloak réservé aux enquêtes, avec neuf personnes et un robot.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-enquetes/lab-0/)

Durée : 10 min

## 1. Démarrer

1. Sur la page de ce dépôt : bouton vert **Code**, onglet **Codespaces**, **Create codespace on main**. Attends que le terminal soit prêt.
2. Dans le terminal :
   ```
   ./labo enquete demarrer
   ```

**Tu dois obtenir :** « Domaine enquete prêt », avec l’adresse de la console.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Ce domaine est séparé de celui des autres labs. Pour tout recommencer : `./labo enquete neuf`.

</details>

## 2. Apprendre la règle d’or

1. **Regarde** avant de toucher.
2. **Note** l’heure, l’adresse et le compte.
3. **Ferme** l’accès de l’attaquant.
4. **Garde** les traces : ne supprime ni compte, ni journal.

**Tu dois obtenir :** Tu connais l’ordre : regarder, noter, fermer, garder.

## 3. Repérer les adresses normales

1. `192.0.2.10` : le bureau.
2. `192.0.2.50` : le serveur du robot.
3. `192.0.2.250` : les vérifications du labo. Ignore-les dans tes enquêtes.

**Tu dois obtenir :** Toute autre adresse mérite une question.

## Explique-le avec tes mots

<details><summary>Pourquoi ne pas supprimer tout de suite un compte suspect ?</summary>

Avec lui partent ses sessions, ses rôles et une partie de la preuve. On le désactive : l’attaquant est dehors, et l’enquête continue.

</details>

[Tous les labs](README.md) · [Lab suivant](01-allumer-les-traces.md)
