# educadom

Site de Sophie Houriez, éducatrice spécialisée libérale (accompagnement à domicile d'enfants et d'adultes en situation de handicap).

## Ce que contient cette version

Un site statique qui s'ouvre directement dans un navigateur :

- **Site public** (`index.html`) : accompagnements, présentation (photo provisoire), déroulé, FAQ, mentions légales. Mise en page centrée, typographie Fraunces et Inter.
- **Page Tarifs** (`tarifs.html`) : 50 €/h en libéral, 40 €/h en CESU, ce qui est compris, aides (crédit d'impôt, PCH, AEEH), FAQ.
- **Blog** (`blog/`) : 11 articles optimisés pour Google et les moteurs IA (encadré « En bref » qui répond directement à la question, FAQ, données structurées BlogPosting, FAQPage et fil d'Ariane, ancrage local Bagnols-sur-Cèze, Gard rhodanien, Nord Vaucluse).
- **Référencement** : `sitemap.xml`, `robots.txt`, `llms.txt` (résumé pour les IA), balises meta et données structurées ProfessionalService sur l'accueil.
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

## Modifier le blog

Les articles sont dans `tools/blog/articles.py`. Après modification, régénérer les pages depuis la racine du dépôt :

```
python3 tools/blog/build.py .
```

## À personnaliser

**Nom de domaine** : remplacer `https://www.sophie-houriez.fr` (provisoire) dans `tools/blog/build.py`, `index.html` et `llms.txt`, puis régénérer.

En haut du script d'`index.html`, l'objet `CONFIG` : nom, secteur, téléphone, e-mail, SIRET, adresse, tarifs. La photo provisoire est un SVG dans la section « Qui suis-je », à remplacer par `<img src="photo.jpg" alt="Portrait de Sophie Houriez">`.

Créé par 404 Agency.
