// Ogni parola: kanji,kana,significato
const N5 = {
"Numeri":"一,いち,uno|二,に,due|三,さん,tre|四,よん,quattro|五,ご,cinque|六,ろく,sei|七,なな,sette|八,はち,otto|九,きゅう,nove|十,じゅう,dieci|百,ひゃく,cento|千,せん,mille|一万,いちまん,diecimila",
"Calendario":"今日,きょう,oggi|明日,あした,domani|昨日,きのう,ieri|毎日,まいにち,ogni giorno|今年,ことし,quest'anno|来年,らいねん,l'anno prossimo|月曜日,げつようび,lunedì|金曜日,きんようび,venerdì|日曜日,にちようび,domenica|誕生日,たんじょうび,compleanno",
"Ora e momenti":"朝,あさ,mattina|昼,ひる,mezzogiorno|夜,よる,notte|今,いま,adesso|午前,ごぜん,prima di mezzogiorno|午後,ごご,pomeriggio|時間,じかん,tempo|毎朝,まいあさ,ogni mattina|今晩,こんばん,stasera|半,はん,mezza",
"Colori":"赤,あか,rosso|青,あお,blu|白,しろ,bianco|黒,くろ,nero|黄色,きいろ,giallo|緑,みどり,verde|茶色,ちゃいろ,marrone|色,いろ,colore|銀色,ぎんいろ,argento|金色,きんいろ,oro",
"Famiglia":"家族,かぞく,famiglia|父,ちち,mio padre|母,はは,mia madre|兄,あに,fratello maggiore|姉,あね,sorella maggiore|弟,おとうと,fratello minore|妹,いもうと,sorella minore|両親,りょうしん,genitori|子供,こども,bambino|兄弟,きょうだい,fratelli",
"Persone":"人,ひと,persona|男,おとこ,uomo|女,おんな,donna|友達,ともだち,amico|先生,せんせい,insegnante|学生,がくせい,studente|医者,いしゃ,medico|会社員,かいしゃいん,impiegato|大人,おとな,adulto|名前,なまえ,nome",
"Corpo":"頭,あたま,testa|顔,かお,faccia|目,め,occhio|耳,みみ,orecchio|鼻,はな,naso|口,くち,bocca|手,て,mano|足,あし,piede o gamba|歯,は,dente|体,からだ,corpo",
"Casa":"家,いえ,casa|部屋,へや,stanza|台所,だいどころ,cucina|玄関,げんかん,ingresso|窓,まど,finestra|机,つくえ,scrivania|椅子,いす,sedia|庭,にわ,giardino|風呂,ふろ,bagno|本棚,ほんだな,libreria",
"Cibo e bevande":"水,みず,acqua|お茶,おちゃ,tè|牛乳,ぎゅうにゅう,latte|ご飯,ごはん,riso o pasto|肉,にく,carne|魚,さかな,pesce|卵,たまご,uovo|野菜,やさい,verdura|果物,くだもの,frutta|料理,りょうり,cucina o piatto",
"Scuola":"学校,がっこう,scuola|教室,きょうしつ,aula|本,ほん,libro|辞書,じしょ,dizionario|宿題,しゅくだい,compiti|試験,しけん,esame|勉強,べんきょう,studio|紙,かみ,carta|漢字,かんじ,kanji|質問,しつもん,domanda",
"Luoghi":"駅,えき,stazione|病院,びょういん,ospedale|銀行,ぎんこう,banca|図書館,としょかん,biblioteca|公園,こうえん,parco|店,みせ,negozio|郵便局,ゆうびんきょく,posta|映画館,えいがかん,cinema|食堂,しょくどう,mensa|交番,こうばん,posto di polizia",
"Trasporti":"電車,でんしゃ,treno|車,くるま,auto|自転車,じてんしゃ,bicicletta|地下鉄,ちかてつ,metropolitana|飛行機,ひこうき,aereo|船,ふね,nave|切符,きっぷ,biglietto|道,みち,strada|空港,くうこう,aeroporto|自動車,じどうしゃ,automobile",
"Natura e stagioni":"春,はる,primavera|夏,なつ,estate|秋,あき,autunno|冬,ふゆ,inverno|雨,あめ,pioggia|雪,ゆき,neve|風,かぜ,vento|空,そら,cielo|山,やま,montagna|海,うみ,mare",
"Verbi":"行く,いく,andare|来る,くる,venire|食べる,たべる,mangiare|飲む,のむ,bere|見る,みる,guardare|聞く,きく,ascoltare|読む,よむ,leggere|書く,かく,scrivere|話す,はなす,parlare|買う,かう,comprare",
"Aggettivi":"大きい,おおきい,grande|小さい,ちいさい,piccolo|新しい,あたらしい,nuovo|古い,ふるい,vecchio|高い,たかい,alto o caro|安い,やすい,economico|暑い,あつい,caldo|寒い,さむい,freddo|長い,ながい,lungo|短い,みじかい,corto"
};
const SET = Object.fromEntries(Object.entries(N5).map(([n,s]) => [n, s.split("|").map(r => { const [k,a,i] = r.split(","); return {k,a,i}; })]));
// Significati nella lingua scelta
if (colonna !== undefined)
  for (const [n, parole] of Object.entries(SET)) {
    const tradotti = PAROLE[n]?.[colonna + 1].split("|");
    parole.forEach((p, i) => p.i = tradotti?.[i] ?? p.i);
  }
const app = document.getElementById("app");
const scelti = new Set();
let utente = null, ascoltoLibero = true;

// La publishable key è pubblica: la chiave secret non va mai messa qui
const supa = supabase.createClient("https://hhwrokktmmonyqqlatas.supabase.co", "sb_publishable_mOzOUlixVt6uWv3qo8y6BQ_9NcdWsOt");
let fatti = {};   // ultima percentuale di ogni set completato
supa.auth.onAuthStateChange((evento, sessione) => {
  const prima = utente?.id;
  utente = sessione ? {id:sessione.user.id, nome:sessione.user.user_metadata.nome} : null;
  if (utente?.id !== prima) {
    fatti = {};
    setTimeout(caricaRisultati);
  }
});

async function caricaRisultati() {
  if (utente) {
    const {data} = await supa.from("risultati").select("set_nome, percentuale").order("id");
    if (data) fatti = {...Object.fromEntries(data.map(r => [r.set_nome, r.percentuale])), ...fatti};
  }
  if (document.getElementById("titoloHome")) home();
}

function el(tag, props = {}, ...figli) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...figli);
  return e;
}
const btn = (testo, onclick, className = "") => el("button", {type:"button", textContent:testo, onclick, className});
const mostra = (...n) => { app.replaceChildren(...n); scrollTo(0,0); };
const mescola = a => { a = [...a]; for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
function play(p) {
  const b = btn("", () => {
    if (!window.speechSynthesis) return alert(T("Audio non disponibile su questo browser"));
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(p.a);
    u.lang = "ja-JP"; u.rate = .8;
    speechSynthesis.speak(u);
  }, "play");
  b.ariaLabel = T("Ascolta la pronuncia");
  return b;
}

// Il test in corso resta salvato nella scheda, così sopravvive al ricaricamento
const CHIAVE_TEST = "kotoba-test";
const dimenticaTest = () => { try { sessionStorage.removeItem(CHIAVE_TEST); } catch {} };
function salvaTest(domande, n, errori) {
  try {
    sessionStorage.setItem(CHIAVE_TEST, JSON.stringify({d:domande.map(p => p.k), n, ascoltoLibero,
      e:errori.map(({p, scelta}) => [p.k, scelta])}));
  } catch {}
}
async function avvia() {
  let t = null;
  try { t = JSON.parse(sessionStorage.getItem(CHIAVE_TEST)); } catch {}
  if (!t) return home();
  const {data:{session}} = await supa.auth.getSession();
  if (session) utente = {id:session.user.id, nome:session.user.user_metadata.nome};
  const perKanji = new Map(Object.values(SET).flat().map(p => [p.k, p]));
  const domande = t.d.map(k => perKanji.get(k));
  if (domande.includes(undefined)) return home();
  ascoltoLibero = t.ascoltoLibero;
  test(domande, t.n, t.e.map(([k, scelta]) => ({p:perKanji.get(k), scelta})));
}

function home() {
  dimenticaTest();
  const parole = () => [...scelti].flatMap(n => SET[n]);
  const vai = btn("", () => test(mescola(parole())), "primario");
  const aggiorna = () => { vai.textContent = T("Inizia il test ({0} parole)", parole().length); vai.disabled = !scelti.size; };
  const lista = el("div", {className:"lista"}, ...Object.keys(SET).map(n => {
    const b = btn(`${nomeSet(n)} (${SET[n].length})`, () => {
      scelti.has(n) ? scelti.delete(n) : scelti.add(n);
      b.ariaPressed = scelti.has(n); aggiorna();
    });
    b.ariaPressed = scelti.has(n);
    b.classList.add("set");
    if (n in fatti) {
      b.classList.add("fatto");
      b.append(el("span", {className:"percentuale", textContent:`✓ ${fatti[n]}%`}));
    }
    return b;
  }));
  const check = el("input", {type:"checkbox", checked:ascoltoLibero, onchange:() => ascoltoLibero = check.checked});
  aggiorna();
  mostra(el("h1", {id:"titoloHome", textContent:T("Scegli i set")}),
    el("div", {className:"livelli"}, ...["N5","N4","N3","N2","N1"].map(l => el("button", {textContent:l, disabled:l !== "N5", className:l === "N5" ? "primario" : ""}))),
    lista, el("p", {}, check, T(" Audio disponibile prima di rispondere")), vai);
}

// Parole giapponesi vere, usate solo come risposte sbagliate
const SIMILI = ("かっこう がっき がくねん がくし ぎんか いき えび えき かき かぎ びよういん びょうき びょうしつ しょかん たいしかん びじゅつかん りょかん "+
"こうばい こうかん こうこう くうこう こうえい こうじょう ゆうき ゆき ゆめ あき あさ あし あめ いか いけ いす いし いと いぬ うみ うた うし おか おと "+
"かお かぜ かみ かめ かわ くつ くに くも こえ こい さけ さる しお しか しま すし そら たこ たな つき つくえ とり なつ なし にわ ねこ はこ はし はな はる "+
"ひる ふね ふゆ へや ほし まち まど みせ みち みみ むし むら もり やま ゆか よる ちゅうもん せんもん しつれい しゅくはく きょうし きょうかい きょねん "+
"きんじょ ぎゅうにく しょくじ じしん じてん じどう でんわ でんき てんき げんき げんかん せんしゅう せんたく りょこう りゅうがく しけい しげん "+
"べんごし べんとう おちば おじさん おじいさん おばさん おばあさん ようび ようじ きっと きって きいて いって いっぱい いっぽん さっか ざっし しゅじん しゅじゅつ").split(" ");

function somiglianza(x, y) {
  const uguali = [...x].filter((ch, i) => ch === y[i]).length;
  const comuni = [...x].filter(ch => y.includes(ch)).length;
  // tenten e kana piccoli contano come quasi uguali
  const base = t => t.normalize("NFD").replace(/[\u3099\u309a]/g, "").replace(/[ゃゅょっ]/g, c => ({"ゃ":"や","ゅ":"ゆ","ょ":"よ","っ":"つ"})[c]);
  const suono = [...base(x)].filter(ch => base(y).includes(ch)).length;
  return uguali * 2 + comuni + suono - Math.abs(x.length - y.length) * 2;
}
function sbagliate(giusta, letture) {
  const tutte = mescola([...new Set([...letture, ...SIMILI])].filter(a => a !== giusta));
  if ([...giusta].length === 1) return tutte.slice(0,3);   // parole cortissime: a caso
  tutte.sort((x, y) => somiglianza(y, giusta) - somiglianza(x, giusta));
  // 3 scelte tra le 4 più simili, per non avere sempre le stesse
  return mescola(tutte.slice(0,4)).slice(0,3);
}

function test(domande, n = 0, errori = []) {
  const tutte = Object.values(SET).flat();
  function domanda() {
    salvaTest(domande, n, errori);
    const p = domande[n];
    const altre = sbagliate(p.a, tutte.map(x => x.a));
    const audio = play(p); audio.disabled = !ascoltoLibero;
    const avanti = btn(T("Avanti"), () => ++n < domande.length ? domanda() : fine(), "primario");
    avanti.hidden = true;
    const opz = el("div", {className:"opzioni"}, ...mescola([p.a, ...altre]).map(a => btn(a, e => {
      for (const b of opz.children) { b.disabled = true; if (b.textContent === p.a) { b.className = "giusta"; b.append(" ✓"); } }
      if (a !== p.a) { e.target.className = "errata"; e.target.append(" ✗"); errori.push({p, scelta:a}); }
      salvaTest(domande, n + 1, errori);
      audio.disabled = false; avanti.hidden = false;
    })));
    const significato = el("p", {className:"significato"});
    significato.setAttribute("role","status");
    const aiuto = btn(T("Aiuto: mostra il significato"), () => { significato.textContent = p.i; aiuto.disabled = true; });
    mostra(el("p", {textContent:T("Domanda {0} di {1}", n+1, domande.length)}), audio, significato,
      el("h1", {className:"kanji", lang:"ja", textContent:p.k}), opz, aiuto, avanti, btn(T("Esci"), home));
  }
  n < domande.length ? domanda() : fine();

  function fine() {
    dimenticaTest();
    const ok = domande.length - errori.length;
    const perc = Math.round(ok / domande.length * 100);
    const esitoSalvataggio = el("p", {className:"no"});
    // Si registra il risultato solo dei set fatti per intero
    const sbagliate = new Set(errori.map(e => e.p));
    const righe = Object.entries(SET)
      .filter(([, parole]) => parole.every(p => domande.includes(p)))
      .map(([set_nome, parole]) => ({set_nome, percentuale:Math.round(parole.filter(p => !sbagliate.has(p)).length / parole.length * 100)}));
    for (const r of righe) fatti[r.set_nome] = r.percentuale;
    if (utente && righe.length) supa.from("risultati").insert(righe).then(({error}) => {
      if (error) esitoSalvataggio.textContent = T("Risultato non salvato: controlla la connessione.");
    });
    mostra(el("h1", {textContent:T("Test completato")}), el("p", {className:"voto", textContent:perc + "%"}),
      el("p", {textContent:T("Esatte: {0}, sbagliate: {1}", ok, errori.length)}), esitoSalvataggio,
      ...errori.map(({p,scelta}) => el("div", {className:"box"},
        el("h2", {lang:"ja", textContent:`${p.k} (${p.i})`}),
        el("span", {className:"no", textContent:"✗ " + scelta}),
        el("span", {className:"si", textContent:"✓ " + p.a}), play(p))),
      ...(errori.length ? [btn(T("Ripeti solo gli errori"), () => test(mescola(errori.map(e => e.p))), "primario")] : []),
      btn(T("Torna ai set"), home));
  }
}

function campo(testo, type) {
  const i = el("input", {type});
  return [el("label", {}, testo, i), i];
}

function finestraChiave(chiave, chiudi) {
  const stato = el("p"); stato.setAttribute("role","status");
  const copia = btn("", async () => {
    try { await navigator.clipboard.writeText(chiave); stato.textContent = T("Chiave copiata"); }
    catch { stato.textContent = T("Copia non riuscita: seleziona la chiave e copiala a mano."); }
  }, "copia");
  copia.ariaLabel = T("Copia la chiave");
  const d = el("dialog", {oncancel:e => e.preventDefault()},
    el("h2", {textContent:T("La tua chiave")}),
    el("div", {className:"riga"}, el("span", {className:"chiave", textContent:chiave}), copia),
    el("p", {textContent:T("Da salvare per effettuare la modifica della password.")}), stato,
    btn(T("Ho capito"), () => { d.close(); d.remove(); chiudi(); }, "primario"));
  document.body.append(d);
  d.showModal();
}

function messaggio() {
  const e = el("p", {className:"no"}); e.setAttribute("role","status");
  return e;
}

// Filtro nomi utente: aggiungi qui altre parole (minuscole, senza spazi)
const VIETATE = ["negro","negra","nigger","nigga","frocio","froci","ricchione","finocchio","puttana","troia","zoccola","mignotta","bastardo","stronzo","coglione","cazzo","minchia","figa","fica","vaffanculo","culo","merda","porco","mongoloide","handicappato","ritardato","nazi","hitler","dick","pussy","cock","cunt","bitch","whore","slut","fuck","shit","faggot","asshole","retard","porn"];
// Parole innocenti che contengono una parola vietata
const AMMESSE = ["montenegro","figaro","dickens","peacock","hancock"];
// Riconosce anche trucchi come "Fr0c1o", "p.u.s.s.y" o lettere ripetute
const semplifica = t => t.toLowerCase().normalize("NFD")
  .replace(/[013457@$!]/g, c => ({"0":"o","1":"i","3":"e","4":"a","5":"s","7":"t","@":"a","$":"s","!":"i"})[c])
  .replace(/[^a-z]/g, "").replace(/(.)\1+/g, "$1");
function offensivo(nome) {
  let t = semplifica(nome);
  for (const a of AMMESSE) t = t.replaceAll(semplifica(a), " ");
  return VIETATE.some(v => t.includes(semplifica(v)));
}

const emailDi = nome => `${nome.trim().toLowerCase()}@kotoba.example.com`;

async function server(corpo) {
  const {data, error} = await supa.functions.invoke("account", {body:corpo});
  if (error) return {errore:T("Server non raggiungibile. Riprova.")};
  return data;
}

async function entra(nome, password) {
  const {error} = await supa.auth.signInWithPassword({email:emailDi(nome), password});
  return !error;
}

async function paginaUtente() {
  const contenuto = el("div", {className:"lista"}, el("p", {textContent:T("Carico i risultati...")}));
  mostra(el("h1", {textContent:T("Ciao {0}", utente.nome)}), contenuto, btn(T("Torna ai set"), home),
    btn(T("Esci dall'account"), async () => { await supa.auth.signOut(); utente = null; account(); }));
  const {data, error} = await supa.from("risultati").select("set_nome, percentuale").order("id");
  if (error) return contenuto.replaceChildren(el("p", {className:"no", textContent:T("Impossibile caricare i risultati.")}));
  // Per ogni set vale l'ultimo risultato
  const fatti = Object.fromEntries(data.map(r => [r.set_nome, r.percentuale]));
  const righe = Object.keys(SET).filter(n => n in fatti).map(n => el("div", {className:"box"},
    el("h2", {textContent:nomeSet(n)}),
    el("p", {textContent:T("Risposte corrette: {0}%", fatti[n])}),
    btn(T("Nuovo test"), () => test(mescola(SET[n])), "primario")));
  contenuto.replaceChildren(...(righe.length ? righe : [el("p", {textContent:T("Non hai ancora completato nessun set.")})]));
}

function account() {
  dimenticaTest();
  if (utente) return paginaUtente();
  const [ln, nome] = campo(T("Nome utente"), "text"), [lp, password] = campo(T("Password"), "password");
  const esito = messaggio();
  const crea = btn(T("Crea account"), async () => {
    if (!/^[a-z0-9_]{3,20}$/i.test(nome.value.trim())) return esito.textContent = T("Nome utente: da 3 a 20 caratteri, solo lettere, numeri e _.");
    if (password.value.length < 8) return esito.textContent = T("La password deve avere almeno 8 caratteri.");
    if (offensivo(nome.value)) return esito.textContent = T("Questo nome utente non è consentito. Scegline un altro.");
    crea.disabled = true; esito.textContent = "";
    const r = await server({azione:"crea", nome:nome.value.trim(), password:password.value});
    if (r.errore) { crea.disabled = false; return esito.textContent = T(r.errore); }
    await entra(nome.value, password.value);
    finestraChiave(r.chiave, account);
  }, "primario");
  const accedi = btn(T("Accedi"), async () => {
    if (await entra(nome.value, password.value)) account();
    else esito.textContent = T("Accesso non riuscito: controlla nome utente, password e connessione.");
  });
  mostra(el("h1", {textContent:T("Account")}), ln, lp, crea, accedi,
    btn(T("Password dimenticata?"), recupero, "link"), esito);
}

function recupero() {
  const [ln, nome] = campo(T("Nome utente"), "text"), [lk, chiave] = campo(T("Chiave"), "text"), [lp, password] = campo(T("Nuova password"), "password");
  const esito = messaggio();
  mostra(el("h1", {textContent:T("Password dimenticata")}), ln, lk, lp,
    btn(T("Cambia password"), async () => {
      if (password.value.length < 8) return esito.textContent = T("La password deve avere almeno 8 caratteri.");
      const r = await server({azione:"recupera", nome:nome.value.trim(), chiave:chiave.value.trim(), password:password.value});
      if (r.errore) return esito.textContent = T(r.errore);
      await entra(nome.value, password.value);
      account();
    }, "primario"), btn(T("Indietro"), account), esito);
}

menuLingua();
document.getElementById("navHome").onclick = home;
document.getElementById("navAccount").onclick = account;
avvia();
