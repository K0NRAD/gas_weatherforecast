/**
 * Simple Trigger – wird automatisch beim Öffnen des Spreadsheets ausgeführt.
 * Registriert das Custom Menu in der Google Sheets Menüleiste.
 */
function onOpen(): void {
  SpreadsheetApp.getUi()
    .createMenu("🛠️ Tools")
    .addItem("Hello Sheet ausführen", "helloSheet")
    .addToUi();
}
