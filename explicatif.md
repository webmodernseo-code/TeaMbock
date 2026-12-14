# TeaMbock — Vision du projet

Dernière mise à jour le 14 décembre 2026 · Phase actuelle — prototype frontend

TeaMbock est une équipe chrétienne du ministère CMCI, réunie autour de Mbock, son père spirituel. Les membres s’accompagnent dans leur marche avec Dieu et peuvent à leur tour accompagner des enfants spirituels. L’équipe fonctionne comme une association.

Le projet doit simplifier deux tâches qui prennent du temps aux responsables bénévoles. La première consiste à suivre la participation aux réunions. La seconde consiste à préparer ensemble le financement des événements tout au long de l’année.

## Les trois espaces

| Domaine prévu | Public | Usage |
| --- | --- | --- |
| teambock.com | Visiteurs et membres | Découvrir l’équipe et rejoindre les applications |
| pointage.teambock.com | Responsables du pointage | Planifier les réunions et comptabiliser les présences |
| cagnotara.teambock.com | Adhérents et administrateurs de la cagnotte | Financer les événements, en commençant par la région Auvergne-Rhône-Alpes (ARA) |

Le site vitrine reste volontairement simple avec un en-tête, une section d’accueil, une présentation de l’équipe et un pied de page. Les outils de gestion se trouvent dans les applications.

## Pointage

Le responsable se connecte à son espace administrateur. Il donne un nom et un type à la réunion, puis renseigne sa date et ses horaires. Il doit pouvoir enregistrer une arrivée immédiatement, compléter le départ plus tard et corriger un oubli. Si une personne revient, il ajoute un passage à la même personne.

### Exemple de référence pour vérifier les calculs

Réunion de prière de 8 h à midi.

| Personne | Arrivée | Départ | Temps de présence |
| --- | --- | --- | --- |
| Paul | 8 h 00 | 8 h 10 | 10 min |
| Marie | 8 h 00 | 10 h 00 | 2 h |
| Jean | 8 h 30 | 11 h 00 | 2 h 30 |
| David | 8 h 00 | 12 h 00 | 4 h |

Le bilan indique **4 personnes distinctes, 4 h de réunion et 8 h 40 de participation cumulée**. Le nombre d’arrivées peut dépasser celui des personnes distinctes. Si Paul revient de 11 h à midi, le bilan passe à 5 arrivées, 4 personnes et 9 h 40 de participation. La réunion dure toujours 4 h.

Les passages d’une même personne ne doivent pas se chevaucher. À terme, un identifiant permettra de distinguer les homonymes. Les bilans devront séparer les heures de réunion et de participation sur une réunion, une période ou l’ensemble des réunions. Prévoir un historique individuel et des exports.

## CagnotARA

L’équipe organise notamment une conférence annuelle. L’hébergement, les repas et les autres frais se préparent plusieurs mois à l’avance. Les partenaires choisissent un engagement adapté à leurs moyens pour que les organisateurs puissent anticiper le budget et limiter les collectes de dernière minute.

### Exemple de campagne sur douze mois

| Engagement par personne | Partenaires recherchés | Total mensuel attendu | Total annuel attendu |
| --- | ---: | ---: | ---: |
| 10 € par mois | 5 | 50 € | 600 € |
| 50 € par mois | 3 | 150 € | 1 800 € |
| 100 € par mois | 2 | 200 € | 2 400 € |
| **Total** | **10** | **400 €** | **4 800 €** |

Ces montants illustrent la démo. L’administrateur devra pouvoir définir la durée, les montants et le nombre de places pour chaque campagne. Afficher les places restantes et proposer « Je m’engage ». Éviter les niveaux commerciaux comme Starter, Pro ou Gold. Chaque contribution a sa place.

### Parcours de l’adhérent

1. Créer son compte ou se connecter, choisir une campagne et prendre un engagement.
2. Consulter les mois réglés, les échéances à venir, les éventuels retards et le solde restant.
3. Verser une ou plusieurs mensualités, jusqu’à douze en avance. À 50 € par mois, un versement de 150 € couvre trois mois. Aucune relance ne doit partir pour ces mois.
4. Pouvoir distinguer un don supplémentaire d’une avance sur les échéances.
5. Retrouver son historique, télécharger ses justificatifs et demander un remboursement.

### Pilotage par l’administrateur

L’administrateur de CagnotARA dispose de sa propre connexion. Il suit les campagnes, les partenaires à jour et les cotisations en attente. Il peut enregistrer un versement manuel, déclencher une relance et traiter un remboursement.

Le tableau de bord distingue **l’objectif, les engagements pris, les sommes effectivement reçues et les remboursements**. Un engagement annuel de 600 € avec un premier versement de 150 € représente 150 € encaissés. Un remboursement doit rester visible dans l’historique et entraîner une mise à jour des échéances concernées.

Prévoir des confirmations par e-mail, des relances bienveillantes, des reçus, des relevés, des factures lorsque le contexte s’y prête et des exports. Le type de document à émettre reste à valider avec l’association. Ne pas promettre de reçu fiscal à ce stade.

## État du prototype

Le dépôt contient une application Next.js 16 avec React, TypeScript, CSS, Lucide et des polices locales. Les accès actuels utilisent des fragments d’URL. Les domaines ci-dessus restent à configurer.

| Accès local | Fonctionnalités disponibles |
| --- | --- |
| [Accueil](http://localhost:3010/#accueil) | Présentation et navigation |
| [Administration Pointage](http://localhost:3010/#pointage) | Création de réunions, saisie de passages complets, retrait et calcul des durées |
| [Inscription](http://localhost:3010/#inscription) et [connexion adhérent](http://localhost:3010/#membre) | Profil de démonstration, engagement, versements simulés et relevé imprimable |
| [Administration CagnotARA](http://localhost:3010/#admin) | Suivi d’une campagne, ajout d’une mensualité et simulation du remboursement du dernier versement |

Pour lancer le projet, exécuter `npm ci` puis `npm run dev -- -p 3010` à la racine. Ouvrir http://localhost:3010 et ajouter le fragment voulu, par exemple `/#pointage`. La commande `npm run build` vérifie la compilation de production.

**Utiliser exclusivement des données fictives.** Les formulaires simulent les accès. Les données de démonstration sont conservées dans le navigateur, avec un seul profil adhérent partagé par les essais sur la même origine. Il n’y a ni authentification réelle, ni synchronisation entre appareils, ni paiement, ni envoi d’e-mail.

## Ordre de travail pour la suite

1. **Soigner le frontend.** Affiner la typographie, les espacements, les couleurs et les tableaux de bord. Tester sur téléphone, au clavier et sur ordinateur. Rendre les actions fréquentes faciles à repérer et prévoir les états vides, les erreurs et les confirmations.
2. **Construire le backend.** Choisir la base de données et la solution d’authentification. Contrôler les permissions côté serveur. Un adhérent accède à ses propres données. Les droits de pointage et de gestion financière sont attribués séparément.
3. **Finaliser les parcours.** Gérer les passages ouverts, les historiques, les campagnes multiples et les échéanciers. Intégrer les paiements, remboursements, documents et e-mails. Tester notamment les doubles notifications de paiement et les avances.
4. **Préparer la mise en service.** Vérifier les calculs avec les exemples ci-dessus, tester les accès par rôle, retirer les identifiants de démo, prévoir les sauvegardes et configurer les domaines.

Les choix du prestataire de paiement, du prélèvement automatique éventuel, des règles de remboursement et de la fréquence des relances restent ouverts. Mettre à jour ce fichier à chaque décision importante et déplacer les fonctionnalités livrées dans la section consacrée à l’existant.
