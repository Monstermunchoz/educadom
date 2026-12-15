# educadom

Site de Sophie Houriez, éducatrice spécialisée libérale (accompagnement à domicile d'enfants et d'adultes en situation de handicap).

## Ce que contient cette version

Un seul fichier, `index.html`, qui s'ouvre directement dans un navigateur :

- **Site public** : accompagnements, présentation (photo provisoire), tarifs (50 €/h en libéral, 40 €/h en CESU), déroulé, FAQ, mentions légales.
- **Questionnaire de demande en 4 étapes** : demandeur, personne accompagnée (âge, situation, MDPH, protection, lieu de vie), besoin précis (types d'aide, fréquence, jours, créneaux), financement et message.
- **Espace pro** (`#pro`, mot de passe de démo `demo`) : aperçu, demandes complètes reçues par le site, agenda à la semaine, fiches clients, factures (libéral) et relevés d'heures (CESU) préparés depuis l'agenda, messagerie.
- **Espace client** (`#client`, mot de passe de démo `demo`) : prochains rendez-vous, messages, factures et relevés.

## Important : c'est une maquette fonctionnelle

Les données sont enregistrées dans le navigateur (localStorage). Rien n'est partagé entre la pro et ses clients, et il n'y a pas de vrais comptes. Pour la mise en production il faut :

1. **Un backend avec base de données et authentification** (par ex. Supabase ou Firebase) : comptes pro et clients, demandes, rendez-vous, messages, factures.
2. **L'envoi d'e-mails** (par ex. Resend, Brevo) : notification à chaque nouvelle demande et à chaque message.
3. **Des factures en PDF** générées côté serveur, avec numérotation continue.
4. **Un hébergement** (Netlify, Vercel ou OVH) et un nom de domaine.
5. **RGPD** : les données concernent le handicap, donc des données de santé. Il faut un hébergeur adapté, une politique de confidentialité et idéalement un hébergement certifié HDS.

## À personnaliser

En haut du script, l'objet `CONFIG` : nom, secteur, téléphone, e-mail, SIRET, adresse, tarifs. La photo provisoire est un SVG dans la section « Qui suis-je », à remplacer par `<img src="photo.jpg" alt="Portrait de Sophie Houriez">`.

Créé par 404 Agency.
