# Lab 3 : Un mot de passe, tous les comptes

<img src="../images/lab-3.webp" width="180" alt="">

Aucune alerte, aucun compte bloqué. Pourtant, quelqu’un est entré.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-enquetes/lab-3/)

Durée : 30 min. Avant : Lab 2

## 1. Jouer la scène

1. Lance :
   ```
   ./labo enquete jouer 3
   ```

**Tu dois obtenir :** « Tout a l’air calme. »

## 2. Changer de regard

1. Dans **User events**, ne regarde plus un compte. Regarde **une adresse**.
2. Compte les comptes touchés depuis cette adresse.

**Tu dois obtenir :** Dix comptes, un seul essai chacun. Deux de ces comptes n’existent même pas.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Cette attaque s’appelle « password spraying ». Le blocage du lab 2 compte les erreurs par compte. Avec une erreur chacun, il ne se déclenche jamais.

</details>

## 3. Trouver le compte ouvert

1. Au milieu des **LOGIN_ERROR**, cherche le **LOGIN**.

**Tu dois obtenir :** Un compte avait ce mot de passe.

## 4. Le protéger

1. Ferme ses sessions, puis change son mot de passe.
2. Dans **Required user actions**, ajoute **Configure OTP**. **Save**.

**Tu dois obtenir :** À la prochaine connexion, cette personne enregistrera un second facteur.

## 5. Relever le niveau

1. **Authentication**, **Policies**, **Password policy** : ajoute **Minimum length**, valeur `14`. **Save**.

**Tu dois obtenir :** La règle s’applique aux prochains mots de passe.

<details><summary>Bon à savoir, ou si ça bloque</summary>

Le mot de passe trouvé était une saison et une année. C’est l’un des premiers que tout attaquant essaie.

</details>

## Vérifie ton travail

```bash
./labo enquete 3 IDENTIFIANT
```

## Explique-le avec tes mots

<details><summary>Quelle alerte aurait vu cette attaque ?</summary>

« Plus de cinq comptes différents en échec depuis la même adresse, en dix minutes. » On la règle dans l’outil qui rassemble les traces.

</details>

<details><summary>Quelle mesure casse vraiment cette attaque ?</summary>

La MFA, ou les passkeys. Un mot de passe deviné ne suffit plus pour entrer.

</details>

[Tous les labs](README.md) · [Lab suivant](04-un-compte-apparu-dans-la-nuit.md)
