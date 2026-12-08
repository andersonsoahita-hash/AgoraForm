// ===== Agora – réception des réponses + page de suivi (v3) =====
// 1) CHANGEZ ce mot de passe (il protège la page de suivi) :
var CLE = 'agora-suivi-2027';

var NOM_REPONSES = 'Réponses';
var NOM_START = 'Démarrages';
var META = {"CH":["Vous","Parler en public","Vos vrais freins","Votre parcours","Vos attentes","Le juste prix","Le coaching","La suite"],"Q":[{"id":"ident","t":"Faisons connaissance","ch":0,"type":"ident","o":null,"p":null,"l":null},{"id":"consent","t":"Avant de commencer","ch":0,"type":"consent","o":null,"p":null,"l":null},{"id":"genre","t":"Vous êtes…","ch":0,"type":"one","o":["Une femme","Un homme","Je préfère ne pas préciser"],"p":null,"l":null},{"id":"age","t":"Quelle est votre tranche d'âge ?","ch":0,"type":"one","o":["Moins de 18 ans","18-24 ans","25-34 ans","35-44 ans","45 ans et plus"],"p":null,"l":null},{"id":"ville","t":"Où vivez-vous ?","ch":0,"type":"geo","o":null,"p":null,"l":null},{"id":"situation","t":"Quelle est votre situation ?","ch":0,"type":"one","o":["Étudiant(e)","Salarié(e)","Entrepreneur / indépendant(e)","En recherche d'emploi"],"p":null,"l":null},{"id":"secteur","t":"Dans quel domaine travaillez-vous ou étudiez-vous ?","ch":0,"type":"one","o":["Éducation, formation","Commerce, vente","Numérique, informatique","Santé","Droit, administration","Banque, finance, gestion","Tourisme, hôtellerie, restauration","Industrie, BTP","Communication, médias, art"],"p":null,"l":null},{"id":"aisance","t":"Devant plusieurs personnes, vous êtes…","ch":1,"type":"scale","o":null,"p":null,"l":["Pas du tout à l'aise","Très à l'aise"]},{"id":"difficulte","t":"Votre plus grande difficulté ?","ch":1,"type":"many","o":["Peur du jugement","Trac, voix qui tremble","Trous de mémoire","Manque de structure","Je parle trop vite","Gestes et regard","Improviser","Convaincre","Parler en français","Parler en anglais","Rien de précis"],"p":null,"l":null},{"id":"com_1","t":"Un mot de plus sur cette partie ?","ch":1,"type":"long","o":null,"p":null,"l":null},{"id":"s_regard","t":"J'ai peur du regard et du jugement des autres quand je dois parler.","ch":2,"type":"scale","o":null,"p":null,"l":["Pas du tout d'accord","Tout à fait d'accord"]},{"id":"s_tais","t":"Il m'est déjà arrivé de me taire alors que j'avais quelque chose à dire.","ch":2,"type":"scale","o":null,"p":null,"l":["Pas du tout d'accord","Tout à fait d'accord"]},{"id":"s_perdu","t":"Ma difficulté à parler m'a déjà fait perdre une occasion (note, emploi, vente, idée).","ch":2,"type":"scale","o":null,"p":null,"l":["Pas du tout d'accord","Tout à fait d'accord"]},{"id":"s_seul","t":"Seul(e), je n'arrive pas à m'entraîner : j'ai besoin d'être guidé(e).","ch":2,"type":"scale","o":null,"p":null,"l":["Pas du tout d'accord","Tout à fait d'accord"]},{"id":"obstacle","t":"Qu'est-ce qui vous empêche le plus de vous entraîner ?","ch":2,"type":"many","o":["Je n'ai pas le temps","Personne pour m'écouter et me corriger","Je n'aime pas me voir ou m'entendre","Je ne sais pas quoi travailler","Je manque de motivation seul(e)","Rien de particulier"],"p":null,"l":null},{"id":"com_2","t":"Un mot de plus sur cette partie ?","ch":2,"type":"long","o":null,"p":null,"l":null},{"id":"formation","t":"Avez-vous déjà suivi une formation en prise de parole ?","ch":3,"type":"one","o":["Oui, en présentiel","Oui, en ligne","Seulement des vidéos gratuites","Non, jamais"],"p":null,"l":null},{"id":"manque","t":"Qu'est-ce qui vous a manqué ?","ch":3,"type":"many","o":["Trop théorique","Pas assez de pratique","Pas de suivi personnel","Trop cher","Pas de certificat","Horaires impossibles","Pas adapté à Madagascar","Rien à redire"],"p":null,"l":null},{"id":"com_3","t":"Un mot de plus sur cette partie ?","ch":3,"type":"long","o":null,"p":null,"l":null},{"id":"connexion","t":"Votre connexion internet ?","ch":4,"type":"one","o":["Bonne, presque toujours","Moyenne","Souvent coupée ou lente"],"p":null,"l":null},{"id":"utile","t":"Ce qui vous serait le plus utile ?","ch":4,"type":"many","o":["Des cours par niveaux","Exercices sur mon téléphone","S'entraîner sans internet","Analyse de mes gestes (caméra)","Teleprompter pour mes discours","Tests et certificats","Défis entre membres","Coaching individuel","Communauté et rencontres","Devenir formateur"],"p":null,"l":null},{"id":"frein","t":"Qu'est-ce qui pourrait vous faire hésiter ?","ch":4,"type":"many","o":["Le prix","Je ne sais pas si ça marche","Manque de temps","Pas de connexion régulière","Je préfère le présentiel","Je ne connais pas Agora","Je ne vois pas de frein"],"p":null,"l":null},{"id":"com_4","t":"Un mot de plus sur cette partie ?","ch":4,"type":"long","o":null,"p":null,"l":null},{"id":"budget","t":"Pour tout ce qu'Agora vous apporterait (cours, exercices, analyse de vos gestes, certificats, communauté), combien seriez-vous prêt à payer par mois ?","ch":5,"type":"one","o":["Moins de 20 000 Ar","20 000 à 35 000 Ar","35 000 à 45 000 Ar","45 000 à 60 000 Ar","60 000 à 80 000 Ar","80 000 à 120 000 Ar","Plus de 120 000 Ar"],"p":null,"l":null},{"id":"p_30000","t":"Un mois d'Agora : cours, exercices et communauté. À ce prix, c'est…","ch":5,"type":"price","o":null,"p":30000,"l":null},{"id":"p_45000","t":"Un mois d'Agora : cours, exercices et communauté. À ce prix, c'est…","ch":5,"type":"price","o":null,"p":45000,"l":null},{"id":"p_60000","t":"Un mois d'Agora : cours, exercices et communauté. À ce prix, c'est…","ch":5,"type":"price","o":null,"p":60000,"l":null},{"id":"p_100000","t":"Un mois d'Agora : cours, exercices et communauté. À ce prix, c'est…","ch":5,"type":"price","o":null,"p":100000,"l":null},{"id":"com_5","t":"Un mot de plus sur cette partie ?","ch":5,"type":"long","o":null,"p":null,"l":null},{"id":"coach_interet","t":"Un coaching individuel, ça vous intéresse ?","ch":6,"type":"one","o":["Oui, régulièrement","Oui, avant un événement précis","Peut-être plus tard","Non, pas pour moi"],"p":null,"l":null},{"id":"coach_prix","t":"Pour une séance d'une heure entièrement dédiée à votre cas, quel budget maximum ?","ch":6,"type":"one","o":["Moins de 30 000 Ar","30 000 à 60 000 Ar","60 000 à 100 000 Ar","100 000 à 150 000 Ar","150 000 à 250 000 Ar","Plus de 250 000 Ar"],"p":null,"l":null},{"id":"com_6","t":"Un mot de plus sur cette partie ?","ch":6,"type":"long","o":null,"p":null,"l":null},{"id":"tester","t":"Voulez-vous tester Agora en avant-première ?","ch":7,"type":"one","o":["Oui, avec plaisir","Peut-être","Non, merci"],"p":null,"l":null}]};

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
    if (d.evt === 'start') {           // quelqu'un a ouvert le questionnaire
      start_().appendRow([d.date || new Date().toISOString(), d.sid || '']);
      return ContentService.createTextOutput('ok');
    }
    // une ligne par personne (sid) : elle se met à jour à chaque étape
    var sh = rep_();
    var last = sh.getLastColumn();
    var head = last > 0 ? sh.getRange(1, 1, 1, last).getValues()[0].filter(String) : [];
    d.maj = new Date().toISOString();
    Object.keys(d).forEach(function (k) { if (head.indexOf(k) < 0) head.push(k); });
    sh.getRange(1, 1, 1, head.length).setValues([head]);
    var ci = head.indexOf('sid'), ln = sh.getLastRow(), rowN = 0;
    if (d.sid && ln > 1) {
      var sids = sh.getRange(2, ci + 1, ln - 1, 1).getValues();
      for (var i = sids.length - 1; i >= 0; i--) { if (sids[i][0] === d.sid) { rowN = i + 2; break; } }
    }
    if (rowN) {
      var old = sh.getRange(rowN, 1, 1, head.length).getValues()[0];
      var neu = head.map(function (k, j) { return d[k] !== undefined ? d[k] : (old[j] === undefined ? '' : old[j]); });
      sh.getRange(rowN, 1, 1, head.length).setValues([neu]);
    } else {
      sh.appendRow(head.map(function (k) { return d[k] === undefined ? '' : d[k]; }));
    }
    return ContentService.createTextOutput('ok');
  } finally { lock.releaseLock(); }
}

function doGet(e) {
  if (!e || !e.parameter || e.parameter.k !== CLE) {
    return ContentService.createTextOutput('Agora questionnaire : actif');
  }
  var base = ScriptApp.getService().getUrl() + '?k=' + encodeURIComponent(CLE);
  var st = '<style>body{margin:0;background:#0B0E14;color:#F1F4F9;font:16px/1.6 system-ui,sans-serif;padding:24px}.c{max-width:560px;margin:60px auto;background:#141a26;border:1px solid #232a38;border-radius:16px;padding:24px}a.b{display:inline-block;margin:8px 8px 0 0;padding:12px 20px;border-radius:12px;text-decoration:none;font-weight:700}</style>';
  var out;
  if (e.parameter.reset === 'OUI') {
    var res = reset_();
    out = st + '<div class="c"><h2>Questionnaire réinitialisé</h2><p>' + res + '</p><a class="b" style="background:#4F8EF7;color:#fff" target="_top" href="' + base + '">Retour au suivi</a></div>';
  } else if (e.parameter.confirm === '1') {
    out = st + '<div class="c"><h2>Tout effacer ?</h2><p>Toutes les réponses et tous les démarrages seront remis à zéro. Une copie des réponses est gardée dans un onglet « Sauvegarde » du Google Sheet, au cas où.</p>' +
      '<a class="b" style="background:#E5566D;color:#fff" target="_top" href="' + base + '&reset=OUI">Oui, tout remettre à zéro</a><a class="b" style="background:#232a38;color:#fff" target="_top" href="' + base + '">Annuler</a></div>';
  } else {
    out = page_();
  }
  return HtmlService.createHtmlOutput(out).setTitle('Agora – Suivi')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function reset_() {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var ss = ss_(), sh = rep_(), msg = '';
    if (sh.getLastRow() > 1) {
      var bk = sh.copyTo(ss);
      bk.setName('Sauvegarde ' + fmt_(new Date(), 'dd-MM HH:mm'));
      msg = 'Copie gardée dans l\'onglet « ' + bk.getName() + ' ». ';
    }
    sh.clear();
    var st = start_();
    st.clear(); st.appendRow(['date', 'sid']);
    return msg + 'Les compteurs repartent de zéro.';
  } finally { lock.releaseLock(); }
}

function esc_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function fmt_(d, f) { return Utilities.formatDate(d, 'Europe/Paris', f); }
// couleurs bien distinctes (plus de tout-orange)
var COUL = ['#4F8EF7', '#2EC4A6', '#F2B134', '#E5566D', '#8E6CEF', '#4CBF6B', '#F28C3A', '#8FA3B8', '#D96BC0', '#5CCFE6'];
var ECH = ['#E5566D', '#F28C3A', '#F2B134', '#7FCB5B', '#2EC4A6'];   // échelle 1 à 5
var PCOL = ['#8FA3B8', '#4CBF6B', '#2EC4A6', '#F2B134', '#E5566D'];  // perception des prix

function page_() {
  var ss = ss_(), sh = rep_();
  var n = Math.max(sh.getLastRow() - 1, 0), c = sh.getLastColumn();
  var data = n > 0 ? sh.getRange(1, 1, n + 1, c).getValues() : [[]];
  var head = data[0], idx = {};
  head.forEach(function (h, j) { idx[h] = j; });
  function col(r, k) { return idx[k] === undefined ? '' : r[idx[k]]; }

  var st = start_(), ns = Math.max(st.getLastRow() - 1, 0);
  var sidsS = {};
  if (ns > 0) st.getRange(2, 2, ns, 1).getValues().forEach(function (r) { if (r[0]) sidsS[r[0]] = true; });
  var demarres = Math.max(Object.keys(sidsS).length, n);

  var now = new Date().getTime(), j24 = 0, auj = 0, termines = 0, avecWa = 0, avecMail = 0, derniere = '';
  var jour = fmt_(new Date(), 'yyyy-MM-dd');
  var contacts = [], villes = {}, parJour = {}, atteint = [];
  for (var q0 = 0; q0 < META.Q.length; q0++) atteint.push(0);
  for (var i = n; i >= 1; i--) {
    var r = data[i], dv = col(r, 'date'), d = dv ? new Date(dv) : null;
    if (d && !isNaN(d)) {
      if (now - d.getTime() < 86400000) j24++;
      var jj = fmt_(d, 'yyyy-MM-dd');
      if (jj === jour) auj++;
      parJour[jj] = (parJour[jj] || 0) + 1;
      if (!derniere) derniere = fmt_(d, 'dd/MM/yyyy HH:mm');
    }
    var fin = String(col(r, 'termine')) === 'oui';
    if (fin) termines++;
    var et = Number(col(r, 'etape')) || (fin ? META.Q.length : 0);
    for (var q1 = 0; q1 < Math.min(et, META.Q.length); q1++) atteint[q1]++;
    var nom = (String(col(r, 'prenom') || '') + ' ' + String(col(r, 'nom') || '')).trim(), wa = String(col(r, 'whatsapp') || '').trim(), em = String(col(r, 'email') || '').trim();
    if (wa) avecWa++;
    if (em) avecMail++;
    var v = String(col(r, 'ville') || '').trim();
    if (v) villes[v] = (villes[v] || 0) + 1;
    if (nom || wa || em) contacts.push([d ? fmt_(d, 'dd/MM HH:mm') : '', nom, wa, em, v, fin ? 'Terminé' : 'Arrêté à la question ' + (et || 1) + ' / ' + META.Q.length, String(col(r, 'tester') || '')]);
  }

  var h = '<style>*{box-sizing:border-box}body{margin:0;background:#0B0E14;color:#F1F4F9;font:15px/1.5 system-ui,-apple-system,sans-serif;padding:18px}' +
    '.w{max-width:960px;margin:auto}h1{font-size:26px;margin:0 0 4px}h2{font-size:18px;margin:34px 0 4px;border-top:1px solid #232a38;padding-top:22px}' +
    'h3{font-size:16px;margin:0 0 12px;font-weight:600}.sub{color:#9aa6b8;margin-bottom:18px}' +
    '.k{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}' +
    '.b{background:#141a26;border:1px solid #232a38;border-top:4px solid var(--c);border-radius:14px;padding:14px}.b b{display:block;font-size:28px;color:var(--c)}.b span{color:#9aa6b8;font-size:13px}' +
    '.ok{display:inline-block;background:#12351f;color:#7be39a;border-radius:99px;padding:3px 12px;font-size:13px}' +
    '.q{background:#141a26;border:1px solid #232a38;border-radius:16px;padding:16px;margin:12px 0}' +
    'table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:7px 8px;border-bottom:1px solid #232a38;font-size:14px;word-break:break-word}' +
    '.bar{height:10px;border-radius:5px}.row{margin:9px 0}.row div:first-child{display:flex;justify-content:space-between;gap:10px;font-size:14px}' +
    '.dn{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.ring{width:130px;height:130px;border-radius:50%;flex:none;position:relative}' +
    '.ring:after{content:"";position:absolute;inset:26px;background:#141a26;border-radius:50%}.lg{flex:1;min-width:200px}.lg div{display:flex;gap:8px;align-items:center;margin:4px 0;font-size:14px}' +
    '.dot{width:12px;height:12px;border-radius:3px;flex:none}.days{display:flex;align-items:flex-end;gap:5px;height:90px}.days div{flex:1;background:#4F8EF7;border-radius:4px 4px 0 0;min-height:3px}' +
    '.dl{display:flex;gap:5px;font-size:10px;color:#9aa6b8}.dl span{flex:1;text-align:center}.hi{color:#7be39a;font-weight:700}a{color:#7FB0FF}' +
    '.pct{display:inline-block;min-width:44px;padding:2px 6px;border-radius:6px;text-align:center}.tag{display:inline-block;padding:2px 9px;border-radius:99px;font-size:12px}</style><div class="w">';

  h += '<h1>Agora · Suivi des retours</h1><div class="sub"><span class="ok">● Questionnaire actif</span> &nbsp; Dernière activité : ' + (derniere || 'aucune pour le moment') + ' · mise à jour chaque minute</div>';
  var taux = demarres ? Math.round(termines * 100 / demarres) : 0;
  function kpi(v, l, c) { return '<div class="b" style="--c:' + c + '"><b>' + v + '</b><span>' + l + '</span></div>'; }
  h += '<div class="k">' + kpi(demarres, 'ont ouvert le questionnaire', COUL[0]) + kpi(n, 'ont validé le début (nom + accord)', COUL[4]) + kpi(termines, 'ont terminé', COUL[5]) +
    kpi(demarres ? taux + ' %' : '–', 'taux de complétion', COUL[2]) + kpi(Math.max(demarres - termines, 0), 'abandons', COUL[3]) +
    kpi(auj, 'aujourd\'hui', COUL[1]) + kpi(avecWa, 'WhatsApp laissés', COUL[6]) + kpi(avecMail, 'e-mails laissés', COUL[9]) + '</div>';
  h += '<p><a href="' + ss.getUrl() + '" target="_blank">Ouvrir le Google Sheet complet ↗</a> &nbsp;·&nbsp; <a target="_top" style="color:#E5566D" href="' + ScriptApp.getService().getUrl() + '?k=' + encodeURIComponent(CLE) + '&confirm=1">⟲ Réinitialiser les données</a></p>';

  // jusqu'où vont les gens
  h += '<h2 style="color:' + COUL[3] + '">Jusqu\'où vont les gens</h2><div class="q"><p class="sub" style="margin-top:0">Nombre de personnes arrivées à chaque question (couleur = partie du questionnaire). Une chute brutale montre la question qui fait fuir.</p>';
  h += bar_('Ont ouvert le questionnaire', demarres, Math.max(demarres, 1), 7);
  META.Q.forEach(function (q, k) { h += bar_((k + 1) + '. ' + (q.t.length > 70 ? q.t.slice(0, 68) + '…' : q.t), atteint[k], Math.max(demarres, 1), q.ch); });
  h += '</div>';

  var jours = [], lab = [], mx = 1;
  for (var t = 13; t >= 0; t--) { var dd = new Date(now - t * 86400000), kk = fmt_(dd, 'yyyy-MM-dd'); jours.push(parJour[kk] || 0); lab.push(fmt_(dd, 'dd')); }
  jours.forEach(function (x) { if (x > mx) mx = x; });
  h += '<h2 style="color:' + COUL[0] + '">Participants par jour (14 derniers jours)</h2><div class="q"><div class="days">' + jours.map(function (x) { return '<div style="height:' + Math.max(Math.round(x * 100 / mx), 3) + '%" title="' + x + '"></div>'; }).join('') + '</div><div class="dl">' + lab.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div></div>';

  var chap = -1, prix = [];
  META.Q.forEach(function (q) {
    if (q.type === 'geo' || q.type === 'consent' || q.type === 'ident') return;
    if (q.type === 'price') { prix.push(q); return; }
    if (q.ch !== chap) { chap = q.ch; h += '<h2 style="color:' + COUL[chap % 10] + '">' + esc_(META.CH[chap]) + '</h2>'; }
    h += '<div class="q" style="border-left:4px solid ' + COUL[q.ch % 10] + '"><h3>' + esc_(q.type === 'long' ? 'Commentaires libres' : q.t) + '</h3>' + resultat_(q, data, idx, n) + '</div>';
  });

  if (prix.length) {
    var rep = ['Trop bas, je doute', 'Bonne affaire', 'Raisonnable, je paierais', 'Raisonnable, mais trop cher pour moi', 'Trop cher'];
    h += '<h2 style="color:' + COUL[5] + '">Le juste prix (synthèse)</h2><div class="q"><h3>Perception de chaque prix mensuel (% des répondants)</h3><div style="overflow-x:auto"><table><tr><th>Prix / mois</th>' + rep.map(function (x, m) { return '<th style="color:' + PCOL[m] + '">' + x + '</th>'; }).join('') + '<th>Acceptable*</th></tr>';
    prix.sort(function (a, b) { return a.p - b.p; }).forEach(function (q) {
      var cp = {}, tot = 0;
      for (var i3 = 1; i3 <= n; i3++) { var vv = data[i3][idx[q.id]]; if (vv !== '' && vv !== undefined) { cp[vv] = (cp[vv] || 0) + 1; tot++; } }
      if (!tot) return;
      var acc = Math.round(((cp['Bonne affaire'] || 0) + (cp['Raisonnable, je paierais'] || 0)) * 100 / tot);
      h += '<tr><td><b>' + q.p.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' Ar</b></td>' + rep.map(function (x, m) { var p = Math.round((cp[x] || 0) * 100 / tot); return '<td><span class="pct" style="background:' + PCOL[m] + ';color:#0B0E14;opacity:' + (0.25 + p / 130).toFixed(2) + '">' + p + ' %</span></td>'; }).join('') + '<td class="' + (acc >= 60 ? 'hi' : '') + '">' + acc + ' %</td></tr>';
    });
    h += '</table></div><p class="sub">* « Bonne affaire » + « Raisonnable, je paierais ». Le bon prix est en général le plus élevé qui reste au-dessus de 50-60 %.</p></div>';
  }

  var vk = Object.keys(villes).sort(function (a, b) { return villes[b] - villes[a]; }).slice(0, 10);
  if (vk.length) h += '<h2 style="color:' + COUL[1] + '">Villes</h2><div class="q">' + vk.map(function (k, m) { return bar_(k, villes[k], n, m); }).join('') + '</div>';
  h += '<h2 style="color:' + COUL[6] + '">Personnes (nom, contact, avancement)</h2><div class="q"><div style="overflow-x:auto"><table><tr><th>Date</th><th>Nom</th><th>WhatsApp</th><th>E-mail</th><th>Ville</th><th>Avancement</th><th>Veut tester</th></tr>' +
    (contacts.slice(0, 200).map(function (x) {
      var ok = x[5] === 'Terminé';
      return '<tr><td>' + esc_(x[0]) + '</td><td><b>' + esc_(x[1]) + '</b></td><td>' + esc_(x[2]) + '</td><td>' + esc_(x[3]) + '</td><td>' + esc_(x[4]) + '</td><td><span class="tag" style="background:' + (ok ? '#12351f;color:#7be39a' : '#3a2a12;color:#F2B134') + '">' + esc_(x[5]) + '</span></td><td>' + esc_(x[6]) + '</td></tr>';
    }).join('') || '<tr><td colspan="7">Personne pour le moment.</td></tr>') + '</table></div></div>';
  return h + '</div><meta http-equiv="refresh" content="60">';
}

function resultat_(q, data, idx, n) {
  var j = idx[q.id];
  if (j === undefined || n < 1) return '<p class="sub">Pas encore de réponse.</p>';
  if (q.type === 'long') {
    var rep2 = [];
    for (var z = n; z >= 1; z--) { var tv = String(data[z][j] === undefined ? '' : data[z][j]).trim(); if (tv) rep2.push(tv); }
    if (!rep2.length) return '<p class="sub">Aucun commentaire pour le moment.</p>';
    return '<p class="sub">' + rep2.length + ' commentaire(s), le plus récent en premier</p>' + rep2.slice(0, 60).map(function (t) { return '<div style="border-left:3px solid #8E6CEF;padding:6px 10px;margin:8px 0;background:rgba(255,255,255,.04);border-radius:4px;white-space:pre-wrap;word-break:break-word">' + esc_(t) + '</div>'; }).join('');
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
    lignes.forEach(function (k, m) { var p = cpt[k] * 100 / vus; stops.push(COUL[m % 10] + ' ' + acc.toFixed(1) + '% ' + (acc + p).toFixed(1) + '%'); acc += p; });
    return tete + '<div class="dn"><div class="ring" style="background:conic-gradient(' + stops.join(',') + ')"></div><div class="lg">' +
      lignes.map(function (k, m) { return '<div><span class="dot" style="background:' + COUL[m % 10] + '"></span><span style="flex:1">' + esc_(k) + '</span><b>' + Math.round(cpt[k] * 100 / vus) + ' %</b><span style="color:#9aa6b8">(' + cpt[k] + ')</span></div>'; }).join('') + '</div></div>';
  }
  if (q.type === 'scale') return tete + lignes.map(function (k) { return bar_(k, cpt[k], vus, -1, ECH[Number(k) - 1]); }).join('');
  return tete + lignes.sort(function (a, b) { return cpt[b] - cpt[a]; }).map(function (k, m) { return bar_(k, cpt[k], vus, m); }).join('');
}

function bar_(label, nb, tot, m, couleur) {
  var p = tot ? Math.round(nb * 100 / tot) : 0, c = couleur || COUL[((m % 10) + 10) % 10];
  return '<div class="row"><div><span>' + esc_(label) + '</span><span>' + nb + ' · ' + p + ' %</span></div><div class="bar" style="width:' + Math.max(p, 2) + '%;background:' + c + '"></div></div>';
}
