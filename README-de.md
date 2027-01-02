# dsh-bid-ca-precheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Prüfen Sie Angebots-Compliance-Antwortregister vorab anhand eines versionierten Regelpakets (BC-001…BC-006) auf Vollständigkeit und interne Konsistenz — inklusive leerer Antworten, doppelter Klauselnummern, fehlender Nachweise und verbliebener Vorlagen-Platzhalter.

![dsh-bid-ca-precheck Werkzeugkarte](docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png)

## Überblick

`dsh-bid-ca-precheck` ist ein lokales, schreibgeschütztes DeepSeek-Harness-(DSH)-Plugin für Angebotsmanager und Vergabestellen. Es liest JSON/YAML-Compliance-Register (mit chinesischen oder englischen Spaltenköpfen) und prüft sie anhand von `rules/bid-ca-precheck.yaml` auf leere Antworten, unzulässige Bewertungsbegriffe, doppelte Klauselnummern, fehlende Projekt-/Bieterkopfdaten, fehlende Nachweise bei Hochrisiko-Klauseln sowie verbliebene Platzhalter.

## Schnellstart

### 1. Plugin installieren

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

### 2. Mit dem mitgelieferten Beispiel testen

Geben Sie im DeepSeek-Harness-Chat ein:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

Das Plugin prüft `samples/quickstart/input/BC-001-unsafe.json` und gibt die Treffer (1 `warn`, `skipped: 2`) samt Zeilen- und Spaltenangabe aus.

![dsh-bid-ca-precheck Schnellstart-Beispiel](docs/assets/quickstart.png)

## Kernfunktionen

- **6 deklarative Regeln (BC-001…BC-006)**: Definiert in `rules/bid-ca-precheck.yaml`, sodass Platzhalterlisten und Hochrisiko-Schlüsselwörter ohne Codeänderungen angepasst werden können.
- **Keine `error`-Urteile**: Automatisierte Tests stellen sicher, dass keine Regel `error` ausgibt (`derived-from-principle` maximal `warn`, `institutional-configuration` maximal `info`); die Vergabeentscheidung verbleibt beim Bewertungsgremium.
- **Duplikat- und Platzhaltererkennung**: `BC-003` prüft Klausel-IDs ohne Berücksichtigung von Leerzeichen; `BC-006` erkennt Reste wie `【`, `】`, `{{`, `}}`, `XXX`, `待填` und `TBD`.
- **Kein stilles Durchwinken**: Unkonfigurierte `BC-002` (`values`) und `BC-005` (`highRiskKeywords`) melden explizit `skipped`, bis sie gepflegt werden.

## Funktionsweise

Das Plugin läuft rein lokal als schreibgeschütztes ESM ohne Netzwerk- oder LLM-Aufrufe, wertet `BC-001…BC-006` aus und liefert strukturierte `issues`, `skipped`, `warnings` sowie einen Pflicht-Haftungsausschluss.

![dsh-bid-ca-precheck Arbeitsablauf](docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg)

## Befehle, Werkzeuge und Oberfläche

| Werkzeug | Risikostufe | Zweck |
|---|---|---|
| `bid_ca_precheck` | R0 (Nur Lesen) | Prüft JSON/YAML-Compliance-Register gegen BC-001…BC-006 und liefert einen strukturierten Abweichungsbericht |

Details zu allen 6 Regeln, Rechtsgrundlagen und Konfigurationsschlüsseln finden Sie in [docs/configuration.md](docs/configuration.md).

## Konfiguration

Läuft standardmäßig mit `rules/bid-ca-precheck.yaml`. Überschreiben Sie bei Bedarf `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` oder `timeoutMs` (Standard `120000`) in `cordis.patch.yml`. Vollständige Referenz in [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen und bekannte Einschränkungen

- **Offline und schreibgeschützt**: Ändert keine Originaldateien, führt keine Netzwerkaufrufe aus und hält vertrauliche Angebotsdaten lokal.
- **Nur Register-Vorprüfung**: Entscheidet nicht über Angebotsgültigkeit, wesentliche Abweichungen oder Ausschluss—dies obliegt allein dem Bewertungsgremium.
- **Eingabeformat**: Liest JSON/YAML nativ; Excel-Tabellen sollten vorab im Chat konvertiert werden.

## Kompatibilität

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst für `0.4.1-alpha.1` PTC-Standardmodus) · Node.js `^24.22.3 || >=26.13.1` · Lokaler schreibgeschützter Regelprüfer

## Erweiterungen und fortgeschrittene Nutzung

- Pflegen Sie `values` in `BC-002` und `highRiskKeywords` in `BC-005` für organisationsspezifische Vokabulare und Nachweisprüfungen.
- Installieren Sie das gesamte `tender`-Paket über `dsh-check-pack` (`./install-pack.sh --pack tender`).

## FAQ

**F: Warum sind `BC-002` und `BC-005` standardmäßig `skipped`?**
A: Beide benötigen organisationsspezifische Listen (`values` und `highRiskKeywords`), die leer ausgeliefert werden; nach der Konfiguration greifen sie automatisch.

**F: Wertet `BC-003` `3.2` und ` 3.2 ` als Duplikat?**
A: Ja, Leerzeichen werden beim Vergleich von Klausel-IDs ignoriert.

**F: Prüft `BC-001`, ob die Antwort die Anforderung inhaltlich erfüllt?**
A: Nein, es wird nur geprüft, ob die Spalte `response` ausgefüllt ist.

## Ökosystem und Interoperabilität

- Teil des Domänenpakets `tender` in `dsh-check-pack`.
- Alle PerryLink-Plugins finden Sie in [docs/family.md](docs/family.md).

## Entwicklung und Lizenz

```bash
pnpm install
pnpm run check
```

`pnpm run check` führt `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` aus.

Lizenziert unter [Apache-2.0](LICENSE).
