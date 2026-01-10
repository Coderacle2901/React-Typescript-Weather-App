export interface WeatherMain {
    temp: string;
    humidity: number;
}

export interface WeatherDescription {
    main: string;
    description: string
}

export interface WeatherWInd {
    speed: number;
}

export interface WeatherData {
    name: string;
    main: WeatherMain;
    //weather returns an array of description objects and can only be accessed as an array
    weather: WeatherDescription[]
    wind: WeatherWInd;
}
