/**
 * Agora by Stephen : réception des réponses du questionnaire.
 * 1) Créez un Google Sheet vide (nom : "Agora réponses") > Extensions > Apps Script.
 * 2) Collez ce code, enregistrez.
 * 3) Déployer > Nouveau déploiement > type "Application Web" :
 *      Exécuter en tant que : Moi ; Qui a accès : Tout le monde.
 * 4) Copiez l'URL de l'application Web dans index.html (variable ENDPOINT).
 * Les colonnes se créent toutes seules selon les réponses reçues.
 */
function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var last = sh.getLastColumn();
    var head = last > 0 ? sh.getRange(1, 1, 1, last).getValues()[0].filter(String) : [];
    Object.keys(d).forEach(function (k) { if (head.indexOf(k) < 0) head.push(k); });
    sh.getRange(1, 1, 1, head.length).setValues([head]);
    sh.appendRow(head.map(function (k) { return d[k] === undefined ? '' : d[k]; }));
    return ContentService.createTextOutput('ok');
  } finally { lock.release(); }
}
function doGet() { return ContentService.createTextOutput('Agora questionnaire : actif'); }
