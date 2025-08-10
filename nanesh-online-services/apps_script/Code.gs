
// Google Apps Script (Code.gs)
// Instructions: Replace SPREADSHEET_ID below with your Google Sheet ID
// Deploy -> New deployment -> select "Web app"
// Execute as: Me (your account)
// Who has access: Anyone (even anonymous)
// Then copy the Web App URL into index.html CONFIG.WEB_APP_URL

const SPREADSHEET_ID = 'REPLACE_WITH_YOUR_SPREADSHEET_ID';
const SHEET_NAME = 'Sheet1';

function doPost(e) {
  try {
    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    var content = e.postData.contents;
    var data = JSON.parse(content);
    // Append row: Timestamp, Name, Email, Message
    sheet.appendRow([new Date(), data.name || '', data.email || '', data.message || '', data.timestamp || '']);
    return ContentService
           .createTextOutput(JSON.stringify({status: 'success'}))
           .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
           .createTextOutput(JSON.stringify({status: 'error', message: err.toString()}))
           .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({status:'ready'}))
                       .setMimeType(ContentService.MimeType.JSON);
}
