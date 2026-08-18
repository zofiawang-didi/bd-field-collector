/**
 * BD Field Collector - Google Apps Script Backend
 * 
 * How to use:
 * 1. Create a new Google Sheet
 * 2. Click Extensions -> Apps Script
 * 3. Delete default code, paste this entire file
 * 4. Click Deploy -> New deployment
 * 5. Select type: Web app
 * 6. Execute as: Me
 * 7. Who has access: Anyone
 * 8. Click Deploy, authorize permissions
 * 9. Copy the generated Web App URL
 * 10. Paste this URL into the BD Field Collector app Settings
 */

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('BD_Field_Data');
  if (!sheet) {
    sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet('BD_Field_Data');
    sheet.appendRow([
      'ID', 'Timestamp', 'BD Name', 'Merchant Name', 'Merchant Type',
      'City', 'Contact', 'Latitude', 'Longitude', 'Accuracy',
      'POI Address', 'Notes', 'Photo Count', 'Photo Links', 'Sync Time'
    ]);
    sheet.getRange(1, 1, 1, 15).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  var data = JSON.parse(e.postData.contents);

  var photoUrls = [];
  if (data.photos && data.photos.length > 0) {
    var folder = getOrCreateFolder('BD_Field_Photos');
    for (var i = 0; i < data.photos.length; i++) {
      try {
        var base64 = data.photos[i].split(',')[1];
        var blob = Utilities.newBlob(
          Utilities.base64Decode(base64),
          'image/jpeg',
          data.id + '_' + i + '.jpg'
        );
        var file = folder.createFile(blob);
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        photoUrls.push(file.getUrl());
      } catch (err) {
        Logger.log('Photo save error: ' + err);
      }
    }
  }

  sheet.appendRow([
    data.id || '',
    data.timestamp || '',
    data.bdName || '',
    data.merchantName || '',
    data.merchantType || '',
    data.city || '',
    data.contact || '',
    data.gpsLat || '',
    data.gpsLng || '',
    data.gpsAcc || '',
    data.address || '',
    data.notes || '',
    data.photos ? data.photos.length : 0,
    photoUrls.join(', '),
    new Date().toISOString()
  ]);

  sheet.autoResizeColumns(1, 15);

  return ContentService
    .createTextOutput(JSON.stringify({ success: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', service: 'BD Field Collector Backend' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateFolder(name) {
  var folders = DriveApp.getFoldersByName(name);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(name);
}
