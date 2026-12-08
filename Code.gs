// ===== Agora – réception des réponses + page de suivi =====
// 1) CHANGEZ ce mot de passe (il protège la page de suivi) :
var CLE = 'agora-suivi-2027';

var NOM_REPONSES = 'Réponses';
var NOM_ANALYSE = 'Analyse';

// Trouve (ou crée) le Google Sheet qui reçoit les réponses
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

// À lancer UNE FOIS à la main (bouton Exécuter) : autorise le script et affiche l'adresse du Sheet
function initialiser() {
  var ss = ss_(); rep_();
  Logger.log('Sheet des réponses : ' + ss.getUrl());
}

// Reçoit une réponse du questionnaire
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    var sh = rep_();
    var last = sh.getLastColumn();
    var head = last > 0 ? sh.getRange(1, 1, 1, last).getValues()[0].filter(String) : [];
    Object.keys(d).forEach(function (k) { if (head.indexOf(k) < 0) head.push(k); });
    sh.getRange(1, 1, 1, head.length).setValues([head]);
    sh.appendRow(head.map(function (k) { return d[k] === undefined ? '' : d[k]; }));
    return ContentService.createTextOutput('ok');
  } finally { lock.release(); }
}

// Sans mot de passe : simple état. Avec ?k=MOTDEPASSE : page de suivi
function doGet(e) {
  if (!e || !e.parameter || e.parameter.k !== CLE) {
    return ContentService.createTextOutput('Agora questionnaire : actif');
  }
  return HtmlService.createHtmlOutput(page_()).setTitle('Agora – Suivi')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function esc_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function page_() {
  var ss = ss_(), sh = rep_();
  var n = Math.max(sh.getLastRow() - 1, 0), c = sh.getLastColumn();
  var data = n > 0 ? sh.getRange(1, 1, n + 1, c).getValues() : [[]];
  var head = data[0], idx = {};
  head.forEach(function (h, j) { idx[h] = j; });
  var now = new Date().getTime(), j24 = 0, auj = 0, avecContact = 0, derniere = '';
  var contacts = [], villes = {}, recents = [];
  var jour = Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM-dd');
  for (var i = n; i >= 1; i--) {
    var r = data[i], d = r[idx.date] ? new Date(r[idx.date]) : null;
    if (d && !isNaN(d)) {
      if (now - d.getTime() < 86400000) j24++;
      if (Utilities.formatDate(d, 'Europe/Paris', 'yyyy-MM-dd') === jour) auj++;
      if (!derniere) derniere = Utilities.formatDate(d, 'Europe/Paris', 'dd/MM/yyyy HH:mm');
    }
    var ct = idx.contact !== undefined ? String(r[idx.contact] || '').trim() : '';
    if (ct) { avecContact++; contacts.push([d ? Utilities.formatDate(d, 'Europe/Paris', 'dd/MM HH:mm') : '', ct, idx.ville !== undefined ? r[idx.ville] : '']); }
    var v = idx.ville !== undefined ? String(r[idx.ville] || '').trim() : '';
    if (v) villes[v] = (villes[v] || 0) + 1;
    if (recents.length < 8) recents.push([d ? Utilities.formatDate(d, 'Europe/Paris', 'dd/MM HH:mm') : '', v || '–', idx.quartier !== undefined ? r[idx.quartier] : '']);
  }
  var h = '<style>body{margin:0;background:#0B0807;color:#F4F1EE;font:15px/1.5 system-ui,sans-serif;padding:20px}' +
    '.w{max-width:880px;margin:auto}h1{font-size:26px;margin:0 0 4px}h2{font-size:17px;margin:28px 0 10px;color:#E8C35A}' +
    '.sub{color:#a9a09a;margin-bottom:18px}.k{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}' +
    '.b{background:#17110f;border:1px solid #2c2220;border-radius:14px;padding:14px}.b b{display:block;font-size:28px}.b span{color:#a9a09a;font-size:13px}' +
    '.ok{display:inline-block;background:#1c3a24;color:#7be39a;border-radius:99px;padding:3px 12px;font-size:13px}' +
    'table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:7px 8px;border-bottom:1px solid #2c2220;font-size:14px;word-break:break-word}' +
    '.bar{height:8px;border-radius:5px;background:linear-gradient(90deg,#D2482C,#E8C35A)}.row{margin:7px 0}.row div:first-child{display:flex;justify-content:space-between;gap:10px;font-size:14px}' +
    'a{color:#E8C35A}</style><div class="w">';
  h += '<h1>Agora · Suivi des retours</h1><div class="sub"><span class="ok">● Questionnaire actif</span> &nbsp; Dernière réponse : ' + (derniere || 'aucune pour le moment') + ' · se rafraîchit toutes les minutes</div>';
  h += '<div class="k"><div class="b"><b>' + n + '</b><span>réponses au total</span></div><div class="b"><b>' + auj + '</b><span>aujourd\'hui</span></div><div class="b"><b>' + j24 + '</b><span>dernières 24 h</span></div><div class="b"><b>' + avecContact + '</b><span>contacts laissés</span></div></div>';
  h += '<p><a href="' + ss.getUrl() + '" target="_blank">Ouvrir le Google Sheet complet ↗</a></p>';
  h += '<h2>Dernières réponses</h2><table><tr><th>Date</th><th>Ville</th><th>Quartier</th></tr>' + (recents.map(function (x) { return '<tr><td>' + esc_(x[0]) + '</td><td>' + esc_(x[1]) + '</td><td>' + esc_(x[2] || '') + '</td></tr>'; }).join('') || '<tr><td colspan="3">Aucune réponse.</td></tr>') + '</table>';
  h += '<h2>Contacts (WhatsApp / e-mail)</h2><table><tr><th>Date</th><th>Contact</th><th>Ville</th></tr>' + (contacts.map(function (x) { return '<tr><td>' + esc_(x[0]) + '</td><td>' + esc_(x[1]) + '</td><td>' + esc_(x[2] || '') + '</td></tr>'; }).join('') || '<tr><td colspan="3">Aucun contact pour le moment.</td></tr>') + '</table>';
  var vk = Object.keys(villes).sort(function (a, b) { return villes[b] - villes[a]; }).slice(0, 10);
  if (vk.length) h += '<h2>Villes</h2>' + vk.map(function (k) { return bar_(k, villes[k], n); }).join('');
  // résultats par question (champs libres ignorés)
  for (var jx = 0; jx < head.length; jx++) {
    var nom = head[jx];
    if (['date', 'ville', 'quartier', 'contact', 'pays'].indexOf(nom) > -1 || n < 1) continue;
    var cpt = {}, vus = 0;
    for (var i2 = 1; i2 <= n; i2++) {
      var val = data[i2][jx]; if (val === '' || val === null) continue; vus++;
      String(val).split(' | ').forEach(function (x) { x = x.trim(); if (x) cpt[x] = (cpt[x] || 0) + 1; });
    }
    var ks = Object.keys(cpt);
    if (!ks.length || (ks.length > 15 && ks.length > vus * 0.5)) continue;
    ks.sort(function (a, b) { return cpt[b] - cpt[a]; });
    h += '<h2>' + esc_(nom) + '</h2>' + ks.slice(0, 12).map(function (k) { return bar_(k, cpt[k], vus); }).join('');
  }
  return h + '</div><meta http-equiv="refresh" content="60">';
}
function bar_(label, nb, tot) {
  var p = tot ? Math.round(nb * 100 / tot) : 0;
  return '<div class="row"><div><span>' + esc_(label) + '</span><span>' + nb + ' · ' + p + ' %</span></div><div class="bar" style="width:' + Math.max(p, 2) + '%"></div></div>';
}
