// 1. Create a Google Sheet. Row 1 headers: Time | Name | Email | Phone | Message | Language
// 2. Extensions > Apps Script > paste this > Deploy > New deployment > Web app
//    Execute as: Me | Who has access: Anyone  -> copy the Web App URL into .env (VITE_SHEET_URL)
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    .appendRow([new Date(), d.name, d.email, d.phone, d.message, d.lang]);
  return ContentService.createTextOutput("ok");
}
