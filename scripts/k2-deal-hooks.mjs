// One-off: puts the K2 deal story ("Projekt Überhang") into the opening slide
// of every K2 lesson. Replaces only the hook's marcus block; everything else
// stays. Safe to re-run (idempotent). Usage: node scripts/k2-deal-hooks.mjs
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join('src', 'content', 'lessons');

const HOOKS = {
  'k2-acc-1-bridge.ts':
    'Neues Mandat: Die Überhang-Kette, inzwischen zwölf Hallen, wird verkauft, und du bist als Analyst im Deal-Team. Bevor du Käufern Zahlen erklärst, musst du die Frage beherrschen, mit der fast jeder erste Call beginnt. Genau dort fangen wir an.',
  'k2-acc-2-three-statements-drill.ts':
    'Erster Call mit einem Bieter. Er will wissen, wie Jahreskarten, offene Rechnungen und Lagerbestände der Kette auf Gewinn und Cash wirken. Wer bei Working Capital über Vorzeichen stolpert, verliert im Call sofort Glaubwürdigkeit. Heute drillen wir genau das.',
  'k2-acc-3-edge-cases.ts':
    'In der Due Diligence kommen die ungewöhnlichen Fälle: Wertberichtigungen, verkaufte Anlagen, Sondereffekte. Die Käufer fragen nach, weil sie Gründe suchen, den Preis zu drücken. Du solltest jede dieser Varianten durch alle drei Berichte führen können.',
  'k2-ev-1-drill.ts':
    'Ein Bieter nennt einen Unternehmenswert, der andere einen Preis für die Anteile. Die Eigentümer fragen dich, welches Angebot besser ist. Ohne die Brücke zwischen Enterprise und Equity Value kannst du das nicht beantworten.',
  'k2-ev-2-multiples.ts':
    'Für den Teaser der Kette brauchst du eine Bewertung über Multiples. Welche Kennzahl passt zu welchem Wert, und warum nimmt man hier EV/EBITDA statt KGV? Diese Fragen stellen Käufer genauso wie Interviewer.',
  'k2-val-1-dcf-mechanik.ts':
    'Die Eigentümer wollen wissen, was die Kette aus eigener Kraft wert ist, unabhängig von der Laune des Marktes. Dafür baust du einen DCF. Heute geht es um sein Herzstück: den Free Cash Flow.',
  'k2-val-2-wacc.ts':
    'Der DCF braucht einen Zinssatz zum Abzinsen. Die Kette ist teils mit Krediten, teils mit Eigenkapital finanziert, also brauchst du einen Mischsatz. Und jeder Bieter wird deinen WACC hinterfragen.',
  'k2-val-3-terminal-value.ts':
    'Der größte Teil des DCF-Werts steckt in den Jahren nach deiner Prognose, bei der Kette deutlich mehr als die Hälfte. Wer den Terminal Value nicht sicher erklären kann, kann den DCF nicht verteidigen.',
  'k2-val-4-dcf-interview.ts':
    'Morgen präsentierst du dem MD die Bewertung der Kette. Er unterbricht nach dem ersten Satz: „Walk me through it.“ Heute übst du die 60-Sekunden-Version, die sitzen muss.',
  'k2-ma-1-accretion-dilution.ts':
    'Ein großer Fitnesskonzern bietet für die Kette, teils in bar, teils in eigenen Aktien. Sein Vorstand fragt: Steigt durch den Kauf unser Gewinn je Aktie, oder sinkt er? Das ist die Frage nach Accretion und Dilution.',
  'k2-ma-2-drill.ts':
    'Der Fitnesskonzern spielt drei Finanzierungen durch: vorhandenes Geld, neue Aktien, neuer Kredit. Für jede will er wissen, was mit seinem Gewinn je Aktie passiert. Heute rechnest du alle drei schnell und sicher.',
  'k2-lbo-1-was-ist-lbo.ts':
    'Zweiter Bieter: ein Private-Equity-Fonds. Er will die Kette großteils mit Krediten kaufen und in fünf Jahren weiterverkaufen. Hallen mit vorausbezahlten Mitgliedschaften und stabilem Cash Flow passen dazu fast ideal. Warum, klären wir heute.',
  'k2-lbo-2-mechanik.ts':
    'Der Fonds schickt sein Modell, und du sollst prüfen, ob die Rendite plausibel ist: Einstieg, Schuldenabbau, Ausstieg. Heute geht es um die Mechanik dahinter und um Zahlen, die du im Kopf überschlagen kannst.',
  'k2-fit-1-story.ts':
    'Das Projekt läuft, aber dein eigenes Interview steht auch noch an. Der erste Satz dort ist fast immer: „Walk me through your CV.“ Heute baust du die 90-Sekunden-Version, die zu dir passt.',
  'k2-fit-2-why-und-tough.ts':
    'Im Superday kommen nach der Technik die unangenehmen Fragen: Schwächen, Fehler, warum nicht Consulting. Hier entscheidet sich oft, wer weiterkommt. Heute bereitest du Antworten vor, die ehrlich sind und trotzdem überzeugen.',
  'k2-mock-1-mixed.ts':
    'Generalprobe: Der MD ruft an, zehn Minuten, gemischte Fragen quer durch alles, was du im Projekt Überhang gebraucht hast. Kein Hinweis, welches Thema als Nächstes kommt. Genau so fühlt sich ein echtes Interview an.',
};

let changed = 0;
for (const [file, body] of Object.entries(HOOKS)) {
  if (body.includes("'")) throw new Error(`ASCII apostrophe in ${file}`);
  const p = path.join(DIR, file);
  const raw = fs.readFileSync(p, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const src = raw.replace(/\r\n/g, '\n');
  const hookAt = src.indexOf("kind: 'hook'");
  if (hookAt < 0) throw new Error(`no hook in ${file}`);
  const start = src.indexOf('marcus: {', hookAt);
  const end = src.indexOf('\n      },', start);
  if (start < 0 || end < 0) throw new Error(`no marcus block in ${file}`);
  const next = `${src.slice(0, start)}marcus: {\n        body: '${body}',${src.slice(end)}`;
  if (next !== src) {
    fs.writeFileSync(p, next.replace(/\n/g, eol));
    changed++;
  }
}
console.log(`${changed} K2-Einstiege aktualisiert.`);
