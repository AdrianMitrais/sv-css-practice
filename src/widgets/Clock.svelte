<script lang="ts">
  
  import { onMount } from "svelte";

  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let currentDate = $state(new Date());
  let hour = $derived(currentDate.getHours());
  let minute = $derived(currentDate.getMinutes());

  let hourString = $derived(
    hour < 10 ? `0${hour}` : `${hour}`
  );
  let minuteString = $derived(
    minute < 10 ? `0${minute}` : `${minute}`
  );

  let dateFormatOptions: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  let currentDateString = $derived(new Intl.DateTimeFormat("en-GB", dateFormatOptions).format(currentDate))
  
  onMount(() => {
    const interval = setInterval(() => {
      currentDate = new Date();
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  });

</script>

<style>
  .dashboard-parent {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100%;
      width: 100%;
  }

  .dashboard-time {
      text-align: center;
  }

  .dashboard-date {
      font-size: 3rem;
      color: rgb(0, 0, 0);
  }

  .dashboard-clock {
      font-size: 10rem;
      font-weight: bold;
      color: rgb(0, 0, 0);
  }
</style>

<div class=dashboard-parent>
    <div class="dashboard-time">
        <p class="dashboard-date">{currentDateString}</p>
        <p class="dashboard-clock">{hourString}:{minuteString}</p>
    </div>
</div>