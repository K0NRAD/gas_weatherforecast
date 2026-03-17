

function getOrCreateWeatherSheet(): GoogleAppsScript.Spreadsheet.Sheet {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = spreadsheet.getSheetByName(WEATHER_SHEET_NAME);
    if (!sheet) {
        sheet = spreadsheet.insertSheet(WEATHER_SHEET_NAME);
        console.log(`sheet '${WEATHER_SHEET_NAME}' created`);
    }
    return sheet;
}

function writeHeader(sheet: GoogleAppsScript.Spreadsheet.Sheet): void {
    const headerRange = sheet.getRange(1, 1, 1, WEATHER_SHEET_COLUMNS.length);
    headerRange.setValues([WEATHER_SHEET_COLUMNS]);
    headerRange
        .setBackground("#4285F4")
        .setFontColor("#FFFFFF")
        .setFontWeight("bold");

    sheet.autoResizeColumns(1, WEATHER_SHEET_COLUMNS.length);
    sheet.setFrozenRows(1);
}

function writeWeatherData(data: WeatherData[]): void {
    if (data.length === 0) {
        console.warn("no weather data available");
        return;
    }

    const sheet = getOrCreateWeatherSheet();

    if (sheet.getLastRow() === 0) {
        writeHeader(sheet);
    }

    const rows = data.map(d => [
        d.fetchedAt,
        d.city,
        d.utcTimeOffset / 3600,
        formatLocalTime(d.utcTime, d.utcTimeOffset),
        d.temperature,
        d.feelsLike,
        d.temperatureMin,
        d.temperatureMax,
        d.humidity,
        d.pressure,
        d.description,
        d.windSpeed,
        d.iconUrl
    ]);

    const nextRow = sheet.getLastRow() + 1;

    sheet.getRange(nextRow, 1, rows.length, WEATHER_SHEET_COLUMNS.length).setValues(rows);

    console.log(`${rows.length} added`);
}

function formatLocalTime(utcTime: number, offsetSeconds: number): string {
    const localDate = new Date((utcTime + offsetSeconds) * 1000);
    const hours = localDate.getUTCHours().toString().padStart(2, '0');
    const minutes = localDate.getUTCMinutes().toString().padStart(2, '0');

    return `${hours}:${minutes}`;
}

function testWriteSheet(): void {
    const data = fetchAllCities();
    writeWeatherData(data);
}