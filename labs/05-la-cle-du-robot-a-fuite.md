# Lab 5 : La clé du robot a fuité

<img src="../images/lab-5.webp" width="180" alt="">

La clé d’un robot traîne dans un dépôt public. Quelqu’un l’a-t-il déjà utilisée ?

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-enquetes/lab-5/)

Durée : 30 min. Avant : Lab 1

## 1. Jouer la scène

1. Lance :
   ```
   ./labo enquete jouer 5
   ```

**Tu dois obtenir :** Un message anonyme arrive.

## 2. Chercher les connexions du robot

1. **User events**, **Search events**, **Event saved type** : **Client login**.
2. Compare les adresses.

**Tu dois obtenir :** Le serveur habituel, et une adresse inconnue.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Un robot n’a ni téléphone ni télétravail : il se connecte toujours du même endroit. Une adresse nouvelle est un signal fort.

</details>

## 3. Changer la clé

1. **Clients**, `robot-factures`, onglet **Credentials**, **Client Secret**, **Regenerate**.

**Tu dois obtenir :** L’ancienne clé ne marche plus.

<details><summary>Bon à savoir, ou si ça bloque</summary>

En production, le vrai robot tombe en panne à cette seconde. On prévient son équipe et on lui transmet la nouvelle clé par un coffre, jamais par mail.

</details>

## 4. Raccourcir les jetons

1. Onglet **Advanced**, **Advanced settings**, **Access Token Lifespan** : **Expires in**, 5 minutes. **Save**.

**Tu dois obtenir :** Un jeton volé ne sert plus que cinq minutes.

## Vérifie ton travail

```bash
./labo enquete 5 ADRESSE
```

## Explique-le avec tes mots

<details><summary>Supprimer la clé du dépôt suffit-il ?</summary>

Non. Elle reste dans l’historique, et des robots lisent les dépôts publics en continu. Une clé publiée est une clé perdue : on la change.

</details>

<details><summary>Comment s’en passer ?</summary>

Le robot prouve son identité avec un certificat ou un jeton signé par sa plateforme, valable quelques minutes. Il n’y a plus rien à copier dans un fichier.

</details>

[Tous les labs](README.md) · [Lab suivant](06-defi-le-rapport-de-10-heures.md)
