/**
 * Simple Trigger – wird automatisch beim Öffnen des Spreadsheets ausgeführt.
 * Registriert das Custom Menu in der Google Sheets Menüleiste.
 */
function onOpen(): void {
  SpreadsheetApp.getUi()
    .createMenu("🌤️ Wetter")
    .addItem("Jetzt aktualisieren", "collectWeatherData")
    .addSeparator()
    .addItem("📊 Sidebar öffnen", "openWeatherSidebar")
    .addItem("🏙️ Städte verwalten", "openCitiesDialog")
    .addSeparator()
    .addItem("⏰ Trigger aktivieren", "registerDailyTrigger")
    .addItem("⏹️ Trigger deaktivieren", "unregisterAllTriggers")
    .addToUi();
}

function openWeatherSidebar():void {
  const html = HtmlService.createHtmlOutputFromFile("sidebar")
  .setTitle("🌤️ Wetter-Übersicht")
  .setWidth(320);

  SpreadsheetApp.getUi().showSidebar(html);
}

function openCitiesDialog(): void {
  const html = HtmlService.createHtmlOutputFromFile("citiesdialog")
    .setWidth(360)
    .setHeight(380);
  SpreadsheetApp.getUi().showModalDialog(html, "Städte verwalten");
}
