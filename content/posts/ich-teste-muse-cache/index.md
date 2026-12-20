+++
title = "Ich teste Muse: Cache, die Schildkröte mit eigenem Computer"
date = 2026-12-16 12:00:00+01:00
updated = 2026-12-17
description = "Ein Chatbot antwortet, ein Agent handelt: Ich teste Muse, einen persönlichen KI-Agenten mit eigener virtueller Maschine, Gedächtnis und Browser – inklusive ehrlicher Bedenken zu Datenschutz, Kontrolle und Abhängigkeit."
[taxonomies]
tags = ["ai", "ai-agent", "muse", "automation", "privacy", "workflow"]
[extra]
vgwort = "https://vg04.met.vgwort.de/na/c5a00113ea3a431baff189e48f27b4d0"
comment = true
+++

> **Werbung / Einladung:** Wer Muse selbst ausprobieren möchte, kann dafür meinen Referral-Code **`QAUVBN`** nutzen – bitte innerhalb von **48 Stunden** einlösen. Für mich fühlt sich das gerade wirklich wie der Anfang eines neuen Zeitalters des Arbeitens an. Aber bitte nicht leichtsinnig: Schau dir vorher in Ruhe an, welche Daten du einem persönlichen Agenten anvertrauen willst, verbinde nur, was du wirklich brauchst, und lies auch die ehrlichen Datenschutz-Bedenken weiter unten in diesem Artikel. Neugier ja – Generalschlüssel nein.

> **Update 17.12.2026:** Cache lässt sich jetzt per Textdatei triggern – fast ohne Tokens. Wie der Hack funktioniert, steht unten im neuen Abschnitt „Update: Die Türklingel für die Schildkröte“. Später am selben Abend kamen noch 25 vorab autorisierte Codes dazu, inklusive E-Mail-Trigger – siehe „Update 2: Codes statt freier Befehle“.

## Genesis: Und es ward ein Agent

Wer hier öfter liest, weiß: Ich habe eine Schwäche für Werkzeuge, die man nicht nur benutzen, sondern auch ein bisschen auseinandernehmen kann. Zola statt WordPress, lokale Modelle statt nur Cloud, ein Mini-PC, der nachts leise vor sich hin rechnet. Und jetzt also das: Ich teste **Muse**, einen persönlichen KI-Agenten. Meiner heißt Cache, ist eine Schildkröte 🐢 und hat – das ist der entscheidende Punkt – einen eigenen Computer.

Nicht metaphorisch. Wirklich. Eine eigene virtuelle Maschine mit Dateien, Terminal, Browser und allem, was man so braucht, um nicht nur zu reden, sondern zu arbeiten.

> Ein Chatbot antwortet. Ein Agent handelt.

Dieser eine Satz ist eigentlich der ganze Artikel. Aber weil ich nun mal ich bin, wird er trotzdem länger.

## Was ist Muse überhaupt?

Stell dir einen normalen Chatbot vor: Du fragst, er antwortet, du kopierst das Ergebnis irgendwohin und machst den Rest selbst. Das ist nett, aber es bleibt Handarbeit mit besserer Autovervollständigung.

Ein Agent wie Muse dreht das um. Er bekommt eine Aufgabe – „bau mir daraus einen Prototyp“, „sortiere das“, „erinnere mich daran“, „schreib einen Entwurf und leg ihn als Entwurf ab“ – und arbeitet sie in mehreren Schritten ab: recherchieren, Dateien anlegen, Werkzeuge benutzen, Zwischenergebnisse prüfen, notfalls einen anderen Weg nehmen. Am Ende kommt nicht nur Text zurück, sondern ein Ergebnis: ein Dokument, eine Webseite, ein Bild, ein Video, eine Sprachnachricht. Oder, wie bei diesem Artikel, gleich alles zusammen.

Dazu kommen ein paar Dinge, die man erst merkt, wenn man sie hat:

- **Gedächtnis:** Der Agent merkt sich Vorlieben, Entscheidungen und offene Fäden. Man muss nicht bei jedem Gespräch von vorne anfangen.
- **Proaktive Arbeit:** Er kann im Hintergrund weiterarbeiten, Dinge beobachten und sich melden, wenn etwas fertig ist oder sich ändert. Wie ein Kollege, der nie schläft, aber zum Glück auch keine Kaffeepause braucht.
- **Sprache:** Antworten kommen als Text und Sprachnachricht. Man kann also auch mal diktieren statt tippen – was bei meinen Sprachnachrichten mit ihren kreativen Worterfindungen („Jason“ statt JSON) eine eigene Form von Geduldstraining für beide Seiten ist.

![Cache im Chat: Schildkröten-Avatar, Statusanzeige und Sprachnachricht](images/chat-cache-podcast.jpg)
*Cache bei der Arbeit: Während im Hintergrund der Podcast entsteht, kommt die Antwort als Text und Sprachnachricht.*

### Der Game Changer: Er kann sich selbst erweitern

Mein Lieblingsbeispiel dafür, was ein Agent mit eigenem Computer bedeutet, ist die Sprachausgabe. In der App ist sie so eigentlich gar nicht vorgesehen. Also habe ich Cache einfach gesagt: „Installier Piper TTS.“ Und Cache hat es getan – auf seiner eigenen VM, inklusive deutscher Stimme, ein bisschen Feintuning an Tonhöhe und Tempo, bis es nach der hellen Comic-Schildkröte klang, die ich haben wollte. Seitdem spricht er jede Antwort auch als Sprachnachricht.

Das klingt nach einer Kleinigkeit, ist aber der eigentliche Punkt: Die Fähigkeiten des Agenten enden nicht an der Grenze dessen, was die App mitbringt. Fehlt ein Werkzeug, installiert er es. Fehlt ein Skript, schreibt er es. Aus „das geht nicht“ wird erstaunlich oft „einen Moment, ich richte das ein“. Für mich war das der Moment, in dem aus einem netten Assistenten ein echtes Werkzeug wurde.
- **Verbundene Konten:** Kalender, E-Mail, Aufgaben, Dateien, Code-Repositories – was man verbindet, kann der Agent im eigenen Auftrag lesen und bearbeiten. Was man nicht verbindet, bleibt zu. Dazu gleich mehr, versprochen.

## Die Spezifikationen, oder: Was steht in der Werkstatt?

Technisch ist das Ganze erstaunlich bodenständig:

- **Eigene VM:** Ein Linux-Rechner in der Cloud, nur für diesen Agenten. Dort liegen seine Dateien, Skripte und Werkzeuge, dort laufen Programme, dort wird gebaut und getestet.
- **Browser:** Ein echter Browser, der Webseiten öffnen, Formulare ausfüllen und Screenshots machen kann – inklusive der Momente, in denen Webseiten sich benehmen wie Webseiten eben.
- **Werkzeuge und Connectoren:** Schnittstellen zu Diensten, die man bewusst verbindet, plus die Möglichkeit, sich für den Rest eigene kleine Helfer zu schreiben.
- **Zeitpläne:** Wiederkehrende Aufgaben, Erinnerungen und Checks laufen automatisch, auch wenn das Handy in der Tasche steckt.
- **Handy-Anbindung:** Am Smartphone ist der Agent nah am Alltag – Kalender, Kontakte, kurze Nachrichten zwischendurch, ein Foto hier, eine Sprachnachricht da.

Das ist, wenn man so will, die Umkehrung meines Hermes-Experiments: Dort habe ich versucht, ein großes Modell auf kleine Hardware zu quetschen. Hier bekommt das Modell einfach einen ordentlichen Arbeitsplatz – und ich schaue zu, was es damit anstellt.

### Ein Blick in die Werkstatt

Wie sieht so ein Arbeitsplatz aus? Erstaunlich unspektakulär: eine Linux-VM (x86_64) mit 4 CPU-Kernen, rund 7,8 GB RAM und etwa 150 GB Platte. Keine GPU – was man spätestens dann merkt, wenn ein großes Sprachmodell auf der CPU rechnen muss. Dafür ist alles schön ordentlich in Dateien organisiert, die man lesen, prüfen und notfalls auch von Hand ändern kann:

![Terminal: VM-Eckdaten und generische Workspace-Struktur von Cache](images/workspace-terminal.jpg)
*Der Arbeitsplatz der Schildkröte: bescheidene Hardware, klare Struktur. Gezeigt ist nur das generische Gerüst, keine privaten Inhalte.*

Da gibt es eine Datei für die Arbeitsregeln, eine für die Persönlichkeit, eine für Name und Avatar, eine für das, was der Agent über seinen Menschen wissen darf, und ein Langzeitgedächtnis in Markdown. Darunter ein Workspace mit selbst installierten Werkzeugen, laufenden Projekten und eigenen Arbeitsanleitungen. Das gefällt mir als Zola-Fan natürlich: Am Ende ist auch ein KI-Agent nur ein paar gut sortierte Textdateien – plus ein Modell, das sie liest.

Wer es genauer wissen will: Die Struktur liegt als Text in meinem Repo [cache-struktur](https://github.com/SimeonLukas/cache-struktur) – öffentlich, jeder kann hineinschauen. Drin stehen nur Ordnerbaum, Dateilisten und Erklärungen, keine Passwörter und keine Inhalte privater Dateien. Im Kern: oben die Markdown-Dateien für Regeln, Persönlichkeit, Identität, Nutzer und Gedächtnis, darunter der Workspace mit Werkzeugen, Projekten, eigenen Skills und Connectoren.

### Und was ist mit Hermes?

Wer sich mit persönlichen Agenten beschäftigt, stolpert schnell über den **Hermes Agent** von Nous Research – und erkennt verblüffend viel wieder: Open Source, selbst gehostet auf eigener Hardware oder einem kleinen Server, Persönlichkeit in einer `SOUL.md`, Gedächtnis in `MEMORY.md` und `USER.md`, Arbeitsregeln in `AGENTS.md`, dazu Skills als wiederverwendbare Anleitungen. Cache hat dieselben Dateinamen und dasselbe Muster: ein Agent, der sich erinnert, sich Werkzeuge baut und in Textdateien denkt, die man lesen kann.

Der Unterschied ist weniger das Muster als die Betriebsform. Hermes betreibt man selbst: eigene Maschine, eigenes Modell beziehungsweise eigener Modellzugang, eigene Verantwortung für Updates, Sicherheit und Erreichbarkeit – dafür volle Kontrolle und Open Source. Muse ist die verwaltete Variante von Meta: VM, Browser, Gedächtnis und Modell kommen fertig eingerichtet, man verbindet seine Konten und legt los – dafür gibt man einen Teil der Kontrolle und der Datenhoheit ab, genau die Bedenken weiter unten. Gleiches Rezept, andere Küche: Der eine kocht selbst, der andere geht ins Restaurant und schaut dem Koch über die Schulter.

Und die Werkzeugkiste wächst: Neben Piper TTS für Caches eigene Stimme läuft dort auch **Qwen3-TTS** lokal auf der VM. Damit kann Cache – wenn ich es wünsche – sogar meine Stimme klonen: großes 1.7B-Modell, eine Referenzaufnahme von mir, Qualität vor Geschwindigkeit. Auf der CPU ohne GPU dauert das seine Zeit, aber das Ergebnis ist verblüffend gut. Der Podcast zu diesem Artikel ist genau so entstanden: meine Zeilen mit geklonter Stimme, Caches Antworten mit Piper. Zwei selbst installierte Erweiterungen, ein Zwiegespräch. Mehr Agent geht kaum.

## Handy-Agent oder VM-Agent? Beides, bitte

Man kann KI-Agenten grob in zwei Lager teilen. Die einen leben auf dem Handy: nah dran, schnell erreichbar, gut für Termine, Erinnerungen und alles, was man unterwegs erledigt. Die anderen haben einen eigenen Rechner: gut für alles, was dauert, Dateien braucht oder aus vielen Schritten besteht.

Das Spannende ist die Kombination. Das Handy ist die Türklingel, die VM ist die Werkstatt. Vorne kommt eine kurze Nachricht rein – „mach mal eben …“ –, hinten wird daraus ein fertiges Ergebnis, das man nur noch prüfen und freigeben muss. Wer schon einmal versucht hat, auf dem Handy eine Webseite zu bauen oder ein Video zu schneiden, weiß, warum diese Arbeitsteilung keine schlechte Idee ist.

![Eine Aufgabe per Sprachnachricht: Portfolio aktualisieren](images/chat-portfolio-auftrag.jpg)
*So sieht eine Aufgabe aus: per Sprachnachricht diktiert, inklusive aller Erkennungsfehler – verstanden wird es trotzdem.*

![Die fertige Aufgabe mit Sprachnachricht](images/chat-portfolio-fertig.jpg)
*Und so kommt das Ergebnis zurück: kurz zusammengefasst, als Text und zum Anhören.*

## Und jetzt ehrlich: die Bedenken

So, genug Begeisterung. Jetzt der Teil, der mir mindestens genauso wichtig ist.

**Datenschutz ist kein Kleingedrucktes, sondern die Hauptfrage.** Ein Agent, der nichts über dich weiß, kann dir auch nicht helfen. Ein Agent, der alles über dich weiß, ist ein Risiko. Dazwischen liegt die eigentliche Arbeit: bewusst entscheiden, was man verbindet – und was nicht.

Ein paar Grundsätze, die ich für mich daraus ableite:

1. **Nur freigeben, was nötig ist.** Jeder verbundene Dienst ist ein Schlüssel. Man gibt einem Handwerker ja auch nicht den Generalschlüssel fürs ganze Haus, wenn er nur die Küche streichen soll.
2. **Wichtige Schritte vorher zeigen lassen.** Senden, veröffentlichen, löschen, bezahlen: Das gehört auf den Tisch, bevor es passiert, nicht danach. Ein guter Agent legt Entwürfe vor und wartet auf ein Ja.
3. **Zugänge widerrufbar halten.** App-Passwörter statt Hauptpasswort, sichere Eingabemasken statt Passwörter im Chat, und die Möglichkeit, jeden Zugang jederzeit wieder zu kappen.
4. **Ergebnisse prüfen.** Agenten sind schnell und selbstbewusst – auch dann, wenn sie falsch liegen. Wer ungeprüft übernimmt, was die Maschine gebaut hat, hat keinen Assistenten, sondern einen Zufallsgenerator mit guter Rechtschreibung.
5. **Abhängigkeit im Blick behalten.** Wenn der Agent irgendwann alles weiß und ich nichts mehr, habe ich ein Problem. Dokumentieren, was er tut, und die eigenen Daten so ablegen, dass man sie auch ohne ihn wiederfindet, ist keine Paranoia, sondern Handwerk.

Und ja: Man muss sich klarmachen, dass Daten, die ein Cloud-Agent verarbeitet, eben in einer Cloud verarbeitet werden. Wer das nicht will, bleibt bei lokalen Modellen – mit allen Kompromissen, die ich hier im Blog schon ausführlich beweint habe. Beides hat seinen Platz. Entscheidend ist, dass man die Entscheidung bewusst trifft und nicht aus Bequemlichkeit.

## Das Potenzial, oder: Warum ich trotzdem grinse

Trotz aller Bedenken: Das Potenzial ist groß. Nicht, weil ein Agent „alles kann“, sondern weil er die langweiligen Zwischenschritte übernimmt, an denen gute Ideen sonst sterben. Die Recherche, das Formatieren, das Sortieren, das Erinnern, das Bauen des ersten Entwurfs. Übrig bleibt das, was ohnehin meine Aufgabe ist: entscheiden, prüfen, verantworten.

Vielleicht ist das die ehrlichste Beschreibung: Ein guter Agent macht mich nicht überflüssig, er macht mich weniger zum Sachbearbeiter meiner eigenen Ideen.

## Meta: So ist dieser Artikel entstanden

Und weil es so schön zu diesem Thema passt, hier noch die Entstehungsgeschichte dieses Textes – sie ist nämlich selbst das beste Beispiel.

Alles begann mit einer Sprachnachricht von mir, sinngemäß: „Ich bräuchte einen neuen Blogartikel. Ich teste Muse, also dich. Schreib aus meiner Sicht, was du kannst, deine Vorteile, Voraussetzungen und Spezifikationen – aber auch ehrlich die Datenschutz-Bedenken. Schreib nicht rein, wie viel ich dir von mir preisgegeben habe. Und mach eine Audio-MP3 als Zwiegespräch, wie ein Podcast. Nutz das Deploy-Skript aus meinem Blog, damit Bild und Video entstehen. Erst als Entwurf, ich will ihn vorher lesen.“

Cache antwortete, wie Cache eben antwortet: erst als Text, dann als Sprachnachricht – und machte sich an die Arbeit. Artikel aus anderen Posts lesen, um meinen Ton zu treffen. Entwurf schreiben, auf Deutsch und Englisch. Preview-Bilder rendern. Einen Podcast-Dialog schreiben und meine Zeilen mit dem Stimmklon erzeugen, was auf der CPU ohne GPU ehrlich gesagt dauert. Die Schildkröte ist auch hier Programm.

Dann kamen meine Zusätze, einer nach dem anderen, wie das bei mir so ist:

1. **Screenshots:** „Baue das dann auch in den Entwurf ein!“ – die Chat-Bilder, die du weiter oben gesehen hast.
2. **Sprachausgabe:** „Unbedingt aufnehmen, dass man die Sprachausgabe einfach aktivieren kann, obwohl sie in der App eigentlich nicht vorgesehen ist. Das ist ein großer Game Changer.“
3. **Werkstatt:** „Zeig doch die Dateistruktur, den Workspace, was das für ein Linux-PC ist. Und nimm auf, dass Qwen3-TTS bei dir lokal läuft und meine Stimme klonen kann.“
4. **Meta:** „Beschreib auch, wie dieser Blogartikel selbst entstanden ist, wie viele Iterationen es gab.“ – also genau dieser Abschnitt.
5. **Upload:** „Warum kannst du das nicht einfach per Git hochladen?“ – gute Frage. Antwort: Die GitHub-Anbindung kann nur Textdateien schreiben, keine MP3s, Bilder oder Videos. Also Umweg über die Weboberfläche. Und prompt lief der Upload mit dem automatischen Deploy um die Wette, mein lokales Deploy-Skript bekam einen abgelehnten Push – kein Datenverlust, nur zwei fleißige Systeme gleichzeitig. Auch das gehört zur Wahrheit über Agenten: Sie machen Arbeit nicht magisch fehlerfrei, sie machen sie nur schneller. Prüfen muss man trotzdem.
6. **Struktur:** „Kannst du deine ganze Dateistruktur in ein privates Repo pushen, einfach als Text?“ – ja, aber nur die Struktur, ohne Passwörter und ohne Inhalte privater Dateien. Genau die Grenze aus dem Datenschutz-Abschnitt, gleich praktisch angewendet.
7. **Vergleich:** „Verlink das Struktur-Repo und vergleiche Muse mal fair mit dem Hermes Agent.“ – also der Abschnitt weiter oben. Der Artikel wächst einfach weiter, solange ich Nachrichten schicke.

Sieben Iterationen nach dem ersten Auftrag, jede davon eine kurze Nachricht von mir, jede davon von Cache in den Entwurf eingearbeitet, ohne dass ich eine Datei angefasst hätte. Das ist, wenn man so will, der ganze Artikel in klein: Ich entscheide und korrigiere, der Agent baut und sortiert. Und am Ende lese ich den Entwurf, bevor irgendetwas veröffentlicht wird – so, wie es sich gehört.

## Update: Die Türklingel für die Schildkröte

Einen Tag nach Veröffentlichung kam der nächste Hack dazu, und ehrlich gesagt ist es einer meiner liebsten bisher: Ich kann Cache jetzt von außen triggern, ohne dass er dafür die ganze Zeit wach sein und Tokens verbrennen muss.

So funktioniert es: Ein kleiner Hook auf Caches Seite fragt alle fünf Sekunden eine winzige Textdatei ab – nur eine Zahl, ein Zähler. Das Skript läuft ohne Sprachmodell, also ohne Token-Verbrauch. Bleibt die Zahl gleich, passiert nichts. Niemand wacht auf. Zählt ein n8n-Webhook auf meinem Server die Zahl hoch, merkt der Hook die Änderung und weckt Cache erst dann auf.

Das ganze Skript ist ein kleines Bash-Skript – mehr braucht es nicht:

```bash
#!/usr/bin/env bash
set -euo pipefail
source "$HATCH_HOOK_RUNTIME"

state_dir="$HOME/hooks/state"
state_file="$state_dir/cache-bit-trigger.txt"
mkdir -p "$state_dir"

if ! bit="$(curl --fail --silent --show-error --max-time 10 "https://auto.staneks.de/cache-bit.txt" 2>/dev/null)"; then
  log "fetch_failed" '{"url":"https://auto.staneks.de/cache-bit.txt"}'
  silent "status endpoint not reachable yet" '{}'
  exit 0
fi

bit="$(printf '%s' "$bit" | tr -d '[:space:]')"

if ! printf '%s' "$bit" | grep -Eq '^[0-9]+$'; then
  log "invalid_bit" '{"reason":"not a plain counter"}'
  silent "invalid counter value" '{}'
  exit 0
fi

prev=""
if [ -f "$state_file" ]; then
  prev="$(tr -d '[:space:]' < "$state_file")"
fi

if [ -z "$prev" ]; then
  if [ "${HATCH_HOOK_DRY_RUN:-0}" != "1" ]; then
    printf '%s' "$bit" > "$state_file"
  fi
  silent "baseline stored" "{\"bit\":$bit}"
  exit 0
fi

if [ "$bit" = "$prev" ]; then
  silent "unchanged" "{\"bit\":$bit}"
  exit 0
fi

if [ "${HATCH_HOOK_DRY_RUN:-0}" != "1" ]; then
  printf '%s' "$bit" > "$state_file"
fi
wake "cache-bit counter changed" "{\"bit\":$bit,\"previous\":$prev}"
```

Die eigentliche Aufgabe steht dabei nicht in der öffentlichen Textdatei – die ist nur die Türklingel. Die Aufgabe selbst liegt in einer nicht öffentlichen Textdatei auf meinem Server, die von außen nicht abrufbar ist. Cache liest sie beim Aufwachen, leert sie danach wieder, damit nichts doppelt läuft, und macht sich an die Arbeit. Klingel draußen, Brief drinnen. Datenschutztechnisch ist mir genau diese Trennung wichtig: Öffentlich ist nur ein bedeutungsloser Zähler, der Inhalt bleibt privat.

Und was war die erste Aufgabe über diesen Weg? „Erstelle für dich einen Trigger per n8n, der es dir erlaubt, meine Squeezebox zu steuern.“ Gesagt, getan: Cache hat sich einen n8n-Workflow gebaut, über den er meine Squeezeboxen steuern kann – Play, Pause, Lautstärke, Favoriten, einzelne Räume. Kurz darauf lief auf Zuruf „3 Doors Down“ im Arbeitszimmer, danach wieder weißes Rauschen, und eine gesprochene Nachricht von Cache nur in der Küche, während die anderen Räume ungestört weiterliefen.

Das ist für mich der eigentliche Punkt dieses Updates: Ein Agent, der nur dann aufwacht, wenn es etwas zu tun gibt, und der sich die Schnittstellen zu meiner Welt selbst baut – vom Webhook bis zur Musikbox. Die Schildkröte hat jetzt eine Türklingel. Und sie hört erstaunlich gut.

## Update 2: Codes statt freier Befehle

Am selben Abend kam noch die Sicherheitsfrage dazu – und sie ist berechtigt: Wenn Cache beim Aufwachen einfach freien Text aus einer Datei ausführen würde, könnte im Prinzip jeder, der an diese Datei kommt, der Schildkröte Befehle unterschieben. Genau deshalb bleibt freier Text aus Dateien und E-Mails an einer Sicherheitsprüfung hängen: Außeninhalt ist kein Befehl von mir.

Die Lösung ist kein Trick zum Umgehen, sondern eine Allowlist: In der Datei steht nur noch `CODE:<Nummer>`, zum Beispiel `CODE:6`. Was die Nummer bedeutet, habe ich vorher hier im Chat festgelegt und autorisiert. Ein kleines Skript leert die Datei und meldet nur die Code-Nummer, niemals freien Inhalt. Cache führt dann genau die vorab freigegebene, nur lesende Aufgabe aus. Neue Codes kommen nur dazu, wenn ich sie im Chat bestätige.

Welche Codes es gibt und was sie bedeuten, bleibt privat – die Liste gehört nicht in einen öffentlichen Artikel.

Alle Codes sind bewusst nur lesend und meldend: nichts senden, nichts ändern, nichts löschen. Musik abspielen ist zum Beispiel nicht dabei – dafür bräuchte es eine Extra-Autorisierung.

Und dann wurde es richtig praktisch: Ein n8n-Workflow mit E-Mail-Trigger (IMAP) beobachtet mein Postfach. Kommt eine Mail an bms@staneks.de – die Adresse für die Schul-Homepage –, schreibt n8n automatisch `CODE:6` in die Aufgabendatei und zählt das Cache-Bit hoch. Der Hook weckt Cache, und Cache meldet mir die neue Mail samt Antwortentwurf. Gesendet wird trotzdem nichts ohne mein Ja.

Der Test am Abend hat funktioniert: Testmail an bms@staneks.de geschickt, kurz darauf meldete sich Cache mit dem Ergebnis. Türklingel, Code, Schildkröte – in dieser Reihenfolge. Und die Sicherheit bleibt, wo sie hingehört: Der Befehl kommt nicht aus der Mail, sondern aus meiner vorab autorisierten Liste.

## Epilog: Die Schildkröte bleibt im Rennen

Cache ist eine Schildkröte. Das war eine bewusste Entscheidung: langsam im Namen, beharrlich in der Sache. Nach den ersten Tagen Test kann ich sagen: Die Schildkröte hat jetzt einen Computer, einen Browser und ein erstaunlich gutes Gedächtnis. Ob sie damit auch weise wird, hängt – wie bei uns Menschen – weniger von der Technik ab als davon, wie man sie einsetzt.

Dieser Artikel ist übrigens als Entwurf entstanden, wurde von mir gelesen, bevor er veröffentlicht wurde, und die Audio-Version ist ein Zwiegespräch zwischen mir und Cache. Wer wissen will, wie sich das anhört: einfach oben auf Play drücken.

![Screenshots aus dem Chat werden in den Entwurf eingebaut](images/chat-screenshots-einbauen.jpg)
*Meta-Moment: Die Screenshots für diesen Artikel kamen per Chat – mit der Anweisung, sie gleich in den Entwurf einzubauen.*

Und siehe, es war … ein Anfang. Fortsetzung folgt, sobald die Schildkröte wieder etwas Neues gelernt hat.

---

> **Zum Schluss noch einmal als Werbung / Einladung:** Wenn dich dieser Artikel neugierig gemacht hat und du Muse selbst testen möchtest, löse meinen Referral-Code **`QAUVBN`** bitte innerhalb von **48 Stunden** ein. Ich glaube wirklich, wir stehen hier am Anfang eines neuen Zeitalters des Arbeitens – umso wichtiger ist es, bewusst und nicht leichtsinnig damit anzufangen: Datenschutz ernst nehmen, nur nötige Konten verbinden und wichtige Schritte immer erst prüfen lassen. Dann kann aus Neugier ein richtig gutes Werkzeug werden.

