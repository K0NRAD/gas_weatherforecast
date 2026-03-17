const OWM_API_KEY_PROPERTY = "OWM_API_KEY";
const OWM_BASE_URL = "https://api.openweathermap.org/data/2.5";
const OWM_ICON_BASE_URL = "https://openweathermap.org/img/wn/";
const CITIES_PROPERTY = "WEATHER_CITIES";

const DEFAULT_CITIES = [
    "Stuttgart",
    "Heilbronn",
    "Neckarsulm",
    "Bad Friedrichshall",
    "Aschaffenburg",
    "Hawaii",
];

const WEATHER_SHEET_NAME = "Wetterdaten";
const WEATHER_SHEET_COLUMNS = [
    "Zeitpunkt",
    "Stadt",
    "UTC-Offset",
    "Lokale Zeit",
    "Temp (°C)",
    "Gefühlt (°C)",
    "Min (°C)",
    "Max (°C)",
    "Luftfeuchtigkeit (%)",
    "Luftdruck (hPa)",
    "Beschreibung",
    "Wind (km/h)",
    "Icon-URL",
];

function getCities(): string[] {
    const raw = PropertiesService
        .getScriptProperties()
        .getProperty(CITIES_PROPERTY);

    if (!raw) {
        return DEFAULT_CITIES;
    }
    try {
        return JSON.parse(raw) as string[]
    } catch {
        return DEFAULT_CITIES;
    }
}

function saveCities(cities: string[]): void {
    const cleaned = [... new Set(cities
        .map(c => c.trim())
        .filter(c => c.length > 0))];
    PropertiesService
        .getScriptProperties()
        .setProperty(CITIES_PROPERTY, JSON.stringify(cleaned));
}

const DAILY_TRIGGER_FUNCTION = "collectWeatherData";
const DAILY_TRIGGER_HOUR = 8;

function getApiKey(): string {
    const apiKey = PropertiesService.getScriptProperties().getProperty(OWM_API_KEY_PROPERTY);
    if (!apiKey) {
        throw new Error(`API key not found. Please set the ${OWM_API_KEY_PROPERTY} property.`);
    }
    return apiKey;
}