# Lab 6 : Défi : le rapport de 10 heures

<img src="../images/lab-6.webp" width="180" alt="">

Lundi, 8 h. Il s’est passé quelque chose ce week-end. La direction veut une réponse à 10 h.

[Faire ce lab sur le site, avec les cases à cocher](https://jorel-labs.github.io/inside-iam-enquetes/lab-6/)

Durée : 60 min

## 1. Ouvrir le dossier

1. Lance :
   ```
   ./labo enquete jouer 6
   ```

**Tu dois obtenir :** Le domaine est remis à neuf, avec le journal du week-end.

<details><summary>Indice</summary>

Cette commande efface le travail des labs précédents dans ce domaine.

</details>

## 2. Retracer l’histoire

1. Par où l’attaquant est-il entré ? Depuis quelle adresse ? Avec quel compte ?
2. Qu’a-t-il fait ensuite ? Comment comptait-il revenir ?

**Tu dois obtenir :** Une adresse, un compte touché, une porte dérobée.

<details><summary>Indice</summary>

Commence par **User events**, regarde par adresse. Puis passe à **Admin events**, et reviens aux connexions du compte créé.

</details>

## 3. Fermer

1. Coupe tous ses accès, sans perdre une seule trace.
2. Rends la même attaque plus difficile.

**Tu dois obtenir :** La vérification passe.

<details><summary>Indice</summary>

Labs 2, 3 et 4.

</details>

## 4. Écrire le rapport

1. Dix lignes, pour quelqu’un qui ne connaît pas Keycloak :
2. **Ce qui s’est passé**, avec les heures.
3. **Ce qui est touché**, et ce que tu ne sais pas encore.
4. **Ce qui est fait**, et ce qui reste à décider.

**Tu dois obtenir :** Une personne de la direction comprend en deux minutes.

<details><summary>Indice</summary>

Écris clairement ce que tu ignores. « Nous n’avons pas la preuve que des données sont sorties » n’est pas « aucune donnée n’est sortie ».

</details>

## Vérifie ton travail

```bash
./labo enquete 6 ADRESSE COMPTE PORTE
```

## Et après ?

<details><summary>Faut-il prévenir quelqu’un à l’extérieur ?</summary>

Peut-être. Si des données personnelles sont concernées, le RGPD prévoit en général une notification à la CNIL sous 72 heures. Ce n’est pas à l’équipe technique d’en décider seule : on appelle tout de suite le DPO et le juridique.

</details>

<details><summary>Que changes-tu le mois suivant ?</summary>

La MFA pour tous les administrateurs, des droits limités pour les prestataires, et une alerte à chaque création d’administrateur.

</details>

[Tous les labs](README.md)
