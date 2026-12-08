// ===== Agora – réception des réponses + page de suivi (v2) =====
// 1) CHANGEZ ce mot de passe (il protège la page de suivi) :
var CLE = 'agora-suivi-2027';

var NOM_REPONSES = 'Réponses';
var NOM_START = 'Démarrages';
var META = {"CH":["Vous","Parler en public","Vos vrais freins","Votre parcours","Votre quotidien","Vos attentes","Le juste prix","Le coaching","La suite"],"Q":[{"id":"age","t":"Quelle est votre tranche d'âge ?","ch":0,"type":"one","o":["Moins de 18 ans","18-24 ans","25-34 ans","35-44 ans","45 ans et plus"],"p":null,"l":null},{"id":"ville","t":"Où vivez-vous ?","ch":0,"type":"geo","o":null,"p":null,"l":null},{"id":"situation","t":"Quelle est votre situation ?","ch":0,"type":"one","o":["Étudiant(e)","Salarié(e)","Entrepreneur / indépendant(e)","En recherche d'emploi"],"p":null,"l":null},{"id":"aisance","t":"Devant plusieurs personnes, vous êtes…","ch":1,"type":"scale","o":null,"p":null,"l":["Pas du tout à l'aise","Très à l'aise"]},{"id":"situations","t":"Où voulez-vous mieux parler ?","ch":1,"type":"many","o":["Exposé, soutenance","Entretien d'embauche","Réunion de travail","Pitch de mon projet","Vente, convaincre","Famille, événement","Avoir plus de confiance"],"p":null,"l":null},{"id":"difficulte","t":"Votre plus grande difficulté ?","ch":1,"type":"many","o":["Peur du jugement","Trac, voix qui tremble","Trous de mémoire","Manque de structure","Je parle trop vite","Gestes et regard","Improviser","Convaincre","Parler en français","Parler en anglais","Rien de précis"],"p":null,"l":null},{"id":"peur","t":"Quand vous devez prendre la parole, qu'est-ce qui vous bloque vraiment ?","ch":2,"type":"many","o":["La peur d'être jugé(e) ou moqué(e)","La peur de me tromper","Mon esprit se vide","Mon corps réagit (cœur, mains, voix)","Je ne sais pas par où commencer","Je n'ose pas donner mon avis","Rien, je suis à l'aise"],"p":null,"l":null},{"id":"renonce","t":"Vous est-il déjà arrivé de ne pas parler alors que vous aviez quelque chose à dire ?","ch":2,"type":"one","o":["Oui, souvent","Oui, parfois","Rarement","Jamais"],"p":null,"l":null},{"id":"cout","t":"Est-ce que cela vous a déjà coûté quelque chose ?","ch":2,"type":"many","o":["Une bonne note","Un emploi ou un stage","Une idée que je n'ai pas défendue","Un client ou une vente","De la confiance en moi","Une relation ou une amitié","Rien de tout cela"],"p":null,"l":null},{"id":"obstacle","t":"Qu'est-ce qui vous empêche de vous entraîner régulièrement ?","ch":2,"type":"many","o":["Je n'ai pas le temps","Personne pour m'écouter et me corriger","Je n'aime pas me voir ou m'entendre","Je ne sais pas quoi travailler","Je manque de motivation seul(e)","Pas d'endroit calme","Rien de particulier"],"p":null,"l":null},{"id":"voeu","t":"Si vous pouviez changer une seule chose dans votre façon de parler, ce serait quoi ?","ch":2,"type":"long","o":null,"p":null,"l":null},{"id":"formation","t":"Avez-vous déjà suivi une formation en prise de parole ?","ch":3,"type":"one","o":["Oui, en présentiel","Oui, en ligne","Seulement des vidéos gratuites","Non, jamais"],"p":null,"l":null},{"id":"paye","t":"Combien avez-vous payé environ ?","ch":3,"type":"one","o":["Rien, c'était gratuit","Moins de 50 000 Ar","50 000 à 150 000 Ar","150 000 à 300 000 Ar","Plus de 300 000 Ar","Je n'ai rien payé de ce genre"],"p":null,"l":null},{"id":"manque","t":"Qu'est-ce qui vous a manqué ?","ch":3,"type":"many","o":["Trop théorique","Pas assez de pratique","Pas de suivi personnel","Trop cher","Pas de certificat","Horaires impossibles","Pas adapté à Madagascar","Rien à redire"],"p":null,"l":null},{"id":"appareil","t":"Sur quoi vous entraîneriez-vous ?","ch":4,"type":"one","o":["Mon téléphone","Mon ordinateur","Les deux"],"p":null,"l":null},{"id":"connexion","t":"Votre connexion internet ?","ch":4,"type":"one","o":["Bonne, presque toujours","Moyenne","Souvent coupée ou lente"],"p":null,"l":null},{"id":"temps","t":"Combien de temps par jour pourriez-vous y consacrer ?","ch":4,"type":"one","o":["5 à 10 minutes","10 à 20 minutes","20 à 40 minutes","Plus de 40 minutes"],"p":null,"l":null},{"id":"utile","t":"Ce qui vous serait le plus utile ?","ch":5,"type":"many","o":["Des cours par niveaux","Exercices sur mon téléphone","S'entraîner sans internet","Analyse de mes gestes (caméra)","Teleprompter pour mes discours","Tests et certificats","Défis entre membres","Coaching individuel","Communauté et rencontres","Devenir formateur"],"p":null,"l":null},{"id":"frein","t":"Qu'est-ce qui pourrait vous faire hésiter ?","ch":5,"type":"many","o":["Le prix","Je ne sais pas si ça marche","Manque de temps","Pas de connexion régulière","Je préfère le présentiel","Je ne connais pas Agora","Je ne vois pas de frein"],"p":null,"l":null},{"id":"idee","t":"Une idée, un besoin ou une fonction que vous aimeriez trouver dans Agora ?","ch":5,"type":"long","o":null,"p":null,"l":null},{"id":"budget","t":"Pour tout ce qu'Agora vous apporterait (cours, exercices, analyse de vos gestes, certificats, communauté), combien seriez-vous prêt à payer par mois ?","ch":6,"type":"one","o":["Moins de 20 000 Ar","20 000 à 35 000 Ar","35 000 à 45 000 Ar","45 000 à 60 000 Ar","60 000 à 80 000 Ar","80 000 à 120 000 Ar","Plus de 120 000 Ar"],"p":null,"l":null},{"id":"p_30000","t":"Un mois d'Agora : cours, exercices et communauté. À ce prix, c'est…","ch":6,"type":"price","o":null,"p":30000,"l":null},{"id":"p_45000","t":"Un mois d'Agora : cours, exercices et communauté. À ce prix, c'est…","ch":6,"type":"price","o":null,"p":45000,"l":null},{"id":"p_60000","t":"Un mois d'Agora : cours, exercices et communauté. À ce prix, c'est…","ch":6,"type":"price","o":null,"p":60000,"l":null},{"id":"p_100000","t":"Un mois d'Agora : cours, exercices et communauté. À ce prix, c'est…","ch":6,"type":"price","o":null,"p":100000,"l":null},{"id":"forme","t":"Quelle forme de paiement vous convient ?","ch":6,"type":"one","o":["Abonnement mensuel","Abonnement annuel, 2 mois offerts","Un parcours complet avec certificat, en une fois","Séance de coaching à l'unité"],"p":null,"l":null},{"id":"moyen","t":"Comment préférez-vous payer ?","ch":6,"type":"many","o":["Mvola","Orange Money","Airtel Money","Carte bancaire","Virement"],"p":null,"l":null},{"id":"coach_interet","t":"Un coaching individuel, ça vous intéresse ?","ch":7,"type":"one","o":["Oui, régulièrement","Oui, avant un événement précis","Peut-être plus tard","Non, pas pour moi"],"p":null,"l":null},{"id":"coach_objectif","t":"Pour quel besoin précis ?","ch":7,"type":"many","o":["Préparer un entretien","Préparer un pitch","Réussir une soutenance","Vaincre le trac","Voix et diction","Gestes et présence","Convaincre, vendre","Parler en réunion","Parler en anglais"],"p":null,"l":null},{"id":"coach_format","t":"Sous quelle forme ?","ch":7,"type":"one","o":["En visio","En personne","Les deux","Peu importe"],"p":null,"l":null},{"id":"coach_freq","t":"À quel rythme ?","ch":7,"type":"one","o":["Une seule séance","1 fois par mois","2 fois par mois","1 fois par semaine"],"p":null,"l":null},{"id":"coach_prix","t":"Pour une séance d'une heure entièrement dédiée à votre cas, quel budget maximum ?","ch":7,"type":"one","o":["Moins de 30 000 Ar","30 000 à 60 000 Ar","60 000 à 100 000 Ar","100 000 à 150 000 Ar","150 000 à 250 000 Ar","Plus de 250 000 Ar"],"p":null,"l":null},{"id":"tester","t":"Voulez-vous tester Agora en avant-première ?","ch":8,"type":"one","o":["Oui, avec plaisir","Peut-être","Non, merci"],"p":null,"l":null},{"id":"contact","t":"Votre WhatsApp ou e-mail pour recevoir l'accès","ch":8,"type":"text","o":null,"p":null,"l":null},{"id":"consent","t":"Dernière étape","ch":8,"type":"consent","o":null,"p":null,"l":null}]};

function ss_() {
  var a = SpreadsheetApp.getActiveSpreadsheet();
  if (a) return a;
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  if (id) { try { return SpreadsheetApp.openById(id); } catch (e) {} }
  var n = SpreadsheetApp.create('Réponses Agora');
  props.setProperty('SHEET_ID', n.getId());
  return n;
}
function rep_() {
  var ss = ss_(), sh = ss.getSheetByName(NOM_REPONSES);
  if (!sh) { sh = ss.getSheets()[0]; sh.setName(NOM_REPONSES); }
  return sh;
}
function start_() {
  var ss = ss_(), sh = ss.getSheetByName(NOM_START);
  if (!sh) { sh = ss.insertSheet(NOM_START); sh.appendRow(['date', 'sid']); }
  return sh;
}

// À lancer UNE FOIS à la main : autorise le script et affiche l'adresse du Sheet
function initialiser() {
  var ss = ss_(); rep_(); start_();
  Logger.log('Sheet des réponses : ' + ss.getUrl());
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.evt === 'start') {           // quelqu'un a commencé le questionnaire
      start_().appendRow([d.date || new Date().toISOString(), d.sid || '']);
      return ContentService.createTextOutput('ok');
    }
    var sh = rep_();
    var last = sh.getLastColumn();
    var head = last > 0 ? sh.getRange(1, 1, 1, last).getValues()[0].filter(String) : [];
    Object.keys(d).forEach(function (k) { if (head.indexOf(k) < 0) head.push(k); });
    sh.getRange(1, 1, 1, head.length).setValues([head]);
    sh.appendRow(head.map(function (k) { return d[k] === undefined ? '' : d[k]; }));
    return ContentService.createTextOutput('ok');
  } finally { lock.release(); }
}

function doGet(e) {
  if (!e || !e.parameter || e.parameter.k !== CLE) {
    return ContentService.createTextOutput('Agora questionnaire : actif');
  }
  return HtmlService.createHtmlOutput(page_()).setTitle('Agora – Suivi')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function esc_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function fmt_(d, f) { return Utilities.formatDate(d, 'Europe/Paris', f); }
var COUL = ['#D2482C', '#E8C35A', '#9A2C1A', '#5C6B8A', '#3E8E7E', '#8E8A87', '#B5651D', '#6B4E9B'];

function page_() {
  var ss = ss_(), sh = rep_();
  var n = Math.max(sh.getLastRow() - 1, 0), c = sh.getLastColumn();
  var data = n > 0 ? sh.getRange(1, 1, n + 1, c).getValues() : [[]];
  var head = data[0], idx = {};
  head.forEach(function (h, j) { idx[h] = j; });
  function col(r, k) { return idx[k] === undefined ? '' : r[idx[k]]; }

  // démarrages
  var st = start_(), ns = Math.max(st.getLastRow() - 1, 0);
  var sids = {};
  if (ns > 0) st.getRange(2, 2, ns, 1).getValues().forEach(function (r) { if (r[0]) sids[r[0]] = true; });
  var demarres = Object.keys(sids).length, termines = 0;

  var now = new Date().getTime(), j24 = 0, auj = 0, avecContact = 0, derniere = '';
  var jour = fmt_(new Date(), 'yyyy-MM-dd');
  var contacts = [], villes = {}, recents = [], parJour = {};
  for (var i = n; i >= 1; i--) {
    var r = data[i], dv = col(r, 'date'), d = dv ? new Date(dv) : null;
    if (d && !isNaN(d)) {
      if (now - d.getTime() < 86400000) j24++;
      var jj = fmt_(d, 'yyyy-MM-dd');
      if (jj === jour) auj++;
      parJour[jj] = (parJour[jj] || 0) + 1;
      if (!derniere) derniere = fmt_(d, 'dd/MM/yyyy HH:mm');
    }
    if (sids[col(r, 'sid')]) termines++;
    var ct = String(col(r, 'contact') || '').trim();
    if (ct) { avecContact++; contacts.push([d ? fmt_(d, 'dd/MM HH:mm') : '', ct, col(r, 'ville')]); }
    var v = String(col(r, 'ville') || '').trim();
    if (v) villes[v] = (villes[v] || 0) + 1;
    if (recents.length < 8) recents.push([d ? fmt_(d, 'dd/MM HH:mm') : '', v || '–', col(r, 'quartier')]);
  }

  var h = '<style>*{box-sizing:border-box}body{margin:0;background:#0B0807;color:#F4F1EE;font:15px/1.5 system-ui,-apple-system,sans-serif;padding:18px}' +
    '.w{max-width:940px;margin:auto}h1{font-size:26px;margin:0 0 4px}h2{font-size:18px;margin:34px 0 4px;color:#E8C35A;border-top:1px solid #2c2220;padding-top:22px}' +
    'h3{font-size:16px;margin:0 0 12px;font-weight:600}.sub{color:#a9a09a;margin-bottom:18px}' +
    '.k{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}' +
    '.b{background:#17110f;border:1px solid #2c2220;border-radius:14px;padding:14px}.b b{display:block;font-size:28px}.b span{color:#a9a09a;font-size:13px}' +
    '.ok{display:inline-block;background:#1c3a24;color:#7be39a;border-radius:99px;padding:3px 12px;font-size:13px}' +
    '.q{background:#17110f;border:1px solid #2c2220;border-radius:16px;padding:16px;margin:12px 0}' +
    'table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:7px 8px;border-bottom:1px solid #2c2220;font-size:14px;word-break:break-word}' +
    '.bar{height:9px;border-radius:5px;background:linear-gradient(90deg,#D2482C,#E8C35A)}.row{margin:8px 0}.row div:first-child{display:flex;justify-content:space-between;gap:10px;font-size:14px}' +
    '.dn{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.ring{width:130px;height:130px;border-radius:50%;flex:none;position:relative}' +
    '.ring:after{content:"";position:absolute;inset:26px;background:#17110f;border-radius:50%}.lg{flex:1;min-width:200px}.lg div{display:flex;gap:8px;align-items:center;margin:4px 0;font-size:14px}' +
    '.dot{width:11px;height:11px;border-radius:3px;flex:none}.days{display:flex;align-items:flex-end;gap:5px;height:90px}.days div{flex:1;background:linear-gradient(0deg,#D2482C,#E8C35A);border-radius:4px 4px 0 0;min-height:3px;position:relative}' +
    '.dl{display:flex;gap:5px;font-size:10px;color:#a9a09a}.dl span{flex:1;text-align:center}.hi{color:#7be39a;font-weight:700}a{color:#E8C35A}' +
    '.pct{display:inline-block;min-width:44px;padding:2px 6px;border-radius:6px;text-align:center}</style><div class="w">';

  h += '<h1>Agora · Suivi des retours</h1><div class="sub"><span class="ok">● Questionnaire actif</span> &nbsp; Dernière réponse : ' + (derniere || 'aucune pour le moment') + ' · mise à jour chaque minute</div>';
  var taux = demarres ? Math.round(termines * 100 / demarres) : 0;
  h += '<div class="k"><div class="b"><b>' + n + '</b><span>réponses complètes</span></div><div class="b"><b>' + auj + '</b><span>aujourd\'hui</span></div><div class="b"><b>' + j24 + '</b><span>dernières 24 h</span></div>' +
    '<div class="b"><b>' + demarres + '</b><span>ont commencé</span></div><div class="b"><b>' + (demarres ? taux + ' %' : '–') + '</b><span>taux de complétion</span></div>' +
    '<div class="b"><b>' + Math.max(demarres - termines, 0) + '</b><span>abandons</span></div><div class="b"><b>' + avecContact + '</b><span>contacts laissés</span></div></div>';
  h += '<p><a href="' + ss.getUrl() + '" target="_blank">Ouvrir le Google Sheet complet ↗</a></p>';

  // 14 derniers jours
  var jours = [], lab = [], mx = 1;
  for (var t = 13; t >= 0; t--) { var dd = new Date(now - t * 86400000), kk = fmt_(dd, 'yyyy-MM-dd'); jours.push(parJour[kk] || 0); lab.push(fmt_(dd, 'dd')); }
  jours.forEach(function (x) { if (x > mx) mx = x; });
  h += '<h2>Réponses par jour (14 derniers jours)</h2><div class="q"><div class="days">' + jours.map(function (x) { return '<div style="height:' + Math.max(Math.round(x * 100 / mx), 3) + '%" title="' + x + '"></div>'; }).join('') + '</div><div class="dl">' + lab.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div></div>';

  // résultats par question, par chapitre
  var chap = -1, prix = [];
  META.Q.forEach(function (q) {
    if (q.type === 'geo' || q.type === 'consent' || q.id === 'contact') return;
    if (q.type === 'price') { prix.push(q); return; }
    if (q.ch !== chap) { chap = q.ch; h += '<h2>' + esc_(META.CH[chap]) + '</h2>'; }
    h += '<div class="q"><h3>' + esc_(q.t) + '</h3>' + resultat_(q, data, idx, n) + '</div>';
  });

  // synthèse des prix
  if (prix.length) {
    var rep = ['Trop bas, je doute', 'Bonne affaire', 'Raisonnable, je paierais', 'Raisonnable, mais trop cher pour moi', 'Trop cher'];
    h += '<h2>Le juste prix</h2><div class="q"><h3>Perception de chaque prix mensuel (% des répondants)</h3><div style="overflow-x:auto"><table><tr><th>Prix / mois</th>' + rep.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '<th>Acceptable*</th></tr>';
    prix.sort(function (a, b) { return a.p - b.p; }).forEach(function (q) {
      var cp = {}, tot = 0;
      for (var i3 = 1; i3 <= n; i3++) { var vv = data[i3][idx[q.id]]; if (vv !== '' && vv !== undefined) { cp[vv] = (cp[vv] || 0) + 1; tot++; } }
      var acc = tot ? Math.round(((cp['Bonne affaire'] || 0) + (cp['Raisonnable, je paierais'] || 0)) * 100 / tot) : 0;
      if (!tot) return;
      h += '<tr><td><b>' + q.p.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' Ar</b></td>' + rep.map(function (x) { var p = tot ? Math.round((cp[x] || 0) * 100 / tot) : 0; return '<td><span class="pct" style="background:rgba(210,72,44,' + (p / 140).toFixed(2) + ')">' + p + ' %</span></td>'; }).join('') + '<td class="' + (acc >= 60 ? 'hi' : '') + '">' + (tot ? acc + ' %' : '–') + '</td></tr>';
    });
    h += '</table></div><p class="sub">* « Bonne affaire » + « Raisonnable, je paierais ». Le bon prix est en général le plus élevé qui reste au-dessus de 50-60 %.</p></div>';
  }

  var vk = Object.keys(villes).sort(function (a, b) { return villes[b] - villes[a]; }).slice(0, 10);
  if (vk.length) h += '<h2>Villes</h2><div class="q">' + vk.map(function (k) { return bar_(k, villes[k], n, 0); }).join('') + '</div>';
  h += '<h2>Contacts (WhatsApp / e-mail)</h2><div class="q"><table><tr><th>Date</th><th>Contact</th><th>Ville</th></tr>' + (contacts.map(function (x) { return '<tr><td>' + esc_(x[0]) + '</td><td>' + esc_(x[1]) + '</td><td>' + esc_(x[2] || '') + '</td></tr>'; }).join('') || '<tr><td colspan="3">Aucun contact pour le moment.</td></tr>') + '</table></div>';
  h += '<h2>Dernières réponses</h2><div class="q"><table><tr><th>Date</th><th>Ville</th><th>Quartier</th></tr>' + (recents.map(function (x) { return '<tr><td>' + esc_(x[0]) + '</td><td>' + esc_(x[1]) + '</td><td>' + esc_(x[2] || '') + '</td></tr>'; }).join('') || '<tr><td colspan="3">Aucune réponse.</td></tr>') + '</table></div>';
  return h + '</div><meta http-equiv="refresh" content="60">';
}

function resultat_(q, data, idx, n) {
  var j = idx[q.id];
  if (j === undefined || n < 1) return '<p class="sub">Pas encore de réponse.</p>';
  if (q.type === 'long') {
    var rep2 = [];
    for (var z = n; z >= 1; z--) { var tv = String(data[z][j] === undefined ? '' : data[z][j]).trim(); if (tv) rep2.push(tv); }
    if (!rep2.length) return '<p class="sub">Pas encore de réponse écrite.</p>';
    return '<p class="sub">' + rep2.length + ' réponse(s) écrite(s), la plus récente en premier</p>' + rep2.slice(0, 60).map(function (t) { return '<div style="border-left:3px solid #E8C35A;padding:6px 10px;margin:8px 0;background:rgba(255,255,255,.04);border-radius:4px;white-space:pre-wrap;word-break:break-word">' + esc_(t) + '</div>'; }).join('');
  }
  var cpt = {}, vus = 0, somme = 0;
  for (var i = 1; i <= n; i++) {
    var v = data[i][j]; if (v === '' || v === null || v === undefined) continue; vus++;
    String(v).split(' | ').forEach(function (x) {
      x = x.trim(); if (!x) return;
      if (x.indexOf('Autre : ') === 0) x = 'Autre';
      cpt[x] = (cpt[x] || 0) + 1;
    });
    if (q.type === 'scale') somme += Number(v) || 0;
  }
  if (!vus) return '<p class="sub">Pas encore de réponse.</p>';
  var ordre = (q.o || (q.type === 'scale' ? ['1', '2', '3', '4', '5'] : [])).slice();
  Object.keys(cpt).forEach(function (k) { if (ordre.indexOf(k) < 0) ordre.push(k); });
  var lignes = ordre.filter(function (k) { return cpt[k]; });
  var tete = '<p class="sub" style="margin:-6px 0 10px">' + vus + ' réponse' + (vus > 1 ? 's' : '') + (q.type === 'scale' ? ' · moyenne ' + (somme / vus).toFixed(1) + ' / 5 (1 = ' + esc_(q.l[0]) + ', 5 = ' + esc_(q.l[1]) + ')' : '') + '</p>';
  if (q.type === 'one' && lignes.length <= 6) {
    var acc = 0, stops = [];
    lignes.forEach(function (k, m) { var p = cpt[k] * 100 / vus; stops.push(COUL[m % 8] + ' ' + acc.toFixed(1) + '% ' + (acc + p).toFixed(1) + '%'); acc += p; });
    return tete + '<div class="dn"><div class="ring" style="background:conic-gradient(' + stops.join(',') + ')"></div><div class="lg">' +
      lignes.map(function (k, m) { return '<div><span class="dot" style="background:' + COUL[m % 8] + '"></span><span style="flex:1">' + esc_(k) + '</span><b>' + Math.round(cpt[k] * 100 / vus) + ' %</b><span style="color:#a9a09a">(' + cpt[k] + ')</span></div>'; }).join('') + '</div></div>';
  }
  var tri = q.type === 'scale' ? lignes : lignes.sort(function (a, b) { return cpt[b] - cpt[a]; });
  return tete + tri.map(function (k) { return bar_(k, cpt[k], vus, 0); }).join('');
}

function bar_(label, nb, tot) {
  var p = tot ? Math.round(nb * 100 / tot) : 0;
  return '<div class="row"><div><span>' + esc_(label) + '</span><span>' + nb + ' · ' + p + ' %</span></div><div class="bar" style="width:' + Math.max(p, 2) + '%"></div></div>';
}
