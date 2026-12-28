# Lab 2 : Un compte visé

<img src="../images/lab-2.webp" width="180" alt="">

Karim appelle : une connexion qui n’est pas la sienne. Quelqu’un a-t-il trouvé son mot de passe ?

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-enquetes/lab-2/)

Durée : 30 min. Avant : Lab 1

## 1. Jouer la scène

1. Lance :
   ```
   ./labo enquete jouer 2
   ```

**Tu dois obtenir :** Karim t’appelle.

## 2. Lire le journal

1. **Events**, **User events**, puis **Refresh**.
2. Regarde le type, l’heure et l’adresse des dernières lignes.

**Tu dois obtenir :** Douze **LOGIN_ERROR**, puis un **LOGIN**. Même adresse, en quelques secondes.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Un humain ne tape pas douze mots de passe en trois secondes. Et le dernier a marché : l’attaquant est entré.

</details>

## 3. Mettre l’attaquant dehors

1. **Users**, `karim`, onglet **Sessions** : ferme toutes ses sessions.
2. Onglet **Credentials**, **Reset password** : un nouveau mot de passe, en laissant **Temporary** sur **On**.

**Tu dois obtenir :** Karim n’a plus aucune session ouverte.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Dans cet ordre. Un nouveau mot de passe ne coupe pas à lui seul une session déjà ouverte.

</details>

## 4. Empêcher la suite

1. **Realm settings**, **Security defenses**, **Brute force detection**.
2. **Brute Force Mode** : **Lockout temporarily**. **Max login failures** : `5`. **Save**.

**Tu dois obtenir :** Au bout de cinq erreurs, le compte se bloque un moment.

## Vérifie ton travail

```bash
./labo enquete 2 ADRESSE
```

## Explique-le avec tes mots

<details><summary>Que dis-tu à Karim ?</summary>

Qu’il a bien fait d’appeler. Qu’il change ce mot de passe partout où il l’utilisait aussi. Et tu lui demandes ce qu’il a vu, sans reproche : sinon, la prochaine fois, il se taira.

</details>

<details><summary>Que cherches-tu ensuite ?</summary>

Ce que l’attaquant a fait entre son entrée et ta réaction : les applis ouvertes, les fichiers lus, et la même adresse sur d’autres comptes.

</details>

[Tous les labs](README.md) · [Lab suivant](03-un-mot-de-passe-tous-les-comptes.md)
