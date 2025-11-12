<script lang="ts">
    let { name } = $props();
</script>
<style>
    h1 {
        color: rgb(0, 0, 0);
        font-family: 'Verdana', cursive, sans-serif;
    }

    .content {
        display: flex;
        justify-content: center;
        text-align: center;
        font-size: 5rem;
    }
</style>

<div class="content">
    <h1>Hello, {name}</h1>
</div>

