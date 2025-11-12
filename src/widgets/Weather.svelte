<script lang="ts">
    let { currentWeatherData, hourlyWeatherData } = $props();
    
    interface TimePeriod {
        startHour: number;
        endHour: number;
        label: string;
    }

    const timePeriodList: TimePeriod[] = [
        { startHour: 5, endHour: 11, label: "Morning" },
        { startHour: 12, endHour: 16, label: "Afternoon" },
        { startHour: 17, endHour: 20, label: "Evening" },
        { startHour: 21, endHour: 4, label: "Night" },
    ];

    let currentHour = $state(new Date().getHours());
    
    let currentPeriod = $derived(
        timePeriodList.find(
            (period) =>
                (currentHour >= period.startHour && currentHour <= period.endHour) ||
                (period.startHour > period.endHour &&
                    (currentHour >= period.startHour || currentHour <= period.endHour))
        )?.label || "Day"
    );
    let laterPeriod = $derived(
        timePeriodList.find(
            (period) =>
                ((currentHour + 5) % 24 >= period.startHour && (currentHour + 5) % 24 <= period.endHour) ||
                (period.startHour > period.endHour &&
                    ((currentHour + 5) % 24 >= period.startHour || (currentHour + 5) % 24 <= period.endHour))
        )?.label || "Day"
    );

    let currentTime = currentWeatherData.time?.getHours();
    
    let laterTimeIndex = hourlyWeatherData.time.find((timeData: Date) => timeData.getHours() === (currentTime + 5) % 24);
    // let hourlyTempArray = {...hourlyWeatherData.temperature_2m};
    let laterTemperature = hourlyWeatherData.temperature_2m[hourlyWeatherData.time.indexOf(laterTimeIndex)];


</script>
<style>
    .weather {
        display: grid;
        grid-template-columns: auto auto auto;
        justify-content: center;
        gap: 20px;

        .weather-card {
            /* Styles for individual weather cards */
            background: rgba(255, 255, 255, 0.2);
            border-radius: 16px;
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
            border: 1px solid rgba(255, 255, 255, 0.3);
            padding: 10px;
        }
    }
</style>

<div class="weather">
    <div class="weather-card weather-now">
        <p>Weather Now: {currentPeriod}, {currentWeatherData.temperature_2m}</p>
    </div>

    <div class="weather-card weather-later">
        <p>Weather Later: {laterPeriod}, {laterTemperature}</p>
    </div>
</div>

