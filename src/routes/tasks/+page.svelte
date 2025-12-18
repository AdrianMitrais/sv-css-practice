<script lang="ts">
    let { data } = $props();
</script>

<style>
    .card {
        box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2);
        transition: 0.3s;
        width: 40%;
    }

    .card:hover {
        box-shadow: 0 8px 16px 0 rgba(0,0,0,0.2);
    }

    .container {
        padding: 2px 16px;
    }
</style>


{#each data.dailyActivities as {day, activities}}
     <div class="card">
        <h2>{day}</h2>
        <div class="container">
            <ul>
                {#each activities as activity}
                    <li>{activity}</li>
                {/each}
            </ul>
        </div>
    </div>
{/each}
