# 🐢 Tika · Die atmende Schildkröte

> **Interaktiver Atembegleiter, Ozean-Inselwelt, Meeresmuster & Biofeedback-Respirations-Engine**

[![CI](https://github.com/felixinberlin/atmende-schildkroete/actions/workflows/ci.yml/badge.svg)](https://github.com/felixinberlin/atmende-schildkroete/actions/workflows/ci.yml)
[![Tests](https://img.shields.io/badge/tests-90%20passed-10b981.svg)](https://github.com/felixinberlin/atmende-schildkroete)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)

**Tika** ist ein freundlicher Atembegleiter zum Entspannen und Innehalten. Das Projekt verbindet Atemübungen mit einer poetischen Meereswelt, generativen Mandalas und Klängen aus der Web Audio API.

---

## 🌟 Highlights & Funktionen

- 🐢 **Vollständig geriggter Schildkröten-Charakter (Tika):**
  - Parametrisch gesteuerte Flossenschläge, Kopfbewegungen, Schnabelatmung, Augenblinzeln und Panzerhebung.
  - Vollständige frame-to-frame Kontinuität ohne ruckartige Übergänge (mathematisch stetig und differenzierbar).
- 🫁 **Menschlicher Atembegleiter (Anatomischer Querschnitt):**
  - Gleichzeitige Darstellung der menschlichen Atmung: Absenkung der Zwerchfellkuppel, Drehung des Rippenbogens, Dehnung der Bauch- und Brustwand, Hebung der Schlüsselbeine und sichtbare Luftstrom-Partikel.
  - Unterstützt passive elastische Rückstellung oder sanfte abdominale Ausatmung sowie Hände-am-Körper- oder Hebearm-Modi.
- 🗺️ **Inselkarte & Ozean-Archipel:**
  - Erkunde eine Meereswelt mit 6 einzigartigen Inseln, die jeweils einer Atemtechnik und eigenen Meeresüberfahrten zugeordnet sind.
- 🔭 **Zuschauer-Weltreise (Spectator Voyage):**
  - Entspannungsmodus mit Tika beim Durchschwimmen von 5 Meeresbiomen (*Korallenriff, Tiefseequellen, Mangrovenbucht, Seegraswiesen, Offener Ozean*).
  - Liebevoll verfasste deutsche Dialoge und Begegnungen mit Delfinen, Mantarochen, Quallen und Tiefsee-Biolumineszenz.
- 🌀 **Meeresmuster & Generative Sacred Geometry:**
  - Mit jedem Atemzug webt Tika leuchtende Pfade in den Ozean: *Gezeiten-Rosette, Kompass-Kristall (Box-Spirograph), Nautilus-Mondspirale, Kelp-Blüte (Dirga-3-Stufen), Gleichklang-Acht (Lissajous-Infinity)* und *Seestern-Kranz*.
- 📖 **Reisetagebuch & Mandala-Vektorexport (Breath Journal):**
  - Lokale, nicht-bewertende Speicherung abgeschlossener Sitzungen mit Reflexionsnotizen.
  - Direkter SVG-Artwork-Download für jedes gewobene Meeresmuster als Keepsake/Mandala.
- 🎙️ **shii·haa Mikrofon-Atemerkennung:**
  - Optionale Biofeedback-Steuerung via Web Audio API. Erkennt Einatmung, Ausatmung und Atempausen in Echtzeit anhand von Turbulenzenergie und Spektralschwerpunkt (Centroid-Frequenzweiche 150–2500 Hz).
- ✒️ **Geschichtenatelier (Story Creator):**
  - Visueller Knoten-Graph-Editor (`@xyflow/react`) für verzweigte Erzählungen, Entscheidungswege und spielerische Übungseinheiten.
- 📦 **Modulare, erweiterbare Engine:**
  - Zero-Dependency-Kern (`src/breathing/core`) mit Registry-System für eigene Charakter-Rigs (`CharacterRigRegistry`), Soundprofile (`SoundProfileRegistry`) und fluent `BreathingPatternBuilder`.
- 🎮 **Autarker Standalone Single-File Player:**
  - `standalone/index.html` bzw. `turtle_breathing_player.html` läuft komplett ohne Node oder Build-Server direkt in jedem Browser (auch über `file://`).

---

## 🗂️ Architektur & Projektstruktur

```
atmende-schildkroete/
├── .github/workflows/ci.yml       # Automatisierte GitHub Actions Test- und Build-Pipeline
├── public/                        # Statische Web-Assets (MP3-Audiosamples)
├── schema/                        # JSON Schema für Atemmuster (Draft 2020-12)
├── scripts/
│   ├── build_breathing_audio.py   # Python DSP-Synthesizer für beruhigende Meereswellen
│   └── generate-schema.ts         # Generiert JSON-Schema aus Zod-Typen
├── sounds/                        # Studio-Master-Audiodateien (.ogg) & Dokumentation
├── standalone/
│   ├── index.html                 # Standalone Web-Player ohne Build-Schritt
│   └── turtle_breathing_engine.js # Kompiliertes UMD-Bundle der Breathing Engine
├── svg/                           # Master Vektor-Grafiken und Rigs
│   ├── breathing_turtle.svg       # Vollständige Szene mit Hintergrund & HUD
│   ├── turtle_rig_standalone.svg  # Isolierter Charakter-Rig mit transparentem Grund
│   ├── turtle_dirga_pranayama.svg # 3-Stufen Yogische Atmung
│   └── turtle_visceral_cutaway.svg# Anatomischer Einblick (Zwerchfell & Lunge)
├── docs/                          # Architektur- und Rigging-Referenzen
└── src/
    ├── main.tsx                   # React-Hauptanwendung (Inselkarte, Geschichten, Reise)
    ├── islands.ts                 # Inselwelt-Modell & 6 Ozean-Inseln
    ├── graph.ts                   # Verzweigter Geschichten-Graph & Validierung
    ├── components/                # React-UI-Komponenten
    └── breathing/                 # Modulare Respirations-Engine (Framework-unabhängig)
        ├── core/                  # Clock, Timeline, Easing, Session, Schema & PatternBuilder
        ├── registry/              # Extensible CharacterRigRegistry & SoundProfileRegistry
        ├── turtle/                # Tika-Schildkröten-Rig & stetige Pose-Interpolation
        ├── human/                 # Anatomischer menschlicher Atembegleiter
        ├── audio/                 # AudioEngine & prozedurale Web-Audio-Synthesizer
        ├── mic/                   # shii·haa Mikrofon-Atemerkennung (FFT & Centroid)
        ├── patterns/              # JSON-Atemmuster (Ozean, Box, 4-7-8, Dirga, Kohärenz, Stern)
        ├── seaPattern.ts          # Parametrische Geometrie für Meeres-Mandalas
        ├── breathJournal.ts       # Lokales Tagebuch & SVG-Artwork-Renderer
        └── voyageData.ts          # Authentische deutsche Dialoge & Meeres-Biome
```

---

## 🚀 Schnellstart

### Voraussetzungen
- Node.js `20.x` oder `22.x`
- npm `10.x`+

```bash
# Repository klonen
git clone https://github.com/felixinberlin/atmende-schildkroete.git
cd atmende-schildkroete

# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten (Vite)
npm run dev
```

Die Anwendung öffnet sich unter `http://localhost:5173`.

### Tests ausführen

```bash
# Alle 90 Unit-Tests mit Vitest durchführen
npm test

# Typecheck durchführen (Strict TypeScript)
npm run typecheck
```

### Produktion & Standalone Engine kompilieren

```bash
# Gesamte Web-App nach dist/ bauen
npm run build

# Standalone UMD & ESM Engine für Drittanwendungen bauen:
npm run build:engine
```

Das generiert:
- `turtle_breathing_engine.js` (UMD-Bundle für `<script>`-Tags und Standalone-Player)
- `dist/turtle_breathing_engine.mjs` (Modernes ESM-Modul für Bundler / npm)

---

## 🧩 Erweiterbarkeit & Eigene Anpassungen

### 1. Eigenes Atemmuster mit dem `BreathingPatternBuilder` definieren

Mit der Fluent-API können beliebige Atemmuster typensicher erstellt und validiert werden:

```typescript
import { BreathingPatternBuilder, registerCustomPattern } from 'atmende-schildkroete';

const myPattern = new BreathingPatternBuilder('deep-calm', 'Tiefe Ozean-Entspannung')
  .setShortName('4-2-6-2')
  .setDescription('Längeres Ausatmen zur Aktivierung des Parasympathikus')
  .setExhaleStyle('gentle')
  .setGuideArms('hands-on-body')
  .inhale(4000, { label: 'Tief durch die Nase einatmen' })
  .hold(2000, { label: 'Sanfte Atempause' })
  .exhale(6000, { label: 'Langsamer Atemstrom durch den Mund' })
  .pause(2000, { label: 'Ruhe im Ozean' })
  .build();

// Zur Laufzeit in der Engine registrieren:
registerCustomPattern(myPattern);
```

### 2. Eigenen Charakter-Rig registrieren

Über die `characterRigRegistry` können neben Tika und dem menschlichen Guide neue Lebewesen (z. B. ein Wal, Delfin oder Seepferdchen) registriert werden:

```typescript
import { characterRigRegistry, type BreathRenderer, type BreathSample } from 'atmende-schildkroete';

class WhaleRenderer implements BreathRenderer {
  constructor(private container: HTMLElement) {}
  render(sample: BreathSample, elapsedMs: number) {
    // Zeichne oder transformiere den Wal anhand von sample.volume (0..1)
  }
}

characterRigRegistry.register({
  id: 'whale',
  name: 'Balu der Wal',
  description: 'Sanfter Blauwal für ruhige Atemreisen',
  createRenderer: (container) => new WhaleRenderer(container as HTMLElement)
});
```

### 3. Eigenes Klangprofil registrieren

Über die `soundProfileRegistry` können neue Ambient-Spuren oder Web-Audio-Synthesen eingebunden werden:

```typescript
import { soundProfileRegistry } from 'atmende-schildkroete';

soundProfileRegistry.register('forest-stream', {
  kind: 'samples',
  label: '🌲 Waldquell & Vogelgesang',
  cues: {
    inhale: [{ file: 'stream_in.mp3', baseDurSec: 4, stretch: true }],
    exhale: [{ file: 'stream_out.mp3', baseDurSec: 4, stretch: true }]
  }
});
```

---

## 🧘 Unterstützte Atemtechniken

| ID | Name | Rhythmus (Ein · Halt · Aus · Halt) | Charakter | Meeresmuster |
|---|---|---|---|---|
| `ocean` | **Atmen wie die Wellen** | 4s · 0s · 4s · 0s | Sanfter Einstieg | Gezeiten-Rosette |
| `box` | **Kompass-Atmung (Box Breathing)** | 4s · 4s · 4s · 4s | Vier gleich lange Phasen | Kompass-Kristall |
| `calm478` | **4-7-8-Rhythmus** | 4s · 7s · 8s · 0s | Langsam, mit langer Atempause | Nautilus-Spirale |
| `dirga` | **3-Stufen-Wellenatmung (Dirga)** | 6s (Bauch/Brust/Schlüsselbein) · 2s · 6s · 0s | Drei Stufen: Bauch, Rippen, Brust | Kelp-Blüte |
| `coherence` | **Gleichmäßige Atmung (5.5 / 5.5)** | 5.5s · 0s · 5.5s · 0s | Gleichmäßig, ohne Atempausen | Gleichklang-Acht |
| `star` | **Seestern-Atem (Star Breath)** | 3s · 3s · 3s · 3s | Spielerische Taktung für Kinder & Jugendliche | Seestern-Kranz |
| `custom` | **Individuelle Taktung** | Frei konfigurierbar | Eigene Zeiten wählen | Dynamisch |

---

## 🔒 Privatsphäre & Datensicherheit

Alle Reisetagebuch-Einträge, erstellten Geschichten und Mikrofon-Signale verbleiben **vollständig lokal im Webbrowser** des Nutzers (`localStorage` bzw. flüchtiger AudioContext im Arbeitsspeicher). Es werden keinerlei Audioaufnahmen, Telemetriedaten oder persönliche Nutzerprofile an externe Server übertragen.

---

## ⚖️ Hinweis

*Tika* ist ein freies Werkzeug für Achtsamkeit und Entspannung.

- **Nicht für medizinische Zwecke gedacht:** Tika ist nicht dafür bestimmt, Krankheiten zu erkennen, zu überwachen, zu lindern oder zu behandeln. Das ist die Zweckbestimmung des Projekts, **keine rechtliche Prüfung** nach der EU-Medizinprodukte-Verordnung.
- **Wirkung nicht untersucht:** Zu Tika selbst gibt es keine Studien.
- **Kein Ersatz für Hilfe:** Wird dir schwindelig oder unwohl, hör auf und atme normal weiter. Bei Atemnot, Brustschmerzen oder in einem Notfall wähle **112**. Mit Vorerkrankungen oder in der Schwangerschaft frag vorher ärztlich nach, vor allem bei Übungen mit Atempausen.

---

## 📚 Hintergrundliteratur

Diese Arbeiten behandeln Atmung und Biofeedback allgemein. **Sie haben Tika nicht untersucht und belegen keine Wirkung von Tika.** Die Angaben werden noch geprüft.

- Lehrer et al. (2020), [PMID 32389728](https://pubmed.ncbi.nlm.nih.gov/32389728/)
- Vaschillo, Vaschillo & Lehrer (2006), [PMID 16843467](https://pubmed.ncbi.nlm.nih.gov/16843467/)
- Garfinkel et al. (2015), [PMID 25547432](https://pubmed.ncbi.nlm.nih.gov/25547432/)
- Klein (1993), [PMID 8489323](https://pubmed.ncbi.nlm.nih.gov/8489323/)
- Zaccaro et al. (2018), [PMC6137615](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6137615/)

---

## 📜 Lizenz

Veröffentlicht unter der [MIT-Lizenz](LICENSE).  
Entwickelt von **Félix Martínez** (2026).

Die Atemerkennung per Mikrofon beruht auf [`@shiihaa/breath-detection`](https://github.com/shiihaa-app/breath-detection) von **Felix Zeller / shii · haa** (MIT). Der vollständige Lizenztext steht in [`public/THIRD_PARTY_NOTICES.txt`](public/THIRD_PARTY_NOTICES.txt).
