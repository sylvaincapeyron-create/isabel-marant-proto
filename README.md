# Prototype e-commerce (HP / PLP / PDP)

Socle Next.js 16 pour prototyper la refonte : page d'accueil, liste produits, fiche produit.
Tout est neutre et factice (pas de logo, visuels ni contenus officiels), prêt à recevoir les designs.

## Pages
- `/` : page d'accueil (hero, catégories, nouveautés, bloc éditorial)
- `/categorie/[slug]` : liste produits (`/categorie/tout` pour tout voir)
- `/produit/[slug]` : fiche produit
- `/login` : accès par mot de passe

## Où modifier
- Données factices : `lib/products.ts`
- Styles : `app/globals.css`
- Composants : `components/`
- Pages : `app/(site)/`

## Mot de passe
Le site entier est protégé par un mot de passe partagé, défini dans la variable d'environnement `SITE_PASSWORD`.
Les visiteurs n'ont pas besoin de compte Vercel. Changer la variable déconnecte tout le monde.
En local sans `SITE_PASSWORD`, l'accès est libre ; en production sans variable, le site affiche une erreur.

## En local
```bash
npm install
cp .env.example .env.local   # puis choisir un mot de passe
npm run dev                  # http://localhost:3000
```

## Déploiement Vercel
1. Vercel > Add New > Project > importer le dépôt GitHub (framework détecté : Next.js).
2. Avant de déployer : Environment Variables > ajouter `SITE_PASSWORD`.
3. Deploy. Chaque push sur `main` redéploie automatiquement.
4. Settings > Deployment Protection : désactiver « Vercel Authentication » pour que le lien soit accessible sans compte Vercel (le mot de passe applicatif prend le relais).
