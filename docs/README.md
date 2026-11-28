# Application interactive - Finance de marché L3 AES

Mini-site statique pour publier l'application HTML du cours.

Réalisé par C.J. Godlewski assisté par IA-LLM.

## Avertissement

Cette application est diffusée à des fins exclusivement pédagogiques dans le cadre du cours de Finance de marché en L3 AES.

Les données affichées constituent des instantanés indicatifs de marché. Elles peuvent être incomplètes, approximatives ou ne pas être à jour. Elles ne constituent ni une information financière en temps réel, ni un conseil financier, ni une recommandation d'investissement.


## Révision du 28 novembre 2026

Le cours et les instantanés de données ont été conservés. La révision corrige les unités du BPA/DPA, le sens des flux du payeur fixe, le maintien des taux saisis du swap, la VaR normale à plusieurs jours avec moyenne non nulle et le traitement des rangs historiques indisponibles. Les performances sont présentées comme des scénarios sur six mois : volatilité recalculée avec 126 séances et taux OAT divisé par deux ; les rendements préremplis et bêtas ne constituent pas une mesure historique validée. Les ratios fournisseurs du tableau de bord restent distincts des ratios calculés à partir des agrégats.

L’interface s’adapte aux petits écrans, conserve la sélection des titres et propose trois exercices courts avec corrigé replié. Les liens directs peuvent être utilisés dans Moodle, par exemple `#actions`, `#risques/var-hist` et `#derives/der-swap` après l’URL du site. La navigation garde le module et l’onglet dans l’adresse.

Vérification numérique reproductible depuis la racine : `node tests/calculators.cjs`. Ce contrôle couvre les calculs modifiés et quelques saisies invalides ; il ne constitue pas un audit exhaustif de tous les modules. Contrôle visuel effectué dans un navigateur, notamment à 390 pixels de largeur.
