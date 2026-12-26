# Syndromspezifische Wirkstoff-Linien (Stand 25.12.2026)

Neues optionales Feld `lines` in `data/erreger.json`: `lines.<FRI|SA|SI> = {src, f?, a?, o?, olabel?, note?}`.
Ist im gewählten Syndrom-Tab ein Eintrag vorhanden, ersetzen `f`/`a`/`o` die allgemeinen Linien (fehlende Schlüssel fallen auf den allgemeinen Eintrag zurück); `src`/`note` erscheinen als Hinweisbox. PJI-Tab und Erreger ohne `lines` bleiben unverändert.

## Befüllt: nur septische Arthritis (SA), Lehrbuch Tab. 16.8 (nach PIF SA v2)
| Erreger | SA 1. Linie i.v. | Oral | Dauer |
|---|---|---|---|
| S. aureus (MSSA) | Flucloxacillin 4×2 g ± Fosfomycin 3×5 g | Cotrimoxazol 3×960 mg oder Levofloxacin + Rifampicin* | 4 Wo. |
| S. aureus (MRSA) | Daptomycin 1×8 mg/kg (off-label) oder Vancomycin 2×15 mg/kg | analog oral, biofilmwirksam bei Fremdmaterial | 4 Wo. |
| S. pyogenes / agalactiae / dysgalactiae | Penicillin G 4×5 Mio. IE oder Ceftriaxon 1×2 g | Amoxicillin 3×1 g oder Levofloxacin | 1–2 Wo.; 3–4 Wo. bei Komorbidität/langsamem Ansprechen |
| E. faecalis | Ampicillin/Amoxicillin 4×2 g + Gentamicin; bei HLAR Ceftriaxon 2×2 g statt Gentamicin | Amoxicillin 3×1 g | 4 Wo. |
| E. coli, K. pneumoniae (sensibel), P. mirabilis | Ceftriaxon 1×2 g oder Piperacillin/Tazobactam | Ciprofloxacin 2×750 mg | 4 Wo. |
| P. aeruginosa | Piperacillin/Tazobactam 4×4,5 g, Meropenem 3×2 g oder Ceftazidim/Cefepim 3×2 g (2 Wo.); + Tobramycin nur bei Multiresistenz | Ciprofloxacin 2×750 mg | 4 Wo. |

\* Rifampicin im nativen Gelenk nur an großen, lasttragenden Gelenken und nur, wenn in 12 Monaten keine Prothese geplant ist.

## Bewusst nicht geändert
- **FRI:** Lehrbuch 18.8 – „Abweichungen betreffen ausschließlich die Therapiedauer"; die Wirkstoffe folgen dem PJI-Schema. Die Staphylokokken-Abweichung (Flucloxacillin als PIF-Primärwahl) steht bereits im Hinweis.
- **SI:** Lehrbuch 21.4 enthält keine erregerspezifische Wirkstofftabelle, nur Dauer und die längere i.v.-Phase (3–4 Wo.) bei GBS, S. dysgalactiae und Enterokokken – beides steht bereits im Syndrom-Hinweis.
- **S. epidermidis/CoNS:** Tab. 16.8 nennt MSSE/MRSE, aber ohne Antibiogramm ist die Zuordnung zu Linie 1 oder 2 nicht sicher → keine Zeile.
- **Acinetobacter:** Tab. 16.8 fasst mit Pseudomonas zusammen, Multiresistenz ist häufig → keine pauschale Zeile.
- **N. gonorrhoeae, Candida, kulturnegativ:** bestehende Einträge decken Tab. 16.8 bereits ab.
- Enterobacter/Serratia (AmpC) und ESBL-Bildner: Ceftriaxon-Linie nicht übertragbar.

## Zur Freigabe
Bitte prüfen: (1) Doseneinträge ohne Zahl (Levofloxacin p.o. bei Streptokokken/MSSA, „analog oral" bei MRSA) – im Buch nur so angegeben; (2) ob die Ceftriaxon-Linie für Enterobacterales auch bei K. oxytoca etc. gelten soll (derzeit nicht).

## Nachtrag 2026-12-25: K. oxytoca (SA)

Buch Tab. 16.8 nennt K. oxytoca nicht. K. oxytoca zählt nicht zu den Erregern mit klinisch relevanter induzierbarer AmpC (E. cloacae, K. aerogenes, C. freundii), Ceftriaxon ist bei Sensibilität vertretbar. Daher SA-Linie als **Extrapolation** von K. pneumoniae ergänzt (nur Ceftriaxon + Ciprofloxacin oral; Pip/Tazo bewusst weggelassen wegen K1-Hyperproduktion/ESBL). Quelle der Zuordnung zur AmpC-Risikogruppe: Sekundärquellen (IDSA-Guidance-basierte Übersichten), nicht das Buch.

## Nachtrag 2026-12-25 (Runde 2): ESBL und reine HWI-Mittel

Prüfung, ob CoNS, Acinetobacter, Enterobacter/Serratia und ESBL eigene Syndrom-Zeilen brauchen:
- **ESBL (E. coli / Klebsiella):** ja. Die allgemeine Oral-Spalte enthielt Fosfomycin, Nitrofurantoin und Pivmecillinam (nur Zystitis) und wurde auch im Knochen-/Gelenk-Tab gezeigt. Neu: `lines` FRI/SA/SI mit Carbapenem (IDSA 2024: außerhalb des Harntrakts) und oralem Step-down nur mit TMP/SMX, Ciprofloxacin oder Levofloxacin bei nachgewiesener Sensibilität. **Extrapolation** der IDSA-Aussage auf Knochen/Gelenk, nicht aus dem Lehrbuch; Dosen von Ciprofloxacin analog PJI/E. coli, Levofloxacin und TMP/SMX Standarddosis (nicht an einer Quelle für Knochen belegt).
- **`olabel`** bei ESBL und 3MRGN: weist darauf hin, dass Fosfomycin/Nitrofurantoin/Pivmecillinam nur bei HWI gelten (gilt auch im PJI-Tab).
- **CoNS, Acinetobacter, Enterobacter, Serratia:** keine neuen Zeilen. Ihre allgemeinen Linien enthalten bereits keine Ceftriaxon-/HWI-Zuordnung, die im Knochen-Tab falsch wäre; das Lehrbuch gibt dafür keine abweichenden Wirkstoffe an. Serratia hat in der allgemeinen Zeile Ceftriaxon „wenn sensibel" – AmpC-Risiko dort nur gering bis mäßig; bei invasiver Knocheninfektion bleibt das eine offene Frage für die Freigabe.

## UX-Prüfung Dezember 2026 (v2026.12.25.26)
- **Kontrast (WCAG 2.1 AA, Textfarben auf Karte/Hintergrund):** hell 4,8-6,9:1, dunkel 4,7-11,3:1 – alle Textfarben ≥ 4,5:1. Dunkelmodus am knappsten: Blau (--alt) 4,66:1 und Rot (--bad-tx) 4,99:1 auf Karte. Keine Änderung nötig.
- **Farbenblindheit:** Rot/Grün/Orange tragen immer ein Wort (ja/selten/nein, Meldepflicht-Ausrufezeichen, Evidenz-Text) – keine reine Farbcodierung. Gruppenpunkte (Gram+/Gram−) sind zusätzlich durch Gruppenköpfe benannt.
- **Navigation:** Tabs Filter und Klassen zu „Verzeichnis“ zusammengelegt, Umschalter Erreger / Wirkstoffklassen. Alte Routen (#/filter, #/klassen) bleiben gültig.
- **Datenstand:** Fußzeile auf jeder Seite (Datenstand, Version, Hinweis); Info-Tab auf 12/2026.

## Funktionen und Barrierefreiheit (v2026.12.25.32)
- **Verzeichnis:** ein Umschalter Erreger | Antibiotika | Antimykotika (Kopfzeilen-Umschalter entfällt).
- **Erreger-Vergleich:** „+ Vergleich“ auf der Erregerkarte (bis 3), Vergleichsansicht mit 1. Wahl, Oral, Rifampicin, DAIR, Dauer, Evidenz, Meldepflicht.
- **Syndrom-Einstieg:** Der Empirie-Assistent existierte bereits; neu sind Schnellzugriffe auf der Startseite (PJI, FRI, septische Arthritis, Spondylodiszitis, diabetischer Fuß) und Querverweise zu Strategie, Dosierung und Oral-Switch.
- **Rifampicin-Interaktionen:** Tool existierte bereits; ergänzt um Thrombozytenaggregationshemmer, AUC-Werte (MacDougall 2022, PubMed) und Triazol-Hinweis (Lewis 2024, PubMed). Scite war nicht nutzbar (kostenpflichtig).
- **Accessibility-Scan (Playwright):** Touch-Ziele der neuen Elemente ≥ 44 px, Gruppenköpfe mit aria-expanded, Fokus-Rahmen für neue Schaltflächen, Navigationsleiste bricht bei 200 % Zoom um. Offen: Klassen-Seitenleiste (34 px hoch) und Detail-Kopf bei sehr schmalen Viewports.

## Design-Kritik und Politur (v2026.12.25.37)
Ergebnis der Design-Kritik (Handy, 390 px):
- **Startseite:** Die fünf Syndrom-Schnellzugriffe belegten als Listenzeilen fast eine Bildschirmhöhe und schoben „Häufige PJI-Erreger“ nach unten → jetzt umbrechende Pillen (44 px hoch), Leerraum über der Überschrift reduziert.
- **Klassenseite:** Wörter wurden mitten im Wort getrennt („Cephalospo-rine“) und die Einträge waren 34 px hoch → Spalte 104 → 124 px, keine automatische Silbentrennung, Mindesthöhe 44 px.
- **Gut:** klare Hierarchie in der Erregerkarte („Auf einen Blick“), konsistente Farbsemantik (Evidenz, Meldepflicht), gute Kontraste (siehe Prüfung oben).
- **Offen:** horizontaler Überlauf der Erregerkarte bei sehr schmalen Viewports (≈ 200 % Zoom); Schriftgrößen der Mono-Kürzel (9,5-10 px) sind klein.

## Design-Vorschläge 1-3 umgesetzt (v2026.12.25.46)
1. **Kernblock fixiert:** Beim Scrollen unter „Auf einen Blick“ erscheint eine Leiste mit 1. Wahl, Oral und Rifampicin (eine Zeile, abgeschnitten bei langen Namen); verschwindet beim Zurückscrollen.
2. **Vergleich als Bottom-Sheet:** „Vergleichen“ öffnet über der Erregerkarte ein Sheet (Schließen-Schaltfläche, Esc, Zurück-Taste, Klick auf den Hintergrund); die Seite `#/vergleich` bleibt für Direktlinks erhalten.
3. **Listendichte:** Einstellung „Komfortabel/Kompakt“; kompakt macht einzeilige Listenzeilen 34 statt 46 px hoch (bewusst unter 44 px, in den Einstellungen so beschrieben).

## Ästhetik-Politur (v2026.12.25.47)
Befunde aus Hell- und Dunkelmodus-Screenshots (390 px):
- Kopfbereich: „AbRIO“-Titel und Suchzeile belegten auf Detailseiten ein Viertel des Bildschirms → Titel auf Detailseiten eingeklappt (Suchzeile bleibt).
- Kopfleiste war so durchsichtig, dass Text darunter durchschien → Deckkraft hell 94 %, dunkel 95 %.
- Dunkelmodus: aktiver Tab (PJI/FRI/SA/SI) kaum erkennbar → helleres Feld mit feinem Rand.
- Dosisangaben in Monospace → Proportionalschrift mit gleich breiten Ziffern (13 px).
- „+ Vergleich“ 44 → 36 px sichtbare Höhe (Trefferfläche weiter 44 px), bündig zum Stern.

## Animationen (v2026.12.25.49)
- Seitenwechsel: Inhalt blendet mit leichtem Aufstieg ein (nur bei Navigation, nicht bei jedem Neuaufbau – keine Flackereffekte in Einstellungen/Tools).
- Listen und Syndrom-Pillen: gestaffeltes Einblenden der ersten Einträge.
- Vergleich-Sheet: gleitet von unten herein und hinaus, Hintergrund blendet ein/aus.
- Kernblock-Leiste: gleitet von oben ein; Vergleichsleiste gleitet von unten ein.
- Stern: kurzer Pop beim Setzen/Entfernen; Gruppenpfeil dreht weich; „Quelle & Evidenz“ klappt mit Einblenden auf.
- Druckeffekt auf Pillen, Schaltflächen und Listenzeilen.
- Alle Animationen entfallen bei aktivierter Einstellung „Bewegung reduzieren“ des Geräts.

## Animationen aus dem Wunsch-Video (v2026.12.25.51)
- **Toggle squash:** Schalter in den Einstellungen („Kompakte Listen“, „Animationen aus“); der Knopf dehnt sich beim Drücken und federt gequetscht in Position (`role=switch`, `aria-checked`).
- **Hold to confirm:** „Favoriten löschen“, „Verlauf löschen“, „Alle Einstellungen zurücksetzen“ erst nach ca. 1,1 s Halten (roter Füllbalken, Abbruch beim Loslassen, kurzer Tipp wackelt nur, leichte Vibration beim Auslösen; Leertaste/Eingabe bei Tastatur).
- Neue Einstellung „Animationen aus“ schaltet alle Bewegungen ab; zusätzlich greift „Bewegung reduzieren“ des Geräts.

## Animationen 4, 6, 8, 9 aus dem Video (v2026.12.25.53)
- **Tab pill glide (4):** Das Auswahlfeld der Tabs (PJI/FRI/SA/SI, Verzeichnis-Umschalter, Einstellungs-Segmente) gleitet federnd zur neuen Position, auch über das Neuzeichnen der Seite hinweg.
- **Button to progress (6):** „Auf Update prüfen“ (Einstellungen → Daten) wird zum Fortschrittsbalken, danach „Aktuell“ oder „Version … verfügbar – tippen zum Aktualisieren“; offline: Hinweis.
- **Search expand (8):** Suche erhält Fokusrahmen, Titel klappt weg, die Zeile verkürzt sich und „Abbrechen“ gleitet ein.
- **Velocity tilt (9):** Listenzeilen kippen bis ±1,7° je nach Scrollgeschwindigkeit und richten sich wieder auf.
- **Nicht umgesetzt:** 3 (Magnetic button) und 7 (Origin-aware menu) nicht gewünscht; 5 (Skeleton handoff) bewusst weggelassen – Daten liegen lokal vor, ein Skelett würde nur künstlich verzögern.
- **Fehler gefunden und behoben:** Die automatische Update-Erkennung verglich Versionsnummern als Text („…25.9“ größer als „…25.10“) und hätte solche Updates übersehen → numerischer Vergleich.

## Flackern beseitigt (v2026.12.25.54)
Messung (Frame für Frame): Der Seitenwechsel startete mit 0 % Deckkraft, also zwei leeren Bildern pro Wechsel, danach Einblenden – das wirkte wie Flackern. Außerdem wurden Container und Listenzeilen doppelt und gestaffelt animiert.
- Seitenwechsel startet jetzt bei 45 % Deckkraft (kein leeres Bild), 0,18 s, ohne Staffelung der Unterelemente.
- Gestaffeltes Einblenden der Listenzeilen und Syndrom-Pillen entfernt.
- Velocity tilt abgeschwächt (max. 1,0° statt 1,7°) und nur noch auf Listenzeilen.
- Kopfbereich klappt weich statt sprunghaft ein.
- Demo als Video statt GIF (GIFs flackern durch Farbpalette und Rasterung).

## Sofortige Reaktion (v2026.12.25.55)
Rückmeldung: Klicks wirkten verzögert. Der Seitenwechsel-Übergang (0,18 s) und das federnde Gleiten der Tab-Auswahl (0,3 s) ließen Inhalte später erscheinen, als sie tatsächlich da waren.
- Seitenwechsel ohne Übergang: Inhalt ist im ersten Bild nach dem Tippen da (Deckkraft 100 % ab Frame 1).
- Tab-Auswahl gleitet nur noch 0,14 s ohne Überschwingen; Tabs und Pillen ohne Übergangsverzögerung, kurzes Abdunkeln beim Drücken.
- `touch-action: manipulation` vermeidet die Doppeltipp-Wartezeit auf dem iPhone.
- Beibehalten (blockieren nichts): Schalter-Squash, Halten-zum-Bestätigen, Sheet, Kernblock-Leiste, Such-Erweiterung.

## Soft-Design (v2026.12.25.56)
Anregung: Instagram-Beitrag mit weich-plastischer („neumorpher“) Oberfläche. Übernommen wurde nur der Stilgedanke (Schatten statt Linien, vertiefte Eingabefelder, erhabene Kacheln und Pillen), mit der eigenen Palette der App (Teal statt Orange) und eigenem Layout; nichts vom Original nachgebaut.
- Schalter „Soft-Design“ unter Einstellungen → Ansicht (Standard: aus).
- Kontrast: Texte und Akzentfarben unverändert (≥ 4,5:1); Ränder und Flächen unterscheiden sich weniger stark → bekannte Schwäche des Stils, deshalb optional.
- Erhaben: Kacheln, Gruppenlisten, Kernblock, Pillen, Symbolknöpfe, schwebende Tab-Leiste. Vertieft: Suchfeld, Segment-Umschalter, Schalter-Spur.

## Ruckeln beseitigt (v2026.12.25.57)
Messung (Bildabstand beim Scrollen, CPU 6-fach gedrosselt): Verzeichnis Ø 65,5 ms, 95 %-Wert 133 ms; Erregerkarte Ø 21,3 ms.
Ursachen: Kippbewegung per Variable am Dokument (jede Zeile neu berechnet, ca. 14 ms), Weichzeichner hinter Kopf-/Tab-Leiste, alle 237 Zeilen immer gezeichnet, Kopf-Umschaltung bei jedem Scroll-Ereignis.
- Zeilen außerhalb des Bildschirms werden nicht gezeichnet (`content-visibility`).
- Kippbewegung nur noch auf wenigen Karten (Situationskacheln, Pillen, Kernblock), per direktem Stil, nicht auf Listen.
- Weichzeichner hinter Kopf und Tab-Leiste entfernt (Flächen sind ohnehin zu 94-96 % deckend).
- Kopf-Umschaltung nur beim Überschreiten der Schwelle, einmal pro Bild.
Ergebnis: Verzeichnis Ø 19,3 ms (vorher 65,5), Erregerkarte Ø 16,7 ms (60 Bilder/s), auch mit Soft-Design.
