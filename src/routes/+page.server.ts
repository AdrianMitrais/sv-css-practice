import { fetchWeatherApi } from 'openmeteo';
import type { PageServerLoad } from './$types';


export const load: PageServerLoad = async () => {
	const apiParams = {
		"latitude": -6.1712,
		"longitude": 106.7837,
		"hourly": ["temperature_2m", "precipitation_probability", "relative_humidity_2m"],
		"current": ["temperature_2m", "relative_humidity_2m", "is_day", "precipitation", "wind_speed_10m"],
		"timezone": "Asia/Bangkok",
	};

	// "latitude": -6.1712,
	// 	"longitude": 106.7837,
	const url = "https://api.open-meteo.com/v1/forecast";
	const responses = await fetchWeatherApi(url, apiParams);

	// Process first location. Add a for-loop for multiple locations or weather models
	const response = responses[0];

	// Attributes for timezone and location
	const utcOffsetSeconds = response.utcOffsetSeconds();

	const current = response.current()!;
	const hourly = response.hourly()!;

	// Note: The order of weather variables in the URL query and the indices below need to match!
	return {
		weatherData: {
			current: {
				time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
				temperature_2m: current.variables(0)!.value(),
				relative_humidity_2m: current.variables(1)!.value(),
				is_day: current.variables(2)!.value(),
				precipitation: current.variables(3)!.value(),
				wind_speed_10m: current.variables(4)!.value(),
			},
			hourly: {
				time: Array.from(
					{ length: (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval() }, 
					(_, i) => new Date((Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000)
				),
				temperature_2m: hourly.variables(0)!.valuesArray(),
				precipitation_probability: hourly.variables(1)!.valuesArray(),
				relative_humidity_2m: hourly.variables(2)!.valuesArray(),
			},
		} 
		
	};

	// 'weatherData' now contains a simple structure with arrays with datetime and weather data
	
};
