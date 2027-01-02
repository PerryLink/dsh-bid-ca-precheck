# dsh-bid-ca-precheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Pré-contrôlez l'exhaustivité et la cohérence interne des registres de conformité d'appels d'offres via un jeu de règles versionné (BC-001…BC-006), en repérant réponses vides, doublons de clauses, justificatifs manquants et espaces réservés résiduels.

![Carte outil dsh-bid-ca-precheck](docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png)

## Aperçu

`dsh-bid-ca-precheck` est un plugin local en lecture seule pour DeepSeek Harness (DSH), destiné aux équipes appels d'offres et aux agences de passation. Il analyse les registres JSON/YAML de conformité (en-têtes chinois ou anglais) selon `rules/bid-ca-precheck.yaml` pour signaler réponses vides, statuts hors vocabulaire, numéros de clause dupliqués, en-têtes manquants, lignes à haut risque sans justificatif et marqueurs de modèle non remplacés.

## Démarrage rapide

### 1. Installer le plugin

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

### 2. Tester avec l'échantillon fourni

Saisissez dans le chat DeepSeek Harness :

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

Le plugin évalue `samples/quickstart/input/BC-001-unsafe.json` et renvoie les écarts (1 `warn`, `skipped: 2`) avec la ligne et la colonne exactes.

![Exemple de démarrage rapide dsh-bid-ca-precheck](docs/assets/quickstart.png)

## Fonctionnalités clés

- **6 règles déclaratives (BC-001…BC-006)** : Définies dans `rules/bid-ca-precheck.yaml` pour adapter les marqueurs et mots-clés à haut risque sans modifier le code.
- **Zéro décision `error`** : Des tests automatisés garantissent qu'aucune règle n'émet `error` (`derived-from-principle` plafonne à `warn`, `institutional-configuration` à `info`), la décision finale appartenant au comité d'évaluation.
- **Détection des doublons et marqueurs** : `BC-003` vérifie l'unicité des clauses en ignorant les espaces ; `BC-006` repère `【`, `】`, `{{`, `}}`, `XXX`, `待填` et `TBD`.
- **Aucun passage silencieux** : `BC-002` (`values`) et `BC-005` (`highRiskKeywords`) sont livrées vides et signalent explicitement `skipped` tant qu'elles ne sont pas configurées.

## Fonctionnement

Exécuté localement en ESM lecture seule sans réseau ni appel LLM, le plugin parcourt le registre, applique `BC-001…BC-006` et renvoie `issues`, `skipped`, `warnings` ainsi qu'un avertissement obligatoire.

![Flux de travail dsh-bid-ca-precheck](docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg)

## Commandes, outils et interface

| Outil | Niveau de risque | Rôle |
|---|---|---|
| `bid_ca_precheck` | R0 (Lecture seule) | Évalue un registre JSON/YAML de conformité avec BC-001…BC-006 et renvoie un rapport structuré |

Voir [docs/configuration.md](docs/configuration.md) pour le détail des 6 règles, références et clés de configuration.

## Configuration

Prêt à l'emploi avec `rules/bid-ca-precheck.yaml`. Vous pouvez surcharger `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` ou `timeoutMs` (défaut `120000`) dans `cordis.patch.yml`. Détails complets dans [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, autorisations et limitations connues

- **Hors ligne et lecture seule** : Ne modifie jamais les fichiers sources et n'effectue aucune requête réseau, préservant la confidentialité des offres en local.
- **Pré-contrôle de registre uniquement** : Ne statue pas sur la recevabilité ou le rejet d'une offre—décision réservée au comité d'évaluation.
- **Format d'entrée** : Lit nativement JSON/YAML ; convertissez vos classeurs Excel dans le chat avant vérification.

## Compatibilité

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Vérificateur de règles hors ligne en lecture seule

## Extensions et utilisation avancée

- Renseignez `values` (`BC-002`) et `highRiskKeywords` (`BC-005`) pour activer le vocabulaire et les contrôles de justificatifs propres à votre organisation.
- Installez tout le pack `tender` via `dsh-check-pack` (`./install-pack.sh --pack tender`).

## FAQ

**Q : Pourquoi `BC-002` et `BC-005` sont-elles marquées `skipped` par défaut ?**
R : Elles nécessitent des listes propres à votre organisation (`values` et `highRiskKeywords`), livrées vides pour éviter toute supposition ; configurez-les pour activer les règles.

**Q : `BC-003` considère-t-elle `3.2` et ` 3.2 ` comme des doublons ?**
R : Oui, les espaces sont ignorés lors de la comparaison des numéros de clause.

**Q : `BC-001` juge-t-elle si la réponse satisfait sur le fond l'exigence ?**
R : Non, elle vérifie uniquement que la colonne `response` est renseignée.

## Écosystème et interopérabilité

- Membre du pack de domaine `tender` dans `dsh-check-pack`.
- Parcourez tous les plugins PerryLink dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm run check
```

`pnpm run check` exécute `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Sous licence [Apache-2.0](LICENSE).
