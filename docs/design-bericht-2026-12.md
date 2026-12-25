# Design-Kritik und Accessibility-Audit AbRIO (Stand v2026.12.25.39)

Format der Skills `design:design-critique` und `design:accessibility-review`. Geprüft an Handy-Screenshots (390 px, Playwright) und automatischen Scans; WCAG 2.1 AA.
Mobbin-Referenzen (medizinische Nachschlage-Apps) waren nicht abrufbar: Mobbin-MCP verlangt einen kostenpflichtigen Plan.

## Design-Kritik
### Gesamteindruck
Klare, ruhige Oberfläche mit eindeutiger Hierarchie; die Erregerkarte („Auf einen Blick“) liefert die Kernaussage im ersten Bildschirm. Größte Chance: weniger Wiederholung zwischen Suchzeile und Startseiten-Überschrift und mehr Dichte auf Listen.

### Usability
| Befund | Schwere | Empfehlung | Status |
|---|---|---|---|
| Filterliste 15.400 px lang | 🔴 | gruppiert, eingeklappt | erledigt (#35) |
| Zwei Umschalter in der Klassenansicht | 🟡 | ein dreiteiliger Umschalter | erledigt (#38) |
| Syndrom-Schnellzugriffe als Listenzeilen | 🟡 | Pillen | erledigt (#43) |
| Klassen-Seitenleiste: Silbentrennung mitten im Wort | 🟡 | breiter, ohne Trennung | erledigt (#43) |
| Überschrift „Keim suchen.“ doppelt zur Suchzeile | 🟢 | Überschrift entfernt | erledigt (v42) |

### Visuelle Hierarchie
- **Zuerst im Blick:** Überschrift „Keim suchen.“ – richtig, weil Suche die Hauptaufgabe ist.
- **Lesefluss:** Suche → Situation → Syndrom → Häufige Erreger; auf der Erregerkarte: Name → Chips → Syndrom-Tabs → Kernblock.
- **Betonung:** Farbe nur für Bedeutung (Evidenz, Meldepflicht, Rifampicin ja/nein).

### Konsistenz
| Element | Befund | Empfehlung |
|---|---|---|
| Mono-Kürzel (SPEKTRUM, DOSIS …) | 9,5-10 px | auf 11 px angehoben (#v39) |
| Schaltflächen | unterschiedliche Höhen | neue Elemente einheitlich ≥ 44 px |
| Chips/Pillen | zwei Stile (Listenzeile, Pille) | Pillen für Aktionen, Listen für Ziele beibehalten |

### Was gut funktioniert
- Kontraste durchgehend ≥ 4,5:1 (hell 4,8-6,9; dunkel 4,7-11,3).
- Bedeutung nie nur über Farbe (Wort oder Symbol dabei).
- Offline-fähig, schnelle Navigation, Favoriten, Verlauf.

## Accessibility-Audit (WCAG 2.1 AA)
| Kriterium | Ergebnis |
|---|---|
| 1.4.3 Kontrast | bestanden (Tabelle in `syndrom-wirkstoffe-2026-12.md`) |
| 1.4.10 Reflow bei 320 px | bestanden (Klassenseite und Rifampicin-Tool korrigiert) |
| 2.5.5 Touch-Ziele ≥ 44 px | neue und korrigierte Elemente bestanden; Rest (Filter-Chips, kleine Tab-Beschriftungen) nicht vollständig geprüft |
| 2.4.7 Fokus sichtbar | für neue Elemente ergänzt; nicht jedes ältere Element geprüft |
| 4.1.2 Name/Rolle/Wert | Schaltflächen benannt, Gruppenköpfe mit `aria-expanded`; Segmente als `role=tab` ohne Tabpanel |
| Screenreader (VoiceOver) | **nicht getestet** |
| Tastatur-Navigation | **nicht getestet** (Handy-App) |

### Priorisierte Empfehlungen
1. VoiceOver-Test der Startseite, Erregerkarte und des Vergleichs (am iPhone, ca. 10 Minuten).
2. ~~Überschrift und Suchzeile auf der Startseite zusammenführen~~ – erledigt (v42).
3. ~~`role=tab` durch Schaltgruppe (`aria-pressed`) ersetzen~~ – erledigt (v42).
