import { medium } from './medien.js';
const $ = {};
// ===== lektionen =====
$.lektionen = (() => {
const LEKTIONEN = [{"id":"lektion-1","titel":"Lektion 1","themen":[{"id":"pets","titel":"Haustiere","en":"Pets","woerter":[{"id":"l1-dog","en":"dog","de":"Hund","bild":{"emoji":"🐶"}},{"id":"l1-cat","en":"cat","de":"Katze","bild":{"emoji":"🐱"}},{"id":"l1-mouse","en":"mouse","de":"Maus","bild":{"emoji":"🐭"}},{"id":"l1-mice","en":"mice","de":"Mäuse","bild":{"emoji":"🐭🐭"}},{"id":"l1-hamster","en":"hamster","de":"Hamster","bild":{"emoji":"🐹"}},{"id":"l1-rabbit","en":"rabbit","de":"Kaninchen","bild":{"emoji":"🐰"}},{"id":"l1-goldfish","en":"goldfish","de":"Goldfisch","bild":{"emoji":"🐠"}},{"id":"l1-guinea-pig","en":"guinea pig","de":"Meerschweinchen","bild":{"img":"meerschweinchen"}},{"id":"l1-budgie","en":"budgie","de":"Wellensittich","bild":{"emoji":"🦜"}},{"id":"l1-rat","en":"rat","de":"Ratte","bild":{"emoji":"🐀"}}]},{"id":"body","titel":"Körperteile","en":"Body parts","woerter":[{"id":"l1-mouth","en":"mouth","de":"Mund","bild":{"emoji":"👄"}},{"id":"l1-nose","en":"nose","de":"Nase","bild":{"emoji":"👃"}},{"id":"l1-eyes","en":"eyes","de":"Augen","bild":{"emoji":"👀"}},{"id":"l1-ears","en":"ears","de":"Ohren","bild":{"emoji":"👂👂"}},{"id":"l1-legs","en":"legs","de":"Beine","bild":{"emoji":"🦵🦵"}},{"id":"l1-tail","en":"tail","de":"Schwanz","bild":{"img":"schweif"}}]},{"id":"hobbies","titel":"Hobbys","en":"Hobbies","woerter":[{"id":"l1-playing-football","en":"playing football","de":"Fußball spielen","bild":{"emoji":"⚽"}},{"id":"l1-playing-table-tennis","en":"playing table tennis","de":"Tischtennis spielen","bild":{"emoji":"🏓"}},{"id":"l1-drawing","en":"drawing","de":"zeichnen","bild":{"emoji":"✏️"}},{"id":"l1-swimming","en":"swimming","de":"schwimmen","bild":{"emoji":"🏊‍♀️"}},{"id":"l1-horse-riding","en":"horse riding","de":"reiten","bild":{"emoji":"🏇"}},{"id":"l1-skateboarding","en":"skateboarding","de":"Skateboard fahren","bild":{"emoji":"🛹"}},{"id":"l1-biking","en":"biking","de":"Rad fahren","bild":{"emoji":"🚴‍♀️"}},{"id":"l1-dancing","en":"dancing","de":"tanzen","bild":{"emoji":"💃"}},{"id":"l1-playing-computer-games","en":"playing computer games","de":"Computerspiele spielen","bild":{"emoji":"🎮"}},{"id":"l1-reading","en":"reading","de":"lesen","bild":{"emoji":"📖"}},{"id":"l1-playing-an-instrument","en":"playing an instrument","de":"ein Instrument spielen","bild":{"emoji":"🎸"}},{"id":"l1-meeting-friends","en":"meeting friends","de":"Freunde treffen","bild":{"emoji":"👭"}}]},{"id":"colours","titel":"Farben","en":"Colours","woerter":[{"id":"l1-red","en":"red","de":"rot","bild":{"farbe":"#e3202b"}},{"id":"l1-orange","en":"orange","de":"orange","bild":{"farbe":"#f8801c"}},{"id":"l1-yellow","en":"yellow","de":"gelb","bild":{"farbe":"#fbd21d"}},{"id":"l1-green","en":"green","de":"grün","bild":{"farbe":"#2f9e36"}},{"id":"l1-blue","en":"blue","de":"blau","bild":{"farbe":"#1f7ae0"}},{"id":"l1-purple","en":"purple","de":"lila","bild":{"farbe":"#8b3fc7"}},{"id":"l1-pink","en":"pink","de":"rosa","bild":{"farbe":"#f573b4"}},{"id":"l1-brown","en":"brown","de":"braun","bild":{"farbe":"#8a4a1c"}},{"id":"l1-white","en":"white","de":"weiß","bild":{"farbe":"#ffffff"}},{"id":"l1-black","en":"black","de":"schwarz","bild":{"farbe":"#1d1d1f"}},{"id":"l1-grey","en":"grey","de":"grau","bild":{"farbe":"#9a9a9f"}}]},{"id":"numbers","titel":"Zahlen","en":"Numbers","woerter":[{"id":"l1-zero","en":"zero","de":"null","bild":{"zahl":"0"}},{"id":"l1-one","en":"one","de":"eins","bild":{"zahl":"1"}},{"id":"l1-two","en":"two","de":"zwei","bild":{"zahl":"2"}},{"id":"l1-three","en":"three","de":"drei","bild":{"zahl":"3"}},{"id":"l1-four","en":"four","de":"vier","bild":{"zahl":"4"}},{"id":"l1-five","en":"five","de":"fünf","bild":{"zahl":"5"}},{"id":"l1-six","en":"six","de":"sechs","bild":{"zahl":"6"}},{"id":"l1-seven","en":"seven","de":"sieben","bild":{"zahl":"7"}},{"id":"l1-eight","en":"eight","de":"acht","bild":{"zahl":"8"}},{"id":"l1-nine","en":"nine","de":"neun","bild":{"zahl":"9"}},{"id":"l1-ten","en":"ten","de":"zehn","bild":{"zahl":"10"}},{"id":"l1-eleven","en":"eleven","de":"elf","bild":{"zahl":"11"}},{"id":"l1-twelve","en":"twelve","de":"zwölf","bild":{"zahl":"12"}}]},{"id":"days","titel":"Wochentage","en":"Days of the week","woerter":[{"id":"l1-monday","en":"Monday","de":"Montag","bild":{"tag":"Mo"}},{"id":"l1-tuesday","en":"Tuesday","de":"Dienstag","bild":{"tag":"Di"}},{"id":"l1-wednesday","en":"Wednesday","de":"Mittwoch","bild":{"tag":"Mi"}},{"id":"l1-thursday","en":"Thursday","de":"Donnerstag","bild":{"tag":"Do"}},{"id":"l1-friday","en":"Friday","de":"Freitag","bild":{"tag":"Fr"}},{"id":"l1-saturday","en":"Saturday","de":"Samstag","bild":{"tag":"Sa"}},{"id":"l1-sunday","en":"Sunday","de":"Sonntag","bild":{"tag":"So"}}]}],"abc":{"A":"ei","B":"bi:","C":"si:","D":"di:","E":"i:","F":"ef","G":"dschi:","H":"eitsch","I":"ai","J":"dschei","K":"kei","L":"el","M":"em","N":"en","O":"ou","P":"pi:","Q":"kju:","R":"a:","S":"es","T":"ti:","U":"ju:","V":"vi:","W":"dablju:","X":"eks","Y":"wai","Z":"zed"}}];

return { get LEKTIONEN() { return LEKTIONEN; } };
})();
// ===== store =====
$.store = (() => {
// Datenspeicher der GitHub-Pages-Fassung: alles bleibt auf diesem Gerät (IndexedDB), es gibt keinen Server.
// Jeder Satz: { id, art, t, weg, daten }. Der jüngste Stand gewinnt.
const { LEKTIONEN } = $.lektionen;

const ARTEN = ['lektion', 'profil', 'runde', 'kauf', 'pferd'];
const saetze = new Map();
let idb = null, pin = null, token = null, fehlversuche = 0, gesperrtBis = 0;
let letzteSicherung = null;

const neueId = () => [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join('');

function oeffnen() {
  return new Promise(ok => {
    try {
      const r = indexedDB.open('vokabelpferd-pages', 1);
      r.onupgradeneeded = () => { r.result.createObjectStore('saetze', { keyPath: 'id' }); r.result.createObjectStore('meta'); };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => ok(null);
    } catch { ok(null); }
  });
}
const lesen = req => new Promise((ok, f) => { req.onsuccess = () => ok(req.result); req.onerror = () => f(req.error); });

function schreiben(liste, meta = {}) {
  return new Promise((ok, f) => {
    const fehler = () => f(new Error('Dieser Browser kann gerade nichts speichern. Ist ein privates Fenster offen oder der Speicher voll?'));
    if (!idb) return fehler();
    const tx = idb.transaction(['saetze', 'meta'], 'readwrite');
    for (const s of liste) tx.objectStore('saetze').put(s);
    for (const [k, v] of Object.entries(meta)) tx.objectStore('meta').put(v, k);
    tx.oncomplete = () => ok();
    tx.onerror = tx.onabort = fehler;
  });
}

async function start() {
  idb = await oeffnen();
  if (idb) {
    const tx = idb.transaction(['saetze', 'meta']);
    const [alle, p, s] = await Promise.all([lesen(tx.objectStore('saetze').getAll()), lesen(tx.objectStore('meta').get('pin')), lesen(tx.objectStore('meta').get('sicherung'))]);
    for (const x of alle) saetze.set(x.id, x);
    pin = p || null; letzteSicherung = s || null;
  }
  // Mitgelieferte Lektionen gelten, solange sie niemand geändert oder gelöscht hat.
  for (const daten of LEKTIONEN) if (!(saetze.get(daten.id)?.t > 1)) saetze.set(daten.id, { id: daten.id, art: 'lektion', t: 1, weg: false, daten });
  navigator.storage?.persist?.().catch(() => {});
}

const hole = id => { const s = saetze.get(id); return s && !s.weg ? s.daten : null; };
const alle = art => [...saetze.values()].filter(s => s.art === art && !s.weg).map(s => s.daten);
const beiAenderung = () => {};   // Ohne Abgleich ändert sich nichts von außen.
const abgleichen = async () => {};

const neuerSatz = (art, id, daten, weg = false) => ({ id, art, t: Math.max(Date.now(), (saetze.get(id)?.t || 0) + 1), weg, daten });
function lege(art, id, daten) {
  const s = neuerSatz(art, id, daten);
  saetze.set(id, s);
  schreiben([s]).catch(e => console.warn(e.message));
}
async function elternSpeichern(t, art, id, daten, weg = false) {
  angemeldet(t);
  const s = neuerSatz(art, id, daten, weg);
  await schreiben([s]);
  saetze.set(id, s);
}

// ---------- Eltern-PIN (Kindersicherung auf diesem Gerät) ----------
const hex = puffer => [...new Uint8Array(puffer)].map(b => b.toString(16).padStart(2, '0')).join('');
async function pinHash(text, salz) {
  const roh = new TextEncoder();
  const k = await crypto.subtle.importKey('raw', roh.encode(text), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: roh.encode(salz), iterations: 200000 }, k, 256));
}
const fehler = (status, text) => Object.assign(new Error(text), { status });
function angemeldet(t) { if (!token || t !== token) throw fehler(401, 'Bitte neu anmelden.'); }
const pinOk = p => /^\d{4,8}$/.test(p || '');

const aufrufe = {
  status: () => {
    if (!idb) throw new Error('Dieser Browser kann nichts speichern. Bitte kein privates Fenster verwenden.');
    return { pinGesetzt: !!pin };
  },
  pin: async d => {
    if (!pinOk(d.pin)) throw fehler(400, 'Die PIN braucht 4 bis 8 Ziffern.');
    if (pin) angemeldet(d.token);
    const salz = neueId(), neu = { salz, hash: await pinHash(d.pin, salz) };
    await schreiben([], { pin: neu });
    pin = neu;
    return { token: token = neueId() };
  },
  login: async d => {
    if (Date.now() < gesperrtBis) throw fehler(429, 'Zu viele Versuche. Bitte in einer Minute noch einmal.');
    if (!pinOk(d.pin) || await pinHash(d.pin, pin.salz) !== pin.hash) {
      if (++fehlversuche >= 5) { fehlversuche = 0; gesperrtBis = Date.now() + 60_000; }
      throw fehler(403, 'Diese PIN stimmt nicht.');
    }
    fehlversuche = 0;
    return { token: token = neueId() };
  },
};
const rufe = async (name, daten = {}) => aufrufe[name](daten);

// ---------- Sicherung ----------
// Gleicher Aufbau wie daten.json auf der DiskStation, damit sich beide Dateien einspielen lassen. Die PIN ist nie dabei.
const sicherungsText = () => JSON.stringify({ app: 'vokabelpferd', erstellt: new Date().toISOString(), saetze: Object.fromEntries([...saetze].filter(([, s]) => s.t > 1)) });
async function sicherungGemerkt() { letzteSicherung = Date.now(); await schreiben([], { sicherung: letzteSicherung }); }

const objekt = x => !!x && typeof x === 'object' && !Array.isArray(x);
const text = (...x) => x.every(y => typeof y === 'string');
const zahl = (...x) => x.every(Number.isFinite);
const passt = {
  lektion: d => text(d.id, d.titel) && Array.isArray(d.themen) && d.themen.every(t => objekt(t) && text(t.id, t.titel) && Array.isArray(t.woerter) && t.woerter.every(w => objekt(w) && text(w.id, w.en, w.de))) && (d.abc === undefined || objekt(d.abc)),
  profil: d => text(d.id, d.name) && ['schreiben', 'bild'].includes(d.modus) && Array.isArray(d.lektionen),
  runde: d => text(d.profil) && zahl(d.tag, d.start, d.sek, d.muenzen) && Array.isArray(d.antworten) && d.antworten.every(Array.isArray),
  kauf: d => text(d.profil, d.ding) && zahl(d.preis),
  pferd: d => text(d.name, d.fell) && objekt(d.traegt),
};
const gueltig = s => objekt(s) && typeof s.id === 'string' && s.id.length <= 100 && ARTEN.includes(s.art) && zahl(s.t) && objekt(s.daten) && (s.weg || passt[s.art](s.daten));
// Die Bilder der DiskStation-Fassung gibt es hier nicht. Bekannte Wörter bekommen das hiesige Bild.
const hiesig = new Map(LEKTIONEN.flatMap(l => l.themen.flatMap(t => t.woerter.map(w => [w.id, w.bild]))));
function bilderAnpassen(d) {
  for (const t of d.themen) for (const w of t.woerter) if (w.bild?.img) w.bild = hiesig.get(w.id) || {};
}

// Führt eine Sicherung mit dem Stand dieses Geräts zusammen. Nichts Vorhandenes geht verloren.
async function einspielen(inhalt) {
  let d;
  try { d = JSON.parse(inhalt); } catch { /* unten gemeldet */ }
  if (!objekt(d?.saetze)) throw new Error('Das ist keine Sicherung vom Vokabelpferd.');
  const neu = [];
  let unlesbar = 0;
  for (const s of Object.values(d.saetze)) {
    if (!gueltig(s)) { unlesbar++; continue; }
    if (saetze.get(s.id)?.t >= s.t) continue;
    if (s.art === 'lektion' && !s.weg) bilderAnpassen(s.daten);
    neu.push({ id: s.id, art: s.art, t: s.t, weg: !!s.weg, daten: s.daten });
  }
  await schreiben(neu);
  for (const s of neu) saetze.set(s.id, s);
  const runden = neu.filter(s => s.art === 'runde' && !s.weg).length;
  return `${neu.length ? `Eingespielt, ${runden} ${runden === 1 ? 'neue Runde' : 'neue Runden'}.` : 'Alles aus dieser Sicherung war schon da.'}${unlesbar ? ` ${unlesbar} Einträge waren unlesbar und fehlen.` : ''}`;
}

return { get letzteSicherung() { return letzteSicherung; }, get neueId() { return neueId; }, get start() { return start; }, get hole() { return hole; }, get alle() { return alle; }, get beiAenderung() { return beiAenderung; }, get abgleichen() { return abgleichen; }, get lege() { return lege; }, get elternSpeichern() { return elternSpeichern; }, get rufe() { return rufe; }, get sicherungsText() { return sicherungsText; }, get sicherungGemerkt() { return sicherungGemerkt; }, get einspielen() { return einspielen; } };
})();
// ===== lernen =====
$.lernen = (() => {
// Lernlogik ohne Oberfläche: Wortstände, Rundenplan, Schreibprüfung.
//
// Fach 0 neu | 1 verstanden | 2 aus Buchstaben gelegt | 3 bis 7 frei geschrieben, mit wachsendem Abstand.
// Antwortarten: k = kennenlernen, b = Bild zum Wort, h = Bild zum Ton, l = Buchstaben legen, s = schreiben,
// d = Diktat Buchstabe für Buchstabe (übt das Alphabet und verändert den Wortstand nicht)
const ABSTAND = { 3: 1, 4: 2, 5: 4, 6: 8, 7: 16 };
const SICHER_AB = 5;

const tagNr = (ms = Date.now()) => { const d = new Date(ms); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const mischen = (liste, zufall = Math.random) => {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(zufall() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

const leer = () => ({ fach: 0, faellig: 0, richtig: 0, daneben: 0, patzer: null, gesehen: false });

// Spielt alle Runden der Reihe nach ab. So passen iPhone und iPad immer zusammen.
function wortStaende(runden, modus) {
  const st = {};
  for (const r of [...runden].sort((a, b) => a.start - b.start)) {
    const tag = r.tag;
    for (const [id, art, ok] of r.antworten) {
      if (art === 'd') continue;
      const w = st[id] ??= leer();
      w.gesehen = true;
      if (art === 'k') continue;
      if (ok) w.richtig++; else { w.daneben++; w.patzer = tag; }
      const pruefung = art === (modus === 'bild' ? 'h' : 's');
      if (!pruefung) {
        const ziel = art === 'l' ? 2 : modus === 'bild' && art === 'b' ? 2 : 1;
        if (ok && w.fach < ziel) { w.fach = ziel; w.faellig = tag; }
      } else if (!ok) {
        w.fach = Math.max(2, w.fach - 2);
        w.faellig = tag + 1;
      } else if (w.patzer === tag) {
        // Heute schon einmal geübt, weil es knifflig war: morgen wieder.
        w.fach = Math.max(3, w.fach); w.faellig = tag + 1;
      } else if (w.fach < 3 || w.faellig <= tag) {
        w.fach = Math.min(7, Math.max(3, w.fach + 1));
        w.faellig = tag + ABSTAND[w.fach];
      }
    }
  }
  return st;
}

const schwer = w => !!w && w.daneben >= 2 && w.fach < SICHER_AB;

// Stellt eine Runde zusammen. Neue Wörter kommen in Etappen, Thema für Thema.
function rundePlanen(woerter, st, { modus = 'schreiben', tag = tagNr(), frei = false, zufall = Math.random } = {}) {
  const von = w => st[w.id] || leer();
  const p = modus === 'bild' ? 'h' : 's';
  const neu = woerter.filter(w => von(w).fach === 0);
  const angefangen = woerter.filter(w => [1, 2].includes(von(w).fach) && von(w).faellig <= tag);
  const dran = woerter.filter(w => von(w).fach >= 3 && von(w).faellig <= tag);
  const wichtig = w => von(w).daneben * 2 + (tag - von(w).faellig) - von(w).fach;
  let wdh = [...angefangen, ...mischen(dran, zufall).sort((a, b) => wichtig(b) - wichtig(a))];
  const anzNeu = wdh.length > 15 ? 0 : wdh.length > 8 ? 3 : 5;
  const n = neu.slice(0, anzNeu);
  wdh = wdh.slice(0, 18 - n.length * 2);
  // Frei gewähltes Thema oder nichts fällig: mit den wackligsten Wörtern auffüllen.
  if (frei || n.length + wdh.length < 6) {
    const drin = new Set([...n, ...wdh]);
    const rest = mischen(woerter.filter(w => !drin.has(w) && von(w).fach > 0), zufall).sort((a, b) => von(a).fach - von(b).fach);
    wdh.push(...rest.slice(0, Math.max(0, (frei ? 12 : 8) - n.length * 2 - wdh.length)));
  }
  const auf = (w, art) => ({ wort: w, art });
  const start = n.flatMap(w => [auf(w, 'k'), auf(w, 'b')]);
  const mitte = [], ende = [];
  for (const w of wdh) {
    if (modus !== 'bild' && von(w).fach === 1) mitte.push(auf(w, 'l'));
    (mitte.length <= ende.length ? mitte : ende).push(auf(w, p));
  }
  if (modus !== 'bild') mitte.push(...n.map(w => auf(w, 'l')));
  ende.push(...n.map(w => auf(w, p)));
  const m = mischen(mitte, zufall);
  // Das Legen kommt immer vor dem Schreiben desselben Wortes.
  const gelegt = new Set(m.filter(a => a.art === 'l').map(a => a.wort.id));
  const zuFrueh = m.filter(a => a.art === p && gelegt.has(a.wort.id));
  return [...start, ...m.filter(a => !zuFrueh.includes(a)), ...mischen([...ende, ...zuFrueh], zufall)];
}

// Wörter für das Buchstabieren: selten geübte und kurze zuerst, lange Wortgruppen zuletzt.
function diktatPlanen(woerter, runden, zufall = Math.random) {
  const gut = {};
  for (const r of runden) for (const [id, art, ok] of r.antworten) if (art === 'd') gut[id] = (gut[id] || 0) + (ok ? 1 : -1);
  const wert = w => (gut[w.id] || 0) * 6 + Math.max(0, w.en.length - 4) * .8 + zufall() * 5;
  return woerter.map(w => [wert(w), w]).sort((a, b) => a[0] - b[0]).slice(0, 8).map(([, wort]) => ({ wort, art: 'd' }));
}

// Nach einem Patzer kommt das Wort in derselben Runde noch einmal mit Hilfe.
function nachPatzer(rest, aufgabe, modus, bisher) {
  if (bisher >= 2) return rest;
  const neu = [...rest];
  if (aufgabe.art === 's') { neu.splice(Math.min(2, neu.length), 0, { ...aufgabe, art: 'l' }); neu.splice(Math.min(5, neu.length), 0, { ...aufgabe }); }
  else neu.splice(Math.min(3, neu.length), 0, { ...aufgabe });
  return neu;
}

const glatt = s => s.trim().replace(/\s+/g, ' ').replace(/[’`´]/g, "'");
function pruefe(eingabe, ziel) {
  const e = glatt(eingabe), z = glatt(ziel);
  if (e === z || e.toLowerCase() === z && z === z.toLowerCase()) return { ok: true };
  return { ok: false, nurGross: e.toLowerCase() === z.toLowerCase(), teile: vergleich(e, z) };
}

// Welche Buchstaben des richtigen Wortes waren schon da? (längste gemeinsame Teilfolge)
function vergleich(e, z) {
  const a = [...e], b = [...z];
  const L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const da = Array(b.length).fill(false);
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    if (a[i] === b[j]) { da[j] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  return b.map((x, j) => [x, da[j]]);
}

const zaehltAlsGeuebt = r => r.fertig || r.antworten.filter(a => a[1] !== 'k').length >= 8;
const geuebteTage = runden => new Set(runden.filter(zaehltAlsGeuebt).map(r => r.tag));

// Ein Tag Pause ist in Ordnung. Erst wenn mehr als ein ganzer Tag ausgelassen wurde, wird das Pferd traurig.
function stimmung(tage, heute = tagNr()) {
  if (!tage.size) return 'froh';
  const abstand = heute - Math.max(...tage);
  return abstand <= 0 ? 'strahlend' : abstand <= 2 ? 'froh' : 'traurig';
}

return { get ABSTAND() { return ABSTAND; }, get SICHER_AB() { return SICHER_AB; }, get tagNr() { return tagNr; }, get mischen() { return mischen; }, get wortStaende() { return wortStaende; }, get schwer() { return schwer; }, get rundePlanen() { return rundePlanen; }, get diktatPlanen() { return diktatPlanen; }, get nachPatzer() { return nachPatzer; }, get pruefe() { return pruefe; }, get vergleich() { return vergleich; }, get zaehltAlsGeuebt() { return zaehltAlsGeuebt; }, get geuebteTage() { return geuebteTage; }, get stimmung() { return stimmung; } };
})();
// ===== pferd =====
$.pferd = (() => {
// Setzt das Pferd aus gemalten Ebenen zusammen (Ordner /pferd, erzeugt mit den Skripten in "grafik").
// Alle Ebenen haben denselben Ausschnitt und liegen deckungsgleich übereinander.
const FELLE = {
  fuchs: { name: 'Fuchs', fell: '#b5622f', maehne: '#ecca98' },
  braun: { name: 'Brauner', fell: '#7d4a2b', maehne: '#1d1614' },
  schimmel: { name: 'Schimmel', fell: '#c4c3c9', maehne: '#f8f6f4' },
  rappe: { name: 'Rappe', fell: '#37333d', maehne: '#17151b' },
  palomino: { name: 'Palomino', fell: '#d6a052', maehne: '#f3e4c4' },
  schecke: { name: 'Schecke', fell: '#efe8df', maehne: '#8f5030' },
};

const LADEN = [
  { id: 'blume', platz: 'maehne', name: 'Margerite', preis: 60 },
  { id: 'halfter-blau', platz: 'kopf', name: 'Blaues Halfter', preis: 80 },
  { id: 'halfter-rot', platz: 'kopf', name: 'Rotes Halfter', preis: 80 },
  { id: 'schleife', platz: 'schweif', name: 'Schweifschleife', preis: 100 },
  { id: 'bandagen', platz: 'beine', name: 'Bandagen', preis: 120 },
  { id: 'decke-karo', platz: 'ruecken', name: 'Karodecke', preis: 150 },
  { id: 'decke-sterne', platz: 'ruecken', name: 'Sternendecke', preis: 200 },
  { id: 'sattel', platz: 'ruecken', name: 'Sattel', preis: 300 },
  { id: 'kranz', platz: 'maehne', name: 'Blumenkranz', preis: 350 },
];
const FUTTER = [
  { id: 'karotte', name: 'Karotte', preis: 5 },
  { id: 'apfel', name: 'Apfel', preis: 8 },
  { id: 'heu', name: 'Heu', preis: 12 },
];

const ebene = (datei, klasse = '') => `<img src="${medium(`pferd/${datei}.webp`)}" data-b="${datei}" alt="" draggable="false" decoding="sync"${klasse && ` class="${klasse}"`}>`;
const kleinesBild = id => ebene('klein-' + id, 'klein');

function pferdBild({ fell = 'fuchs', traegt = {}, stimmung = 'froh', name = 'Pferd' } = {}) {
  const f = Object.hasOwn(FELLE, fell) ? fell : 'fuchs';
  // Nur bekannte Ausstattung zeichnen, auch wenn der Datensatz älter oder neuer ist.
  const am = platz => LADEN.some(d => d.id === traegt[platz] && d.platz === platz) ? ebene(traegt[platz]) : '';
  const traurig = stimmung === 'traurig';
  return `<div class="pferd ${stimmung}" role="img" aria-label="${String(name).replace(/[&<>"]/g, '')}"><i class="schatten"></i>
    <div class="schweif">${ebene(f + '-schweif')}${am('schweif')}</div>${ebene(f + '-rumpf')}${am('beine')}${am('ruecken')}
    <div class="kopfhals">${ebene(f + '-kopf')}${traurig ? ebene(f + '-traurig') : ebene(f + '-zu', 'lid')}${am('kopf')}${ebene(f + '-maehne')}${am('maehne')}</div></div>`;
}

return { get FELLE() { return FELLE; }, get LADEN() { return LADEN; }, get FUTTER() { return FUTTER; }, get kleinesBild() { return kleinesBild; }, get pferdBild() { return pferdBild; } };
})();
// ===== ui =====
$.ui = (() => {
// Kleine Helfer für die Oberfläche.
const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

let handlungen = {}, tasten = null, aufraeumen = null;
// Zeigt einen Bildschirm. Knöpfe tragen data-tu="name", die Handlung bekommt (Element, data-x).
function zeige(html, tu = {}, { klasse = '', taste = null, ende = null } = {}) {
  buchstabierLauf++;
  aufraeumen?.();
  aufraeumen = ende; handlungen = tu; tasten = taste;
  app.className = klasse;
  app.innerHTML = html;
  scrollTo(0, 0);
}
app.addEventListener('click', e => {
  const k = e.target.closest('[data-tu]');
  if (k && !k.disabled) handlungen[k.dataset.tu]?.(k, k.dataset.x);
});
app.addEventListener('submit', e => { e.preventDefault(); handlungen[e.target.dataset.sende]?.(e.target); });
addEventListener('keydown', e => { if (tasten && !e.metaKey && !e.ctrlKey && !e.altKey) tasten(e); });

// ---------- Aussprache ----------
// Wörter und Buchstaben der mitgelieferten Lektionen sind Aufnahmen (Ordner ton).
// Nur für selbst eingetragene Wörter spricht die Stimme des Geräts.
const ton = { index: {}, puffer: {}, ctx: null, quelle: null };
async function tonLaden() {
  try {
    const Kontext = window.AudioContext || window.webkitAudioContext;
    ton.ctx = new Kontext({ sampleRate: 24000 });
    // Sonst bliebe die App bei eingeschaltetem Stummschalter still.
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
    const index = await (await fetch(medium('ton/ton.json'))).json();
    await Promise.all(index.dateien.map(async d => {
      const daten = await (await fetch(medium('ton/' + d))).arrayBuffer();
      ton.puffer[d] = await new Promise((ok, f) => ton.ctx.decodeAudioData(daten, ok, f));
    }));
    ton.index = index;
  } catch (e) { console.warn('Aufnahmen nicht verfügbar, es spricht die Gerätestimme:', e.message); }
}
tonLaden();
// iPhone und iPad erlauben Ton erst nach einer Berührung und halten ihn nach Anrufen an.
const tonWecken = () => { if (ton.ctx && ton.ctx.state !== 'running') ton.ctx.resume().catch(() => {}); };
for (const e of ['pointerdown', 'touchend', 'click', 'keydown']) addEventListener(e, tonWecken, { capture: true, passive: true });

const schluessel = t => t.trim().toLowerCase().replace(/\s+/g, ' ');
function aufnahme(art, text, langsam) {
  const a = ton.index[art];
  return a && Object.hasOwn(a, schluessel(text)) ? a[schluessel(text)][langsam ? 1 : 0] : null;
}
function still() {
  const q = ton.quelle; ton.quelle = ton.anfrage = null;
  if (q) { q.onended = null; try { q.stop(); } catch { /* war schon zu Ende */ } q.fertig(); }
  syn?.cancel();
}
// Spielt eine Aufnahme [Datei, Beginn, Dauer]. Ergebnis false, wenn das Gerät gerade keinen Ton zulässt.
async function spiele([datei, beginn, dauer]) {
  const meine = ton.anfrage = {};
  if (ton.ctx.state !== 'running') {
    await Promise.race([ton.ctx.resume().catch(() => {}), new Promise(f => setTimeout(f, 400))]);
    if (ton.anfrage !== meine) return true;
    if (ton.ctx.state !== 'running') return false;
  }
  return new Promise(ok => {
    const q = ton.ctx.createBufferSource(); let uhr;
    q.fertig = () => { clearTimeout(uhr); ok(true); };
    q.buffer = ton.puffer[datei]; q.connect(ton.ctx.destination);
    q.onended = q.fertig; uhr = setTimeout(q.fertig, dauer * 1000 + 600);
    ton.quelle = q; q.start(0, beginn, dauer);
  });
}

const syn = window.speechSynthesis;
let stimme = null;
function stimmeSuchen() {
  const en = (syn?.getVoices() || []).filter(v => /^en[-_]GB/i.test(v.lang));
  const gut = ['Kate', 'Serena', 'Martha', 'Stephanie', 'Daniel', 'Arthur', 'Google UK English Female'];
  // Nachgeladene Stimmen in höherer Qualität klingen deutlicher.
  const besser = en.filter(v => /premium|enhanced|erweitert/i.test(v.name + v.voiceURI));
  const nimm = liste => gut.map(n => liste.find(v => v.name.includes(n))).find(Boolean);
  stimme = nimm(besser) || besser[0] || nimm(en) || en.find(v => v.default) || null;
}
if (syn) { stimmeSuchen(); syn.addEventListener?.('voiceschanged', stimmeSuchen); }
function geraetestimme(text, tempo) {
  return new Promise(ok => {
    if (!syn) return ok();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB'; u.rate = tempo;
    if (stimme) u.voice = stimme;
    const notbremse = setTimeout(ok, 2500); // Safari meldet das Ende nicht immer.
    u.onend = u.onerror = () => { clearTimeout(notbremse); ok(); };
    syn.speak(u);
  });
}
const kannSprechen = text => !!aufnahme('woerter', text) || (!!syn && syn.getVoices().length > 0);

let buchstabierLauf = 0; // Jede neue Ansage und jeder neue Bildschirm beendet ein laufendes Buchstabieren.
async function ansage(art, text, langsam) {
  const lauf = buchstabierLauf, a = aufnahme(art, text, langsam);
  if (a && await spiele(a)) return;
  // Kleinbuchstaben, denn einen einzelnen Großbuchstaben liest das iPhone als „Capital A“ vor.
  if (lauf === buchstabierLauf) await geraetestimme(art === 'buchstaben' ? text.toLowerCase() : text, langsam ? 0.6 : 0.75);
}
function sprich(text, langsam = false) { buchstabierLauf++; still(); ansage('woerter', text, langsam); }
function sprichBuchstabe(b) { buchstabierLauf++; still(); ansage('buchstaben', b, false); }

// Buchstabiert ein Wort. beiBuchstabe(i) meldet, welcher Buchstabe gerade zu hören ist, -1 am Ende.
async function buchstabiere(wort, pause, beiBuchstabe) {
  const lauf = ++buchstabierLauf;
  still();
  let i = 0;
  for (const z of wort.toLowerCase()) {
    if (lauf !== buchstabierLauf) return;
    if (z === ' ') { await new Promise(f => setTimeout(f, pause * 1.5)); continue; }
    beiBuchstabe(i++);
    await ansage('buchstaben', z, false);
    if (lauf !== buchstabierLauf) return;
    await new Promise(f => setTimeout(f, pause));
  }
  if (lauf === buchstabierLauf) beiBuchstabe(-1);
}

// ---------- Bilder und Zeichen ----------
function bild(w) {
  const b = w.bild || {};
  if (b.img && /^[\w-]+$/.test(b.img)) return `<span class="bild"><img src="${medium(`img/${b.img}.webp`)}" alt="" draggable="false"></span>`;
  if (b.farbe && /^#[0-9a-f]{6}$/i.test(b.farbe)) return `<span class="bild"><svg viewBox="0 0 100 80"><path d="M24 64 C6 66 2 46 16 40 C8 24 26 12 38 22 C46 6 68 8 70 22 C86 14 98 30 88 42 C102 54 88 70 74 62 C66 76 48 76 44 64 C38 72 28 72 24 64Z" fill="${b.farbe}" stroke="#3a2620" stroke-width="3"/></svg></span>`;
  if (b.zahl) return `<span class="bild zahl">${esc(b.zahl)}</span>`;
  if (b.tag) return `<span class="bild"><span class="kalender">${esc(b.tag)}</span></span>`;
  if (b.emoji) return `<span class="bild emoji${[...new Intl.Segmenter().segment(b.emoji)].length > 1 ? " paar" : ""}">${esc(b.emoji)}</span>`;
  return '';
}
const svg = (inhalt, box = 24) => `<svg class="zeichen" viewBox="0 0 ${box} ${box}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inhalt}</svg>`;
const Z = {
  hufeisen: svg('<path d="M5 4.5C2 11 3.5 20 12 20s10-9 7-15.5l-4.5 1.2C16.5 10 16 15.5 12 15.5S7.5 10 9.5 5.7Z" fill="#f4c542" stroke="#6b4513" stroke-width="1.5"/><path d="M6 9v.01M7.2 14v.01M12 17.8v.01M16.8 14v.01M18 9v.01" stroke="#6b4513" stroke-width="1.8"/>'.replace(/(\.\d)00/g, '$1')),
  ton: svg('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'.replace(/(\.\d)00/g, '$1')),
  ohr: svg('<path d="M7 9.5a5.5 5.5 0 0 1 11 0c0 3.6-3.4 4.4-3.8 7.4-.3 2.3-1.6 3.6-3.4 3.6-1.7 0-2.9-1.1-3.2-2.6M10 10a2.5 2.5 0 0 1 5 0c0 1.7-1.8 1.9-1.8 3.6M3.5 6.5a8 8 0 0 0 0 6"/>'),
  zurueck: svg('<path d="M15 5l-7 7 7 7"/>'),
  zu: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  loeschen: svg('<path d="M9 5h11a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-6-7ZM12 9.5l5 5M17 9.5l-5 5"/>'.replace(/(\.\d)00/g, '$1')),
  gross: svg('<path d="M12 4l8 9h-4v6H8v-6H4Z"/>'),
  haken: svg('<path d="M5 13l4.5 4.5L19 7"/>'.replace(/(\.\d)00/g, '$1')),
  laden: svg('<path d="M4 10l1.5-5h13L20 10M4 10a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 10M5.5 13v6.5h13V13M10 19.5V15h4v4.5"/>'.replace(/(\.\d)00/g, '$1')),
  themen: svg('<path d="M4 5.5C7 4 10 4.5 12 6.5c2-2 5-2.5 8-1v13c-3-1.5-6-1-8 1-2-2-5-2.5-8-1ZM12 6.5v13"/>'.replace(/(\.\d)00/g, '$1')),
  schloss: svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
};
const kopf = (titel, rechts = '') => `<header class="kopf"><button class="rund" data-tu="zurueck" aria-label="Zurück">${Z.zurueck}</button><h1>${titel}</h1><span>${rechts}</span></header>`;

return { get app() { return app; }, get esc() { return esc; }, get zeige() { return zeige; }, get kannSprechen() { return kannSprechen; }, get sprich() { return sprich; }, get sprichBuchstabe() { return sprichBuchstabe; }, get buchstabiere() { return buchstabiere; }, get bild() { return bild; }, get Z() { return Z; }, get kopf() { return kopf; } };
})();
// ===== eltern =====
$.eltern = (() => {
// Elternbereich: Fortschritt ansehen, Lektionen und Kinder verwalten.
const store = $.store;
const L = $.lernen;
const { zeige, esc, bild, Z, kopf, app } = $.ui;

const VERSION = 5; // steht im Elternbereich, damit man sieht, ob ein Update angekommen ist
let token = null, raus = () => {};
const wert = id => document.getElementById(id).value.trim();
const meldung = t => { const m = app.querySelector('.meldung'); if (m) m.textContent = t; };
const pinFeld = (id, text) => `<label>${text}<input id="${id}" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off"></label>`;
const nachTitel = (a, b) => a.titel.localeCompare(b.titel, 'de', { numeric: true });
const nachName = (a, b) => a.name.localeCompare(b.name);

async function versuche(f) {
  try { await f(); return true; } catch (e) {
    if (e.status === 401) { token = null; anmelden(e.message); } else meldung(e.message);
    return false;
  }
}

function elternStart(zurueck) { raus = () => { token = null; zurueck(); }; anmelden(); }

async function anmelden(text = '') {
  let gesetzt = true;
  try { gesetzt = (await store.rufe('status')).pinGesetzt; } catch (e) { text = e.message; }
  zeige(`${kopf('Für Eltern')}<main class="mitte schmal"><form data-sende="los">${pinFeld('pin', gesetzt ? 'Eltern-PIN' : 'Neue Eltern-PIN, 4 bis 8 Ziffern')}${gesetzt ? '' : pinFeld('pin2', 'PIN wiederholen')}<p class="meldung" role="alert">${esc(text)}</p><button class="haupt">Anmelden</button></form>${gesetzt ? '<button class="leise" data-tu="vergessen">PIN vergessen?</button>' : ''}</main>`, {
    vergessen: pinVergessen,
    zurueck: () => raus(),
    los: () => versuche(async () => {
      if (!gesetzt && wert('pin') !== wert('pin2')) throw new Error('Die beiden PINs sind verschieden.');
      token = (await store.rufe(gesetzt ? 'login' : 'pin', { pin: wert('pin') })).token;
      await store.abgleichen(); fortschritt();
    }),
  }, { klasse: 'papier' });
  document.getElementById('pin').focus();
}

// ---------- Erster Start ----------
async function einrichten(fertig) {
  let gesetzt;
  try { gesetzt = (await store.rufe('status')).pinGesetzt; } catch (e) {
    return zeige(`<main class="mitte schmal"><h1>Vokabelpferd</h1><p>${esc(e.message)}</p><button class="haupt" data-tu="nochmal">Noch einmal versuchen</button></main>`,
      { nochmal: () => einrichten(fertig) }, { klasse: 'papier' });
  }
  zeige(`<main class="mitte schmal"><h1>Willkommen beim Vokabelpferd</h1><p>${gesetzt ? 'Bitte mit der Eltern-PIN anmelden und ein Kind anlegen.' : 'Leg zuerst eine PIN für den Elternbereich fest.'}</p>
    ${navigator.standalone === false ? '<p><b>Zuerst zum Home-Bildschirm:</b> In Safari auf „Teilen“ und „Zum Home-Bildschirm“ tippen und hier erst über das neue Symbol weitermachen. Safari und das Symbol speichern getrennt.</p>' : ''}<form data-sende="los">${pinFeld('pin', gesetzt ? 'Eltern-PIN' : 'Neue Eltern-PIN, 4 bis 8 Ziffern')}${gesetzt ? '' : pinFeld('pin2', 'PIN wiederholen')}<p class="meldung" role="alert"></p><button class="haupt">Weiter</button></form></main>`, {
    los: () => versuche(async () => {
      if (!gesetzt && wert('pin') !== wert('pin2')) throw new Error('Die beiden PINs sind verschieden.');
      token = (await store.rufe(gesetzt ? 'login' : 'pin', { pin: wert('pin') })).token;
      await store.abgleichen();
      kindBearbeiten(null, () => { token = null; fertig(); });
    }),
  }, { klasse: 'papier' });
}

// ---------- Rahmen mit Reitern ----------
const REITER = { fortschritt: 'Fortschritt', lektionen: 'Lektionen', kinder: 'Kinder', sicherung: 'Sicherung', pin: 'PIN' };
function seite(aktiv, inhalt, tu = {}) {
  zeige(`${kopf('Für Eltern')}<nav class="reiter">${Object.entries(REITER).map(([k, n]) => `<button data-tu="reiter" data-x="${k}" ${k === aktiv ? 'aria-current="page"' : ''}>${n}</button>`).join('')}</nav><main class="liste eltern">${inhalt}<p class="meldung" role="alert"></p></main>`, {
    zurueck: () => raus(), reiter: (_, k) => ({ fortschritt, lektionen, kinder, sicherung, pin })[k](), ...tu,
  }, { klasse: 'papier' });
}

// ---------- Fortschritt ----------
function fortschritt() {
  const heute = L.tagNr();
  const wochentag = (new Date().getDay() + 6) % 7; // Montag = 0
  seite('fortschritt', store.alle('profil').sort(nachName).map(p => {
    const runden = store.alle('runde').filter(r => r.profil === p.id), st = L.wortStaende(runden, p.modus);
    const minuten = {}, fertig = runden.filter(r => r.fertig).length;
    for (const r of runden) minuten[r.tag] = (minuten[r.tag] || 0) + r.sek / 60;
    const min = t => minuten[t] ? Math.max(1, Math.round(minuten[t])) : 0;
    const lekt = store.alle('lektion').filter(l => p.lektionen.includes(l.id)).sort(nachTitel);
    const woerter = lekt.flatMap(l => l.themen.flatMap(t => t.woerter));
    const knifflig = woerter.filter(w => st[w.id]?.daneben > 0 && st[w.id].fach < L.SICHER_AB).sort((a, b) => st[b.id].daneben - st[a.id].daneben).slice(0, 12);
    const tage = Array.from({ length: 28 }, (_, i) => heute - wochentag - 21 + i);
    const woche = tage.slice(21).reduce((s, t) => s + min(t), 0);
    return `<section class="block"><h2>${esc(p.name)}</h2><p>Diese Woche ${woche} ${woche === 1 ? 'Minute' : 'Minuten'} geübt, insgesamt ${fertig} ${fertig === 1 ? 'Runde' : 'Runden'} geschafft.${(d => d.length ? ` Beim Buchstabieren ${d.filter(a => a[2]).length} von ${d.length} Wörtern richtig geschrieben.` : '')(runden.flatMap(r => r.antworten).filter(a => a[1] === 'd'))}</p>
      <h3>Übungsminuten der letzten vier Wochen</h3><div class="monat">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(d => `<b>${d}</b>`).join('')}${tage.map(t => `<span class="${min(t) ? 'da' : ''} ${t === heute ? 'heute' : ''}">${t > heute ? '' : min(t) || '–'}</span>`).join('')}</div>
      ${lekt.map(l => `<h3>${esc(l.titel)}</h3><table><tr><th>Thema</th><th>Neu</th><th>In Übung</th><th>Sicher</th></tr>${l.themen.map(t => {
        const f = t.woerter.map(w => st[w.id]?.fach || 0), n = f.filter(x => !x).length, s = f.filter(x => x >= L.SICHER_AB).length;
        return `<tr><td>${esc(t.titel)}</td><td>${n}</td><td>${f.length - n - s}</td><td>${s}</td></tr>`;
      }).join('')}</table>`).join('')}
      <h3>Diese Wörter fallen noch schwer</h3>${knifflig.length ? `<table><tr><th>Englisch</th><th>Deutsch</th><th>Danebengelegen</th></tr>${knifflig.map(w => `<tr><td lang="en">${esc(w.en)}</td><td>${esc(w.de)}</td><td>${st[w.id].daneben}-mal</td></tr>`).join('')}</table>` : '<p>Im Moment keine.</p>'}</section>`;
  }).join('') + `<p class="klein">„Sicher“ heißt: an mehreren Tagen mit wachsendem Abstand richtig geschrieben. Der Stand gilt für dieses Gerät. App-Version ${VERSION} für GitHub Pages. Stimme der Aufnahmen: Jenny (Dioco).</p>`);
}

// ---------- Lektionen ----------
function lektionen() {
  const ls = store.alle('lektion').sort(nachTitel);
  seite('lektionen', `<div class="karten">${ls.map(l => `<button class="thema" data-tu="auf" data-x="${esc(l.id)}"><span><b>${esc(l.titel)}</b><small>${l.themen.length} Themen, ${l.themen.reduce((s, t) => s + t.woerter.length, 0)} Wörter</small></span></button>`).join('')}</div><button class="haupt" data-tu="neu">Neue Lektion</button>`, {
    auf: (_, id) => lektionBearbeiten(structuredClone(store.hole(id))),
    neu: () => lektionBearbeiten({ id: 'l-' + store.neueId(), titel: `Lektion ${ls.length + 1}`, themen: [{ id: store.neueId(), titel: '', woerter: [] }] }, true),
  });
}

function lektionBearbeiten(l, neu = false) {
  const einlesen = () => {
    l.titel = wert('titel');
    app.querySelectorAll('[data-thema]').forEach(el => {
      const t = l.themen.find(x => x.id === el.dataset.thema);
      t.titel = el.querySelector('[name=thema]').value.trim();
      el.querySelectorAll('[data-wort]').forEach(z => {
        const w = t.woerter.find(x => x.id === z.dataset.wort);
        w.en = z.querySelector('[name=en]').value.trim(); w.de = z.querySelector('[name=de]').value.trim();
        const em = z.querySelector('[name=emoji]')?.value.trim();
        if (em !== undefined) w.bild = em ? { emoji: em } : {};
      });
    });
  };
  // Zeilen wie „dog = Hund“ oder „dog = Hund = 🐶“
  const zeilen = () => {
    const unklar = [];
    app.querySelectorAll('[data-thema]').forEach(el => {
      const t = l.themen.find(x => x.id === el.dataset.thema);
      for (const z of el.querySelector('textarea').value.split('\n').filter(x => x.trim())) {
        const [en, de, emoji] = z.split(/\s*[=;\t]\s*/).map(x => x.trim());
        if (en && de) t.woerter.push({ id: 'w-' + store.neueId(), en, de, bild: emoji ? { emoji } : {} }); else unklar.push(z.trim());
      }
    });
    return unklar;
  };
  const malen = (text = '') => {
    const y = scrollY;
    seite('lektionen', `<label>Name der Lektion<input id="titel" maxlength="60" value="${esc(l.titel)}"></label>
      ${l.themen.map(t => `<section class="block" data-thema="${esc(t.id)}"><label>Thema<input name="thema" maxlength="60" value="${esc(t.titel)}"></label>
        ${t.woerter.map(w => `<div class="wort" data-wort="${esc(w.id)}">${w.bild?.img || w.bild?.farbe || w.bild?.zahl || w.bild?.tag ? bild(w) : `<input name="emoji" class="emo" aria-label="Emoji" placeholder="☺" maxlength="12" value="${esc(w.bild?.emoji)}">`}
          <input name="en" lang="en" aria-label="Englisch" autocapitalize="none" autocorrect="off" value="${esc(w.en)}"><input name="de" aria-label="Deutsch" autocapitalize="none" value="${esc(w.de)}"><button class="rund" data-tu="wegWort" data-x="${esc(t.id)}|${esc(w.id)}" aria-label="${esc(w.en)} entfernen">${Z.zu}</button></div>`).join('')}
        <label>Wörter hinzufügen, eins pro Zeile<textarea rows="4" autocapitalize="none" placeholder="dog = Hund&#10;cat = Katze = 🐱"></textarea></label>
        <button class="leise" data-tu="wegThema" data-x="${esc(t.id)}">Thema entfernen</button></section>`).join('')}
      <button class="leise" data-tu="thema">Thema hinzufügen</button>
      <div class="knoepfe"><button class="haupt" data-tu="sichern">Lektion speichern</button>${neu ? '' : '<button class="leise" data-tu="loeschen">Lektion löschen</button>'}</div>`, {
      zurueck: lektionen,
      thema: () => { einlesen(); zeilen(); l.themen.push({ id: store.neueId(), titel: '', woerter: [] }); malen(); },
      wegWort: (_, x) => { einlesen(); zeilen(); const [t, w] = x.split('|'); const th = l.themen.find(q => q.id === t); th.woerter = th.woerter.filter(q => q.id !== w); malen(); },
      wegThema: (k, x) => nochmal(k, 'Wirklich entfernen?', () => { einlesen(); zeilen(); l.themen = l.themen.filter(t => t.id !== x); malen(); }),
      loeschen: k => nochmal(k, 'Wirklich löschen?', () => versuche(async () => { await store.elternSpeichern(token, 'lektion', l.id, l, true); lektionen(); })),
      sichern: () => versuche(async () => {
        einlesen();
        const unklar = zeilen();
        if (unklar.length) { malen(); throw new Error(`Hier fehlt das Gleichheitszeichen: ${unklar.join(', ')}. Bitte noch einmal eintragen.`); }
        if (!l.titel) throw new Error('Die Lektion braucht einen Namen.');
        if (l.themen.some(t => t.woerter.some(w => !w.en || !w.de))) throw new Error('Bei einem Wort fehlt Englisch oder Deutsch.');
        l.themen = l.themen.filter(t => t.woerter.length);
        l.themen.forEach(t => { t.titel ||= 'Wörter'; });
        await store.elternSpeichern(token, 'lektion', l.id, l);
        // Eine neue Lektion bekommen erst einmal alle Kinder, die schreiben üben.
        if (neu) for (const p of store.alle('profil').filter(x => x.modus === 'schreiben')) await store.elternSpeichern(token, 'profil', p.id, { ...p, lektionen: [...p.lektionen, l.id] });
        neu = false; malen('Gespeichert.');
      }),
    });
    scrollTo(0, y); meldung(text);
  };
  malen();
}
function nochmal(k, text, tun) {
  if (k.dataset.sicher) return tun();
  const alt = k.textContent;
  k.dataset.sicher = 1; k.textContent = text;
  setTimeout(() => { delete k.dataset.sicher; k.textContent = alt; }, 4000);
}

// ---------- Kinder ----------
function kinder() {
  seite('kinder', `<div class="karten">${store.alle('profil').sort(nachName).map(p => `<button class="thema" data-tu="auf" data-x="${esc(p.id)}"><span><b>${esc(p.name)}</b><small>${p.modus === 'bild' ? 'Hören und Bilder' : 'Mit Schreiben'}, ${p.lektionen.length} ${p.lektionen.length === 1 ? 'Lektion' : 'Lektionen'}</small></span></button>`).join('')}</div><button class="haupt" data-tu="neu">Kind hinzufügen</button>`,
    { auf: (_, id) => kindBearbeiten(store.hole(id), kinder), neu: () => kindBearbeiten(null, kinder) });
}
function kindBearbeiten(p, danach) {
  const neu = !p, erstes = !store.alle('profil').length;
  p ??= { id: 'p-' + store.neueId(), name: '', modus: 'schreiben', lektionen: store.alle('lektion').map(l => l.id) };
  zeige(`${erstes ? '' : kopf(neu ? 'Kind hinzufügen' : esc(p.name))}<main class="liste schmal">${erstes ? '<h1>Wer möchte üben?</h1>' : ''}<form data-sende="sichern">
    <label>Vorname oder Spitzname<input id="name" maxlength="20" autocomplete="off" value="${esc(p.name)}"></label>
    <fieldset><legend>So wird geübt</legend>
      <label class="wahlzeile"><input type="radio" name="modus" value="schreiben" ${p.modus === 'schreiben' ? 'checked' : ''}><span>Verstehen, hören und schreiben<small>Für Kinder mit Englisch in der Schule</small></span></label>
      <label class="wahlzeile"><input type="radio" name="modus" value="bild" ${p.modus === 'bild' ? 'checked' : ''}><span>Nur hören und Bilder antippen<small>Für kleine Geschwister</small></span></label></fieldset>
    <fieldset><legend>Lektionen</legend>${store.alle('lektion').sort(nachTitel).map(l => `<label class="wahlzeile"><input type="checkbox" name="lektion" value="${esc(l.id)}" ${p.lektionen.includes(l.id) ? 'checked' : ''}><span>${esc(l.titel)}</span></label>`).join('')}</fieldset>
    <p class="meldung" role="alert"></p><button class="haupt">Speichern</button>${neu ? '' : '<button type="button" class="leise" data-tu="loeschen">Kind entfernen</button>'}</form>${erstes ? '<p>Gibt es schon einen Lernstand?</p><button class="leise" data-tu="einspielen">Sicherung einspielen</button>' : ''}</main>`, {
    einspielen: () => dateiWaehlen(async inhalt => {
      const text = await store.einspielen(inhalt);
      if (!store.alle('profil').length) throw new Error('In dieser Sicherung ist kein Kind angelegt.');
      danach(); return text;
    }),
    zurueck: danach,
    loeschen: k => nochmal(k, 'Wirklich entfernen?', () => versuche(async () => { await store.elternSpeichern(token, 'profil', p.id, p, true); danach(); })),
    sichern: () => versuche(async () => {
      if (!wert('name')) throw new Error('Bitte einen Namen eintragen.');
      const an = [...app.querySelectorAll('[name=lektion]:checked')].map(x => x.value);
      await store.elternSpeichern(token, 'profil', p.id, { ...p, name: wert('name'), modus: app.querySelector('[name=modus]:checked').value, lektionen: an });
      danach();
    }),
  }, { klasse: 'papier' });
}

// ---------- Sicherung ----------
async function sicherungSpeichern() {
  const datei = new File([store.sicherungsText()], `vokabelpferd-sicherung-${new Date().toLocaleDateString('sv')}.json`, { type: 'application/json' });
  // Auf iPhone und iPad öffnet sich das Teilen-Menü, dort gibt es „In Dateien sichern“.
  if (navigator.maxTouchPoints > 0 && navigator.canShare?.({ files: [datei] })) {
    try { await navigator.share({ files: [datei] }); } catch (e) {
      if (e.name === 'AbortError') return false;
      throw new Error('Die Sicherung ließ sich nicht speichern. Bitte noch einmal versuchen.');
    }
  } else {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(datei); a.download = datei.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
  }
  await store.sicherungGemerkt();
  return true;
}
function dateiWaehlen(tun) {
  const f = document.createElement('input');
  f.type = 'file'; f.accept = '.json,application/json'; f.hidden = true;
  f.onchange = () => versuche(async () => { const d = f.files[0]; f.remove(); if (d) meldung(await tun(await d.text())); });
  f.oncancel = () => f.remove();
  document.body.append(f); f.click();
}
function sicherung(text = '') {
  const s = store.letzteSicherung;
  seite('sicherung', `<p>Pferde und Lernstände liegen nur auf diesem Gerät. Wird das Symbol vom Home-Bildschirm gelöscht, sind sie weg. Speichere deshalb ab und zu eine Sicherung.</p>
    <button class="haupt" data-tu="speichern">Sicherung speichern</button><p class="klein">${s ? `Zuletzt am ${new Date(s).toLocaleDateString('de-DE')}.` : 'Noch keine Sicherung gespeichert.'}</p>
    <button class="leise" data-tu="einspielen">Sicherung einspielen</button><p class="klein">Ergänzt den Stand auf diesem Gerät, auch vom anderen Gerät oder mit der daten.json der DiskStation. Geübtes geht dabei nicht verloren.</p>`, {
    speichern: () => versuche(async () => { if (await sicherungSpeichern()) sicherung('Sicherung gespeichert.'); }),
    einspielen: () => dateiWaehlen(store.einspielen),
  });
  meldung(text);
}
function pinVergessen() {
  zeige(`${kopf('PIN vergessen')}<main class="liste schmal"><p>So legst du eine neue PIN fest, ohne dass Pferd und Lernstand verloren gehen:</p>
    <ol class="schritte"><li>Hier eine Sicherung speichern.</li><li>Das Symbol vom Home-Bildschirm löschen und die Seite in Safari neu hinzufügen.</li><li>Eine neue PIN festlegen und die Sicherung einspielen.</li></ol>
    <button class="haupt" data-tu="speichern">Sicherung speichern</button><p class="meldung" role="alert"></p></main>`, {
    zurueck: () => anmelden(),
    speichern: () => versuche(async () => { if (await sicherungSpeichern()) meldung('Sicherung gespeichert.'); }),
  }, { klasse: 'papier' });
}

// ---------- PIN ----------
function pin() {
  seite('pin', `<form data-sende="los">${pinFeld('neu', 'Neue PIN, 4 bis 8 Ziffern')}${pinFeld('neu2', 'Neue PIN wiederholen')}<button class="haupt">PIN ändern</button></form>`, {
    los: () => versuche(async () => {
      if (wert('neu') !== wert('neu2')) throw new Error('Die beiden PINs sind verschieden.');
      token = (await store.rufe('pin', { pin: wert('neu'), token })).token;
      pin(); meldung('Die neue PIN gilt ab sofort.');
    }),
  });
}

return { get elternStart() { return elternStart; }, get einrichten() { return einrichten; } };
})();
// ===== main =====
$.main = (() => {
const store = $.store;
const L = $.lernen;
const { pferdBild, kleinesBild, FELLE, LADEN, FUTTER } = $.pferd;
const { zeige, esc, sprich, sprichBuchstabe, buchstabiere, bild, kannSprechen, Z, kopf, app } = $.ui;
const { elternStart, einrichten } = $.eltern;

let profilId = null, bildschirm = '', neuLaden = false;
const merke = (k, v) => { try { v === undefined || localStorage.setItem(k, v); return localStorage.getItem(k); } catch { return null; } };

// ---------- Daten eines Kindes ----------
const profil = () => store.hole(profilId);
const pferdVon = id => store.hole('pferd-' + id);
const runden = (id = profilId) => store.alle('runde').filter(r => r.profil === id);
const kaeufe = (id = profilId) => store.alle('kauf').filter(k => k.profil === id);
const hufeisen = () => Math.max(0, runden().reduce((s, r) => s + r.muenzen, 0) - kaeufe().reduce((s, k) => s + k.preis, 0));
const lektionen = () => store.alle('lektion').filter(l => profil().lektionen.includes(l.id)).sort((a, b) => a.titel.localeCompare(b.titel, 'de', { numeric: true }));
const alleWoerter = () => lektionen().flatMap(l => l.themen.flatMap(t => t.woerter.map(w => ({ ...w, thema: t.id, lektion: l.id }))));
const kaufen = (ding, preis) => store.lege('kauf', 'k-' + store.neueId(), { profil: profilId, ding, preis, zeit: Date.now() });

function freundschaft() {
  const n = runden().filter(r => r.fertig).length;
  return [[50, 'Herzenspferd'], [25, 'Beste Freunde'], [10, 'Gute Freunde'], [3, 'Freunde'], [0, 'Ihr lernt euch kennen']].find(s => n >= s[0])[1];
}

// ---------- Einstieg ----------
function weiter() {
  const ps = store.alle('profil');
  if (!ps.length) { bildschirm = 'einrichten'; return einrichten(weiter); }
  if (!profil()) profilId = ps.length === 1 ? ps[0].id : null;
  if (!profil()) return werUebt();
  if (!pferdVon(profilId)) return pferdAussuchen();
  stall();
}

function werUebt() {
  bildschirm = 'wer';
  const ps = store.alle('profil').sort((a, b) => a.name.localeCompare(b.name));
  zeige(`<main class="mitte"><h1>Wer besucht heute sein Pferd?</h1><div class="kinder">${ps.map(p => {
    const pf = pferdVon(p.id);
    return `<button class="kind" data-tu="nimm" data-x="${esc(p.id)}">${pferdBild(pf || {})}<b>${esc(p.name)}</b><small>${pf ? esc(pf.name) : 'Noch kein Pferd'}</small></button>`;
  }).join('')}</div><button class="leise" data-tu="eltern">${Z.schloss} Für Eltern</button></main>`,
  { nimm: (_, id) => { profilId = id; merke('vokabelpferd-profil', id); weiter(); }, eltern }, { klasse: 'wiese' });
}
const eltern = () => { bildschirm = 'eltern'; elternStart(() => { bildschirm = ''; if (store.alle('profil').length > 1) profilId = null; weiter(); }); };

function pferdAussuchen() {
  bildschirm = 'aussuchen';
  let fell = 'fuchs', name = '';
  const malen = () => {
    zeige(`<header class="oben"><button class="pille" data-tu="wechsel">${esc(profil().name)}</button><button class="pille" data-tu="eltern">${Z.schloss} Für Eltern</button></header><main class="mitte aussuchen"><h1>Hallo ${esc(profil().name)}! Such dir dein Pferd aus.</h1>
      <div class="rahmen"><div class="gross">${pferdBild({ fell, stimmung: 'strahlend' })}</div></div>
      <div class="felle">${Object.entries(FELLE).map(([k, f]) => `<button data-tu="fell" data-x="${k}" aria-pressed="${k === fell}"><i style="background:linear-gradient(135deg,${f.fell} 55%,${f.maehne} 55%)"></i>${f.name}</button>`).join('')}</div>
      <form data-sende="fertig"><label>Wie soll es heißen?<input id="pname" maxlength="16" autocomplete="off" value="${esc(name)}"></label><button class="haupt">Das ist mein Pferd</button></form></main>`, {
      wechsel: werUebt, eltern,
      fell: (_, f) => { name = document.getElementById('pname').value; fell = f; malen(); },
      fertig: () => {
        name = document.getElementById('pname').value.trim();
        if (!name) return document.getElementById('pname').focus();
        store.lege('pferd', 'pferd-' + profilId, { name, fell, traegt: {} });
        stall();
      },
    }, { klasse: 'papier' });
  };
  malen();
}

// ---------- Beim Pferd ----------
const wochentage = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
function woche(tage) {
  const heute = L.tagNr();
  return `<ol class="woche" aria-label="Die letzten sieben Tage">${[6, 5, 4, 3, 2, 1, 0].map(n => {
    const t = heute - n;
    return `<li class="${tage.has(t) ? 'da' : ''} ${n ? '' : 'heute'}">${Z.hufeisen}<small>${wochentage[new Date(t * 864e5).getUTCDay()]}</small></li>`;
  }).join('')}</ol>`;
}
function gruss(name, st, tage) {
  if (!tage.size) return `${name} ist neu hier und freut sich auf dich.`;
  return { strahlend: `${name} strahlt. Du warst heute schon da!`, froh: `${name} freut sich auf dich.`,
    traurig: `${name} hat dich vermisst. Nach einer Runde strahlt ${name} wieder.` }[st];
}
function stall() {
  if (neuLaden) return location.reload();
  bildschirm = 'stall';
  const p = pferdVon(profilId), tage = L.geuebteTage(runden()), st = L.stimmung(tage), n = esc(p.name);
  zeige(`<header class="oben"><button class="pille" data-tu="wechsel">${esc(profil().name)}</button><span class="pille" id="geld" aria-label="Hufeisen">${Z.hufeisen}<b>${hufeisen()}</b></span></header>
    <div class="platz"><div class="schild"><h1>${n}</h1><small>${freundschaft()}</small></div>
      <div class="gross" id="pferd">${pferdBild({ ...p, stimmung: st })}</div></div>
    <section class="tafel"><p id="gruss" aria-live="polite">${gruss(n, st, tage)}</p>${woche(tage)}
      <button class="haupt" data-tu="ueben">${tage.has(L.tagNr()) ? 'Noch eine Runde üben' : 'Englisch üben'}</button>
      <nav><button data-tu="futter">${kleinesBild('karotte')}Füttern</button><button data-tu="striegeln">${kleinesBild('buerste')}Striegeln</button><button data-tu="laden">${Z.laden}Ausstatten</button><button data-tu="themen">${Z.themen}Themen</button></nav></section>`, {
    ueben: () => runde(alleWoerter()), futter: fuettern, striegeln, laden, themen, wechsel: werUebt,
  }, { klasse: 'wiese stall' });
}

const pause = ms => new Promise(f => setTimeout(f, ms));
function herzen(n = 6) {
  const box = document.getElementById('pferd');
  for (let i = 0; i < n; i++) {
    const h = document.createElement('i');
    h.className = 'herz'; h.textContent = '♥';
    h.style.cssText = `left:${50 + Math.random() * 40}%;top:${10 + Math.random() * 25}%;animation-delay:${i * .12}s`;
    box?.append(h); setTimeout(() => h.remove(), 2200);
  }
}
const sage = t => { const g = document.getElementById('gruss'); if (g) g.textContent = t; };

function fuettern() {
  const nav = app.querySelector('nav'), geld = hufeisen();
  nav.innerHTML = FUTTER.map(f => `<button data-tu="gib" data-x="${f.id}" ${geld < f.preis ? 'disabled' : ''}>${kleinesBild(f.id)}${f.name}<small>${Z.hufeisen}${f.preis}</small></button>`).join('') + `<button data-tu="fertig">${Z.haken}Fertig</button>`;
  sage(geld < FUTTER[0].preis ? 'Beim Üben verdienst du Hufeisen für Futter.' : 'Was möchtest du füttern?');
  // Handlungen des Stalls bleiben aktiv, hier kommen zwei dazu.
  nav.onclick = async e => {
    const k = e.target.closest('button'); if (!k || k.disabled) return;
    if (k.dataset.tu === 'fertig') return stall();
    const f = FUTTER.find(x => x.id === k.dataset.x);
    kaufen('futter-' + f.id, f.preis);
    nav.querySelectorAll('button').forEach(b => { b.disabled = true; });
    document.querySelector('#geld b').textContent = hufeisen();
    const box = document.getElementById('pferd');
    box.insertAdjacentHTML('beforeend', `<span class="happen">${kleinesBild(f.id)}</span>`);
    box.classList.add('frisst');
    await pause(1900);
    if (bildschirm !== 'stall' || !box.isConnected) return;
    box.classList.remove('frisst'); box.querySelector('.happen')?.remove(); herzen();
    fuettern(); sage(`${pferdVon(profilId).name} hat es geschmeckt!`);
  };
}
async function striegeln(k) {
  const box = document.getElementById('pferd');
  k.disabled = true;
  box.insertAdjacentHTML('beforeend', `<span class="striegel">${kleinesBild('buerste')}</span>`);
  for (let i = 0; i < 7; i++) setTimeout(() => {
    const s = document.createElement('i'); s.className = 'glanz'; s.textContent = '✦';
    s.style.cssText = `left:${22 + Math.random() * 48}%;top:${42 + Math.random() * 24}%`; box.append(s); setTimeout(() => s.remove(), 1200);
  }, i * 260);
  await pause(2200);
  if (!box.isConnected) return;
  box.querySelector('.striegel')?.remove(); k.disabled = false; herzen(4);
  sage(`Das Fell von ${pferdVon(profilId).name} glänzt.`);
}

function laden() {
  bildschirm = 'laden';
  const p = pferdVon(profilId), hat = new Set(kaeufe().map(k => k.ding)), geld = hufeisen();
  zeige(`${kopf('Ausstatten', `<span class="pille">${Z.hufeisen}<b>${geld}</b></span>`)}
    <main class="laden"><div class="rahmen"><div class="gross">${pferdBild({ ...p, stimmung: 'froh' })}</div></div><div class="regal">${LADEN.map(d => {
      const an = p.traegt[d.platz] === d.id, da = hat.has(d.id);
      return `<button data-tu="ding" data-x="${d.id}" class="${an ? 'an' : da ? 'da' : ''}" ${!da && geld < d.preis ? 'disabled' : ''}>${kleinesBild(d.id)}<b>${d.name}</b><small>${an ? 'Angezogen' : da ? 'Anziehen' : `${Z.hufeisen}${d.preis}`}</small></button>`;
    }).join('')}</div></main>`, {
    zurueck: stall,
    ding: (_, id) => {
      const d = LADEN.find(x => x.id === id), traegt = { ...p.traegt };
      if (!hat.has(id)) kaufen(id, d.preis);
      if (traegt[d.platz] === id) delete traegt[d.platz]; else traegt[d.platz] = id;
      store.lege('pferd', 'pferd-' + profilId, { ...p, traegt });
      laden();
    },
  }, { klasse: 'papier' });
}

// ---------- Themen und Alphabet ----------
function themen() {
  bildschirm = 'themen';
  const st = L.wortStaende(runden(), profil().modus);
  zeige(`${kopf('Themen')}<main class="liste">${lektionen().map(l => `<h2>${esc(l.titel)}</h2><div class="karten">${l.themen.filter(t => t.woerter.length).map(t => {
    const gut = t.woerter.filter(w => (st[w.id]?.fach || 0) >= 3).length;
    return `<button class="thema" data-tu="thema" data-x="${esc(l.id)}|${esc(t.id)}">${bild(t.woerter[0])}<span><b>${esc(t.titel)}</b><small>${gut} von ${t.woerter.length} geschafft</small><i class="balken"><i style="width:${gut / t.woerter.length * 100}%"></i></i></span></button>`;
  }).join('')}${l.abc ? `<button class="thema" data-tu="abc" data-x="${esc(l.id)}"><span class="bild zahl">Aa</span><span><b>Alphabet</b><small>Antippen und anhören</small></span></button>` : ''}${profil().modus === 'schreiben' && l.themen.some(t => t.woerter.length) ? `<button class="thema" data-tu="diktat" data-x="${esc(l.id)}"><span class="bild">${Z.ohr}</span><span><b>Buchstabieren</b><small>Hör die Buchstaben und schreib das Wort</small></span></button>` : ''}</div>`).join('') || '<p>Hier ist noch keine Lektion freigeschaltet.</p>'}</main>`, {
    zurueck: stall,
    thema: (_, x) => { const [l, t] = x.split('|'); runde(alleWoerter().filter(w => w.lektion === l && w.thema === t), true); },
    diktat: (_, id) => runde(alleWoerter().filter(w => w.lektion === id), true, true),
    abc: (_, id) => zeige(`${kopf('Alphabet')}<main class="abc">${Object.entries(store.hole(id).abc).map(([b, laut]) => `<button data-tu="sag" data-x="${esc(b)}"><b>${esc(b)}${esc(b.toLowerCase())}</b><small>[${esc(laut)}]</small></button>`).join('')}</main>`,
      { zurueck: themen, sag: (_, b) => sprichBuchstabe(b) }, { klasse: 'papier' }),
  }, { klasse: 'papier' });
}

// ---------- Eine Übungsrunde ----------
const LOB = ['Super!', 'Genau!', 'Richtig!', 'Prima!', 'Klasse!', 'Stark!'];
function runde(woerter, frei = false, diktat = false) {
  const modus = profil().modus, vorher = L.wortStaende(runden(), modus);
  let rest = diktat ? L.diktatPlanen(woerter, runden()) : L.rundePlanen(woerter, vorher, { modus, frei });
  if (!rest.length) return sage('Für heute ist alles geübt. Unter „Themen“ kannst du trotzdem weitermachen.');
  bildschirm = 'runde';
  const id = 'r-' + store.neueId(), patzer = {};
  const satz = { profil: profilId, tag: L.tagNr(), start: Date.now(), sek: 0, fertig: false, muenzen: 0, antworten: [] };
  let erledigt = 0, zuletzt = Date.now(), timer = null, sperre = false;

  const merken = (a, ok, muenzen) => {
    const jetzt = Date.now();
    satz.sek += Math.min(60, (jetzt - zuletzt) / 1000); zuletzt = jetzt;
    satz.antworten.push([a.wort.id, a.art, ok ? 1 : 0]); satz.muenzen += muenzen;
    store.lege('runde', id, { ...satz, sek: Math.round(satz.sek), antworten: [...satz.antworten] });
  };
  const abbrechen = () => { clearTimeout(timer); stall(); };
  const rahmen = inhalt => `<header class="kopf"><button class="rund" data-tu="ende" aria-label="Runde beenden">${Z.zu}</button><div class="weg" role="progressbar" aria-label="Fortschritt" aria-valuenow="${erledigt}" aria-valuemax="${erledigt + rest.length + 1}"><i style="width:${erledigt / (erledigt + rest.length + 1) * 100}%"></i>${kleinesBild('karotte')}</div><span class="pille">${Z.hufeisen}<b>${satz.muenzen}</b></span></header><main class="aufgabe">${inhalt}</main>`;
  const tonKnopf = '<button class="rund ton" data-tu="ton" aria-label="Anhören">' + Z.ton + '</button>';

  function naechste() {
    clearTimeout(timer); sperre = false;
    const a = rest.shift();
    if (!a) return geschafft();
    ({ k: kennenlernen, b: auswahl, h: auswahl, l: legen, s: schreiben, d: schreiben })[a.art](a);
  }
  function gut(a, muenzen, box) {
    merken(a, true, muenzen); erledigt++; sperre = true;
    sprich(a.wort.en);
    box.innerHTML = `<p class="lob">${LOB[Math.floor(Math.random() * LOB.length)]}</p>`;
    timer = setTimeout(naechste, 1500);
  }
  function daneben(a) {
    merken(a, false, 0); erledigt++;
    patzer[a.wort.id] = (patzer[a.wort.id] || 0) + 1;
    rest = L.nachPatzer(rest, a, modus, patzer[a.wort.id] - 1);
    sprich(a.wort.en, true);
  }

  function kennenlernen(a) {
    const w = a.wort;
    zeige(rahmen(`<p class="was">Neues Wort</p><div class="karte">${bild(w)}<strong lang="en">${esc(w.en)}</strong><span>${esc(w.de)}</span>${tonKnopf}</div><button class="haupt" data-tu="weiter">Weiter</button>`),
      { ende: abbrechen, ton: () => sprich(w.en, true), weiter: () => { merken(a, true, 0); erledigt++; naechste(); } },
      { klasse: 'papier', taste: e => { if (e.key === 'Enter') { e.preventDefault(); app.querySelector('.haupt').click(); } } });
    sprich(w.en);
  }

  function auswahl(a) {
    const w = a.wort, hoeren = a.art === 'h' && kannSprechen(w.en);
    const alle = alleWoerter(), gleich = x => x.id !== w.id && x.de !== w.de && x.en !== w.en;
    const andere = [...L.mischen(alle.filter(x => gleich(x) && x.thema === w.thema && x.lektion === w.lektion)), ...L.mischen(alle.filter(x => gleich(x) && x.thema !== w.thema))].slice(0, 3);
    const wahl = L.mischen([w, ...andere]);
    zeige(rahmen(`<p class="was">${hoeren ? 'Hör zu. Was ist das?' : 'Was bedeutet das?'}</p><div class="frage">${hoeren ? '' : `<strong lang="en">${esc(w.en)}</strong>`}${tonKnopf}</div>
      <div class="wahl">${wahl.map((x, i) => `<button data-tu="nimm" data-x="${i}">${bild(x)}<span>${esc(x.de)}</span></button>`).join('')}</div><div class="fuss" aria-live="polite"></div>`), {
      ende: abbrechen, ton: () => sprich(w.en, true), weiter: naechste,
      nimm: (k, i) => {
        if (sperre) return; sperre = true;
        const fuss = app.querySelector('.fuss'), knoepfe = app.querySelectorAll('.wahl button');
        knoepfe.forEach((b, j) => b.classList.add(wahl[j] === w ? 'richtig' : 'blass'));
        if (wahl[i] === w) return gut(a, 2, fuss);
        daneben(a);
        fuss.innerHTML = `<p class="hilfe"><b lang="en">${esc(w.en)}</b> heißt <b>${esc(w.de)}</b>.</p><button class="haupt" data-tu="weiter">Weiter</button>`;
      },
    }, { klasse: 'papier' });
    sprich(w.en);
  }

  const vorlage = (w, was) => `<p class="was">${was}</p><div class="vorlage">${bild(w)}<span>${esc(w.de)}</span>${tonKnopf}</div>`;

  function legen(a) {
    const w = a.wort, wortteile = w.en.split(' ');
    const lang = w.en.length > 11;
    const stuecke = wortteile.map(t => {
      if (!lang) return [...t];
      const s = t.match(/.{1,3}/gu); if (s.length > 1 && s.at(-1).length === 1) s[s.length - 2] += s.pop(); return s;
    });
    const ziel = stuecke.flat();
    let topf = L.mischen(ziel.map((t, i) => ({ t, i })));
    if (ziel.length > 1 && topf.every((x, i) => x.t === ziel[i])) topf.reverse();
    const gelegt = [];
    const malen = () => {
      let n = 0;
      app.querySelector('.reihe').innerHTML = stuecke.map(t => `<span>${t.map(() => { const x = gelegt[n++]; return `<i class="${x ? 'voll' : ''}">${x ? esc(x.t) : ''}</i>`; }).join('')}</span>`).join('');
      app.querySelectorAll('.steine button').forEach(b => { b.disabled = gelegt.some(g => g.i === +b.dataset.x); });
      app.querySelector('[data-tu=zuruecknehmen]').disabled = !gelegt.length;
    };
    zeige(rahmen(`${vorlage(w, 'Setz das Wort zusammen')}<div class="reihe" lang="en"></div><div class="fuss" aria-live="polite"></div>
      <div class="steine">${topf.map(x => `<button data-tu="stein" data-x="${x.i}">${esc(x.t)}</button>`).join('')}</div><button class="leise" data-tu="zuruecknehmen">${Z.loeschen} Zurücknehmen</button>`), {
      ende: abbrechen, ton: () => sprich(w.en, true), weiter: naechste,
      zuruecknehmen: () => { if (!sperre) { gelegt.pop(); malen(); } },
      stein: (_, i) => {
        if (sperre) return;
        gelegt.push(topf.find(x => x.i === +i)); malen();
        if (gelegt.length < ziel.length) return;
        sperre = true;
        const fuss = app.querySelector('.fuss');
        app.querySelector('.steine').hidden = true; app.querySelector('[data-tu=zuruecknehmen]').hidden = true;
        if (gelegt.every((g, j) => g.t === ziel[j])) { app.querySelector('.reihe').classList.add('richtig'); return gut(a, 2, fuss); }
        daneben(a);
        fuss.innerHTML = `<p class="hilfe">So gehört es zusammen:</p><p class="loesung" lang="en">${esc(w.en)}</p><button class="haupt" data-tu="weiter">Weiter</button>`;
      },
    }, { klasse: 'papier' });
    malen();
  }

  function schreiben(a) {
    const w = a.wort, ansage = a.art === 'd';
    let text = '', gross = false, abschreiben = false;
    const sonder = [...new Set([...w.en.toLowerCase()].filter(c => !/[a-z ]/.test(c)))];
    const reihen = ['qwertzuiop', 'asdfghjkl', 'yxcvbnm'];
    const malen = () => {
      app.querySelector('.feld').innerHTML = `${esc(text).replace(/ /g, '&nbsp;')}<i></i>`;
      app.querySelector('.tasten').classList.toggle('gross', gross);
      app.querySelector('[data-x=gross]').setAttribute('aria-pressed', gross);
      app.querySelector('[data-tu=pruefen]').disabled = !text.trim();
    };
    const tippe = c => {
      if (sperre) return;
      if (c === 'weg') text = text.slice(0, -1);
      else if (c === 'gross') { gross = !gross; return malen(); }
      else if (text.length < 40) { text += gross ? c.toUpperCase() : c; gross = false; }
      malen();
    };
    // Buchstabieren: ein Punkt je Buchstabe, der gerade gesprochene leuchtet.
    const punkte = `<div class="punkte" aria-hidden="true">${w.en.split(' ').map(t => `<span>${'<i></i>'.repeat([...t].length)}</span>`).join('')}</div>`;
    const buchstabieren = pause => buchstabiere(w.en, pause, i => app.querySelectorAll('.punkte i').forEach((p, j) => { p.className = j === i ? 'jetzt' : i < 0 || j < i ? 'war' : ''; }));
    const aufdecken = () => { if (ansage) app.querySelector('.ansage').outerHTML = `<div class="vorlage">${bild(w)}<span>${esc(w.de)}</span>${tonKnopf}</div>`; };
    const zeigLoesung = r => {
      abschreiben = true; text = ''; malen();
      app.querySelector('.fuss').innerHTML = `<p class="hilfe">${r.nurGross ? 'Fast! Dieses Wort schreibt man im Englischen groß.' : 'So wird es geschrieben. Schreib es einmal ab:'}</p><p class="loesung" lang="en">${r.teile.map(([c, da]) => `<span class="${da || c === ' ' ? '' : 'neu'}">${esc(c)}</span>`).join('')}</p>`;
      app.querySelector('.zeig').hidden = true;
    };
    const pruefen = () => {
      if (sperre || !text.trim()) return;
      const r = L.pruefe(text, w.en), fuss = app.querySelector('.fuss');
      // Ob ein Buchstabe groß ist, sagt die App beim Buchstabieren nicht. Es zählt deshalb nicht.
      if (ansage && !abschreiben && r.nurGross) { r.ok = true; text = w.en; malen(); }
      if (abschreiben) {
        if (!r.ok) return zeigLoesung(r);
        satz.muenzen += 1; sperre = true; sprich(w.en);
        store.lege('runde', id, { ...satz, sek: Math.round(satz.sek), antworten: [...satz.antworten] });
        fuss.innerHTML = '<p class="lob">Genau so!</p>';
        timer = setTimeout(naechste, 1300);
        return;
      }
      if (r.ok) { app.querySelector('.feld').classList.add('richtig'); aufdecken(); return gut(a, 3, fuss); }
      daneben(a); aufdecken(); zeigLoesung(r);
    };
    const knopf = c => `<button data-tu="taste" data-x="${esc(c)}">${esc(c)}</button>`;
    zeige(rahmen(`${ansage ? `<p class="was">Hör zu und schreib die Buchstaben${w.en.includes(' ') ? `. Es sind ${w.en.split(' ').length} Wörter` : ''}</p><div class="ansage">${punkte}<div><button data-tu="nochmal">${Z.ton}Noch einmal</button><button data-tu="langsam">${Z.ton}Langsamer</button></div></div>` : vorlage(w, 'Schreib es auf Englisch')}<div class="feld" lang="en" role="textbox" aria-label="Deine Antwort"></div><div class="fuss" aria-live="polite"></div>
      <button class="leise zeig" data-tu="zeig">Zeig mir das Wort</button>
      <div class="tasten"><div>${[...reihen[0]].map(knopf).join('')}</div><div>${[...reihen[1]].map(knopf).join('')}</div>
      <div><button data-tu="taste" data-x="gross" class="breit" aria-label="Großbuchstabe" aria-pressed="false">${Z.gross}</button>${[...reihen[2]].map(knopf).join('')}<button data-tu="taste" data-x="weg" class="breit" aria-label="Löschen">${Z.loeschen}</button></div>
      <div>${sonder.map(knopf).join('')}<button data-tu="taste" data-x=" " class="leer">Leerzeichen</button><button class="haupt" data-tu="pruefen">Fertig</button></div></div>`), {
      ende: abbrechen, ton: () => sprich(w.en, true), taste: (_, c) => tippe(c), pruefen,
      nochmal: () => buchstabieren(350), langsam: () => buchstabieren(1300),
      zeig: () => { if (!sperre) { daneben(a); aufdecken(); zeigLoesung({ teile: L.vergleich(text, w.en) }); } },
    }, {
      klasse: 'papier tippen',
      taste: e => {
        if (e.key === 'Enter') { e.preventDefault(); pruefen(); }
        else if (e.key === 'Backspace') { e.preventDefault(); tippe('weg'); }
        else if (e.key.length === 1) { e.preventDefault(); const g = gross; gross = false; tippe(g ? e.key.toUpperCase() : e.key); }
      },
    });
    malen();
    if (ansage) buchstabieren(350);
  }

  function geschafft() {
    satz.fertig = true; satz.muenzen += 10;
    store.lege('runde', id, { ...satz, sek: Math.round(satz.sek), antworten: [...satz.antworten] });
    bildschirm = 'fertig';
    const nachher = L.wortStaende(runden(), modus), p = pferdVon(profilId);
    const neu = diktat ? woerter.filter(w => satz.antworten.find(x => x[0] === w.id)?.[2]) : woerter.filter(w => (nachher[w.id]?.fach || 0) >= 3 && (vorher[w.id]?.fach || 0) < 3);
    zeige(`<main class="mitte fertig"><h1>Runde geschafft!</h1><div class="rahmen"><div class="gross" id="pferd">${pferdBild({ ...p, stimmung: 'strahlend' })}</div></div>
      <p class="verdient">${Z.hufeisen}<b>+${satz.muenzen}</b> Hufeisen</p>
      ${neu.length ? `<p>${diktat ? 'Diese Wörter hast du aus Buchstaben herausgehört' : modus === 'bild' ? 'Diese Wörter kennst du jetzt' : 'Diese Wörter kannst du jetzt schreiben'}:</p><ul class="woerter" lang="en">${neu.map(w => `<li>${esc(w.en)}</li>`).join('')}</ul>` : ''}
      <button class="haupt" data-tu="stall">Zu ${esc(p.name)}</button><button class="leise" data-tu="mehr">Noch eine Runde</button></main>`,
    { stall, mehr: () => { stall(); if (!neuLaden) diktat ? runde(woerter, true, true) : runde(alleWoerter()); } }, { klasse: 'papier' });
    herzen(10);
  }
  naechste();
}

// ---------- Start ----------
async function los() {
  app.innerHTML = '<main class="mitte"><p>Das Pferd wird gesattelt …</p></main>';
  await store.start();
  profilId = merke('vokabelpferd-profil');
  store.beiAenderung(geaendert => {
    if (!geaendert) return;
    if (bildschirm === 'einrichten' && !store.alle('profil').length) return;
    if (['stall', 'wer', 'einrichten'].includes(bildschirm) && !app.querySelector('.frisst,[data-tu=gib]')) weiter();
  });
  weiter();
  if ('serviceWorker' in navigator) {
    const hatte = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hatte) { neuLaden = true; if (['stall', 'wer'].includes(bildschirm)) location.reload(); } });
    navigator.serviceWorker.register('sw.js').catch(e => console.warn('Offline-Speicher nicht verfügbar:', e.message));
  }
}
los();

return {  };
})();
