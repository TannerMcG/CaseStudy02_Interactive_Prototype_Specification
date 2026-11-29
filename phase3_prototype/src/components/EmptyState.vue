<script setup lang="ts">
defineEmits<{ (event: 'reset'): void }>()
</script>

<template>
    <section class="empty-state" aria-labelledby="empty-heading">
        <h3 id="empty-heading">No parts match those filters</h3>
        <p>Try a wider search or reset the catalog filters.</p>
        <button type="button" class="primary-button" @click="$emit('reset')">Reset All Filters</button>
    </section>
</template>