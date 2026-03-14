/**
 * Einstiegsfunktion – im GAS-Editor ausführen oder über Custom Menu aufrufen.
 * GAS sieht diese Funktion direkt weil sie im globalen Scope liegt.
 */
function helloSheet(): void {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet       = spreadsheet.getActiveSheet();

  // Zeitstempel in Zelle A1 als Proof-of-Run
  sheet.getRange(1, 1).setValue(`Bootstrapped: ${new Date().toLocaleString("de-DE")}`);

  console.log("helloSheet erfolgreich ausgeführt.");
}
