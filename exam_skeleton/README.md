# Exam Skeleton (Testlio Hands-on Simulation)

Ce dossier contient un squelette ultra minimal pour s'entraîner au challenge "Hands-on Assignment: TypeScript + Selenium".

## Objectifs du squelette

- Démarrer un test d'inscription (register) rapidement.
- Montrer un POM condensé (1 page = 1 classe).
- Fournir un flux reproductible avec logs d'étapes et assertions simples.

## Arborescence proposée

```
exam_skeleton/
  README.md                (ce fichier)
  config.ts                (config basique)
  lib/Browser.ts           (wrapper driver)
  pages/SignupPage.ts      (exemple page)
  tests/register.test.ts   (script principal)
  utils/assert.ts          (helpers assertions)
```

## Simulation déroulement de l'épreuve (informations générales)

Les formats exacts peuvent évoluer, mais un scénario courant (retours de candidats) :

1. Réception d'un lien vers une plateforme (souvent Coderbyte ou similaire).
2. Environnement: éditeur en ligne + console + parfois pré-installation Node & libs de base.
3. Énoncé: implémenter un script d'automatisation (ex: créer un compte, vérifier des éléments, supprimer).
4. Contraintes typiques:
   - Fournir un code lisible, structuré (POM recommandé mais pas obligatoire si temps court).
   - Utiliser TypeScript strict si possible (sinon JS propre commenté).
   - Ajouter des assertions explicites.
   - Pas de dépendances lourdes supplémentaires (sauf éventuellement faker / uuid si déjà présent).
5. Durée: souvent 45–90 minutes selon la complexité.
6. Submission: exécution des tests / capture du résultat dans la plateforme.
7. Entretien de revue (live debrief vidéo):
   - Expliquer choix de sélecteurs.
   - Justifier stratégie d'attente (waits) et gestion erreurs.
   - Montrer comment vous factoriseriez en POM plus étendu si plus de temps.
   - Discuter amélioration future (CI, reporting, robustesse, données dynamiques).

## Bonnes pratiques à expliquer en debrief

- Sélecteurs stables (data-qa / id) > CSS contextuel > XPath fallback.
- Attentes explicites encapsulées pour éviter duplication.
- Assertions métier claires (ex: "Account created banner visible").
- Nettoyage (driver.quit) garanti.
- Génération email unique idempotente.

## Roadmap d'entraînement

1. Refaire le flux sans copier-coller: viser < 15 min.
2. Ajouter gestion d'erreur + screenshot.
3. Refactor en multi-pages (HomePage, SignupPage, AccountPage...).
4. Ajouter un test second (login) réutilisant les mêmes objets.
5. Optimiser pour headless + config via ENV.

## Quiz / Plateforme: Tips

- Tester fréquemment (run partiel possible si vous entourez d'un if(true) des blocs).
- Commit mental: première version fonctionnelle rapide, puis améliorer.
- Si blocage locator > fallback: console.log(await el.getAttribute('outerHTML')).
- Expliquer _avant_ d'écrire trop de code dans le debrief: architecture pensée.

---

Bonne pratique: démarrez par `npm install` localement pour vérifier que le squelette marche avant de simuler le temps réel.
