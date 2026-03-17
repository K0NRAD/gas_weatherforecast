function fetchWeatherForecast(city: string, apiKey: string): WeatherData | null {
    const url = `${OWM_BASE_URL}/weather`
        + `?q=${encodeURIComponent(city)}`
        + `&appid=${apiKey}`
        + `&units=metric`
        + `&lang=de`;

    try {
        const response = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
        const statusCode = response.getResponseCode();

        if (statusCode !== 200) {
            console.error(`API error for '${city}: HTTP ${statusCode} - ${response.getContentText()}'`);
            return null;
        }

        const raw = JSON.parse(response.getContentText()) as WeatherResponse;

        Logger.log(JSON.stringify(raw,null, 4));

        return {
            city: raw.name,
            utcTime: raw.dt,
            utcTimeOffset: raw.timezone,
            temperature: Math.round(raw.main.temp),
            feelsLike: Math.round(raw.main.feels_like),
            temperatureMin: Math.round(raw.main.temp_min),
            temperatureMax: Math.round(raw.main.temp_max),
            humidity: raw.main.humidity,
            pressure: raw.main.pressure,
            description: raw.weather[0].description,
            windSpeed: Math.round(raw.wind.speed * 3.6), // m/s -> km/s
            icon: raw.weather[0].icon,
            iconUrl: `${OWM_ICON_BASE_URL}${raw.weather[0].icon}@2x.png`,
            fetchedAt: new Date().toLocaleString("de-DE"),
        };

    } catch (error) {
        console.error(`network error for '${city}': ${(error as Error).message}`)
    }
    return null;
}

function fetchAllCities(): WeatherData[] {
    const apiKey = getApiKey();

    return getCities()
        .map(city => fetchWeatherForecast(city, apiKey))
        .filter((data): data is WeatherData => data !== null);
}

function testFetchWeather(): void {
    const result = fetchWeatherForecast("Stuttgart", getApiKey());
    Logger.log(JSON.stringify(result, null, 4));
}

function testFetchWeatherAll(): void {
    Logger.log(JSON.stringify(fetchAllCities(), null, 4));
}