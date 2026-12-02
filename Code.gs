// KMC Race – Google Sheet database. Paste into Extensions > Apps Script of the "KMC Race - Results" sheet,
// then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
const LIVE_H = ['Race', 'Player ID', 'Name', 'Answered', 'Total', 'Status', 'Score', 'Time (s)', 'Started', 'Updated'];
const RES_H = ['Finished at', 'Race', 'Name', 'Score', 'Total', 'Time (s)', 'Answers'];
function sheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(headers); sh.setFrozenRows(1); sh.getRange(1, 1, 1, headers.length).setFontWeight('bold'); }
  return sh;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const live = sheet_('Live', LIVE_H);
    const v = live.getDataRange().getValues();
    let r = -1;
    for (let i = 1; i < v.length; i++) if (String(v[i][0]) === String(d.race) && v[i][1] === d.id) { r = i + 1; break; }
    const row = [String(d.race), d.id, d.name, d.answered, d.total, d.status, d.score == null ? '' : d.score, d.time == null ? '' : d.time, d.started || '', new Date()];
    if (r > 0) live.getRange(r, 1, 1, row.length).setValues([row]); else live.appendRow(row);
    if (d.status === 'finished') sheet_('Results', RES_H).appendRow([new Date(), String(d.race), d.name, d.score, d.total, d.time, (d.answers || []).join(' ')]);
    return out_({ ok: true });
  } finally { lock.releaseLock(); }
}
function doGet(e) {
  const race = String((e.parameter && e.parameter.race) || '');
  const v = sheet_('Live', LIVE_H).getDataRange().getValues();
  const players = v.slice(1).filter(r => String(r[0]) === race)
    .map(r => ({ id: r[1], name: r[2], answered: r[3], total: r[4], status: r[5], score: r[6], time: r[7] }));
  return out_({ players });
}
function setup() { sheet_('Live', LIVE_H); sheet_('Results', RES_H); }
