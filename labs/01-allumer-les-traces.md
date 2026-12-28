# Lab 1 : Allumer les traces

<img src="../images/lab-1.webp" width="180" alt="">

Sans journal, pas d’enquête. Tu l’actives, puis tu y cherches une réponse.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-enquetes/lab-1/)

Durée : 20 min

## 1. Garder les connexions

1. Console, domaine **enquete**, **Realm settings**, onglet **Events**, puis **User events settings**.
2. **Save events** : **On**. **Expiration** : 30 **Days**. **Save**.

**Tu dois obtenir :** Keycloak garde les connexions pendant 30 jours.

<details><summary>Bon à savoir, ou si ça bloque</summary>

La durée est une vraie décision : assez longue pour enquêter, et compatible avec les règles sur les données personnelles. Souvent, les traces partent aussi vers un outil central.

</details>

## 2. Garder les actions des administrateurs

1. Onglet **Admin events settings**.
2. **Save events** : **On**. **Include representation** : **On**. **Save**.

**Tu dois obtenir :** Keycloak gardera qui a changé quoi, et la valeur mise.

## 3. Faire vivre la matinée

1. Lance :
   ```
   ./labo enquete jouer 1
   ```

**Tu dois obtenir :** « Une matinée normale vient de passer. »

## 4. Chercher Karim

1. Menu **Events**, **User events**.
2. Ouvre **Search events**, cherche l’identifiant de Karim ou parcours la liste. La flèche au début d’une ligne montre les détails.
3. Karim n’était pas au bureau. D’où s’est-il connecté ?
   ```
   ./labo enquete 1 ADRESSE
   ```

**Tu dois obtenir :** RÉUSSI.

<details><summary>Bon à savoir, ou si ça bloque</summary>

La colonne montre un long identifiant. Le nom est dans les détails, à la ligne **username**. Plus court : **Users**, `karim`, onglet **Events**.

</details>

## Vérifie ton travail

```bash
./labo enquete 1 ADRESSE
```

## Explique-le avec tes mots

<details><summary>Une adresse différente veut-elle dire une attaque ?</summary>

Non. Télétravail, téléphone, VPN… Une adresse nouvelle pose une question, elle ne donne pas la réponse. Ici, on demande à Karim.

</details>

[Tous les labs](README.md) · [Lab suivant](02-un-compte-vise.md)
