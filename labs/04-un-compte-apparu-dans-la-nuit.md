# Lab 4 : Un compte apparu dans la nuit

<img src="../images/lab-4.webp" width="180" alt="">

Un compte que personne ne connaît est là ce matin, avec des droits d’administration.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-enquetes/lab-4/)

Durée : 30 min. Avant : Lab 1

## 1. Jouer la scène

1. Lance :
   ```
   ./labo enquete jouer 4
   ```

**Tu dois obtenir :** Un compte est apparu.

## 2. Trouver le compte

1. **Users** : cherche l’intrus.
2. Regarde son onglet **Role mapping**.

**Tu dois obtenir :** `svc-sauvegarde` peut gérer tous les comptes. Son nom ressemble à un compte technique, pour ne pas attirer l’œil.

## 3. Trouver l’auteur

1. **Events**, onglet **Admin events**.
2. Cherche les lignes **CREATE**, sur **USER** puis sur **CLIENT_ROLE_MAPPING**. Clique sur l’identifiant dans la colonne **User**.

**Tu dois obtenir :** Le nom de l’auteur, et l’adresse utilisée.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Les lignes **USER_LOGIN_FAILURE** viennent du labo lui-même. Ignore-les.

</details>

## 4. Fermer les deux accès

1. Désactive le compte inconnu : interrupteur **Enabled**. Ne le supprime pas.
2. Désactive aussi le compte de l’auteur, et ferme ses sessions.

**Tu dois obtenir :** Plus personne n’entre par là.

<details><summary>Bon à savoir, ou si ça bloque</summary>

L’auteur est peut-être une victime : son compte a pu être volé. Le couper ne l’accuse de rien. On l’appelle, sur un numéro déjà connu.

</details>

## Vérifie ton travail

```bash
./labo enquete 4 IDENTIFIANT
```

## Explique-le avec tes mots

<details><summary>Pourquoi un attaquant crée-t-il un compte ?</summary>

Pour revenir. Si on change le mot de passe volé, sa porte dérobée reste ouverte. C’est pourquoi on cherche toujours ce qui a été créé après l’intrusion.

</details>

<details><summary>Un prestataire doit-il pouvoir donner des droits d’administration ?</summary>

Non. Il gère les comptes de son périmètre, et la création d’un administrateur passe par une deuxième personne. Regarde le [lab 3 de Keycloak](https://jorel-labs.github.io/inside-iam-keycloak/lab-3/).

</details>

[Tous les labs](README.md) · [Lab suivant](05-la-cle-du-robot-a-fuite.md)
