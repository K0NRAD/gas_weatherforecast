interface WeatherResponse {
    name: string;
    timezone: number;
    main: {
        temp: number;
        feels_like: number;
        temp_min: number;
        temp_max: number;
        humidity: number;
        pressure: number;
    };
    weather: Array<{
        description: string;
        icon: string;
    }>;
    wind: {
        speed: number;
    };
    dt: number;
}

interface WeatherData {
    city: string;
    utcTime: number;
    utcTimeOffset: number;
    temperature: number;
    feelsLike: number;
    temperatureMin: number;
    temperatureMax: number;
    humidity: number;
    pressure: number;
    description: string;
    windSpeed: number;
    icon: string;
    iconUrl: string;
    fetchedAt: string;
}
