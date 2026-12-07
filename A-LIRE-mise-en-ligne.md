# Gentleman sur mesure : mise en ligne

## 1. Acheter le nom de domaine (~10 €/an)
- Domaine principal conseillé : **accompagnateurparis.fr** (non trouvé dans le registre au 5/12/2026 : à confirmer au moment de l'achat).
- Registrars : OVHcloud, Gandi, IONOS.
- Domaines secondaires possibles (optionnels) : accompagnateur-sur-mesure.fr, accompagnateursurmesure.fr, et le .com.
  - IMPORTANT : chaque domaine secondaire doit faire une **redirection 301** vers le principal. Ne jamais publier le même site sur plusieurs domaines : Google le voit comme du contenu dupliqué et ça fait baisser le classement.
- Si tu prends un autre domaine principal : remplace `accompagnateurparis.fr` dans tous les fichiers (chercher/remplacer).

## 2. Héberger le site (0 à 5 €/mois)
Site statique (pas de base de données) :
- **Gratuit** : Netlify ou Cloudflare Pages → glisser-déposer le dossier, puis brancher le domaine.
- **Payant simple** : hébergement mutualisé OVH (~3-5 €/mois), envoi des fichiers par FTP.

## 3. Formulaire de contact (gratuit)
- Créer un compte sur formspree.io, créer un formulaire, copier l'identifiant.
- Dans `index.html`, remplacer `VOTRE-ID` dans `https://formsubmit.co/ajax/contact@accompagnateurparis.fr`.

## 4. Adresse e-mail pro
- contact@accompagnateurparis.fr : souvent incluse chez OVH/Gandi avec le domaine, sinon Zoho Mail (gratuit) ou Proton.

## 5. Statut et mentions légales
- Activité payante = activité professionnelle. Le plus simple : **micro-entreprise** (déclaration gratuite sur formalites.entreprises.gouv.fr), pour avoir un SIRET.
- Compléter `mentions-legales.html` (SIRET, adresse : tu peux utiliser une domiciliation pour ne pas afficher ton domicile, environ 10-20 €/mois).

## 6. Référencement (SEO)
Déjà en place : titres et descriptions optimisés Nancy / Metz / Pont-à-Mousson / Lorraine, données structurées (service, zones, FAQ, articles), sitemap.xml, robots.txt, site rapide et adapté au mobile.

À faire après la mise en ligne :
1. **Google Search Console** : ajouter le domaine, envoyer `sitemap.xml`.
2. **Bing Webmaster Tools** : idem (2 minutes).
3. **Fiche Google Business Profile** (zone desservie, sans afficher d'adresse) : c'est ce qui fait apparaître sur Google Maps pour « coach séduction Nancy », etc.
4. **Annuaires et réseaux** : Instagram, page Facebook, annuaires de coachs, Pages Jaunes → liens vers le site.
5. **Publier 1 à 2 articles par mois** plutôt que 50 d'un coup : Google valorise la régularité et la qualité. Idées : « Coaching séduction Metz », « Partenaire de golf Nancy », « Que faire à Nancy le week-end », « Premier rendez-vous à Metz : 10 adresses ».
6. **Avis clients réels** sur la fiche Google : demande-les à tes vrais clients.

Délai réaliste : 2 à 6 mois pour apparaître en première page sur les recherches locales précises (« coach séduction Nancy »). Les termes très généraux ne sont pas réalistes face aux gros sites.

## 7. Budget récapitulatif
| Poste | Coût |
|---|---|
| Nom de domaine principal | ~10 €/an |
| Domaines secondaires (option) | ~10 €/an chacun |
| Hébergement | 0 à 5 €/mois |
| Formulaire (Formspree) | gratuit |
| E-mail pro | 0 à 3 €/mois |
| Domiciliation (option) | 10 à 20 €/mois |
| Micro-entreprise | gratuit |
| **Total minimum** | **~10-20 € la première année** |

## 8. Photos
L'emplacement du portrait (section « Enchanté, je m'appelle Charles ») affiche un monogramme élégant. Pour mettre une vraie photo, remplace le bloc `<div class="portrait">` par une image de toi (cadrage de dos, de profil, ou en contre-jour si tu veux rester discret).
