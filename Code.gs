/**
 * Google Apps Script — Memory Capsule Photo Upload
 *
 * Deploy as Web App (Execute as: Me, Access: Anyone)
 * Copy the resulting URL into index.html as UPLOAD_URL
 */

const FOLDER_NAME = 'Tanvi CP Sunday Memory Capsule';

function getOrCreateFolder() {
  const folders = DriveApp.getFoldersByName(FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(FOLDER_NAME);
}

function doPost(e) {
  try {
    const folder = getOrCreateFolder();
    const blob = e.parameter.file;
    const file = folder.createFile(blob);
    const ext = blob.getName().split('.').pop();
    file.setName('photo_' + new Date().toISOString().slice(0, 19).replace(/[:-]/g, '') + '.' + ext);

    const payload = JSON.stringify({
      status: 'ok',
      fileId: file.getId(),
      url: file.getUrl(),
      name: file.getName()
    });

    return HtmlService.createHtmlOutput(
      '<script>window.top.postMessage(' + payload + ', "*");<\/script>'
    );
  } catch (err) {
    const payload = JSON.stringify({ status: 'error', message: err.toString() });
    return HtmlService.createHtmlOutput(
      '<script>window.top.postMessage(' + payload + ', "*");<\/script>'
    );
  }
}
