<script lang="ts">
	import Clock from "../widgets/Clock.svelte";
	import Greetings from "../widgets/Greetings.svelte";
    import Weather from "../widgets/Weather.svelte";

    let { data } = $props();

    interface WeatherData {
        time: Date;
        temperature_2m: number;
        precipitation_probability: number;
        relative_humidity_2m: number;
    }
</script>

<style>
    .dashboard-container {
        display: flexbox;
        flex-direction: row;
        justify-content: space-evenly;
        place-items: center;
    }
</style>

<div class="dashboard-container">
    <section class="greetings-section">
        <Greetings name={"Adrian"} />
    </section>

    <section class="clock-section">
        <Clock />
    </section>

    <section class="weather-section">
        <Weather currentWeatherData={data.weatherData.current} hourlyWeatherData={data.weatherData.hourly}/>
    </section>
</div>



