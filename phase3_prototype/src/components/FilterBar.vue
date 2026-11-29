<script setup lang="ts">
import type { FilterState, PartCategory } from '../types/hardware'

const props = defineProps<{ filters: FilterState }>()
const emit = defineEmits<{
    (event: 'update:filters', value: Partial<FilterState>): void
    (event: 'reset'): void
}>()

const categories: Array<'All' | PartCategory> = [
    'All', 'CPU', 'GPU', 'Motherboard', 'RAM', 'Storage', 'Power Supply', 'Cooling'
]

function updateField(field: keyof FilterState, event: Event): void {
    const target = event.target as HTMLInputElement | HTMLSelectElement
    if (field === 'maxPrice') {
        emit('update:filters', { maxPrice: target.value === '' ? null : Number(target.value) })
    } else if (field === 'search') {
        emit('update:filters', { search: target.value })
    } else if (field === 'category') {
        emit('update:filters', { category: target.value as FilterState['category'] })
    } else if (field === 'sort') {
        emit('update:filters', { sort: target.value as FilterState['sort'] })
    }
}
</script>

<template>
    <section class="filter-bar" aria-label="Catalog filters">
        <div class="field-group search-field">
            <label for="catalog-search">Search parts</label>
            <input
                id="catalog-search"
                type="search"
                :value="props.filters.search"
                @input="updateField('search', $event)"
            >
        </div>

        <div class="field-group">
            <label for="category-filter">Category</label>
            <select id="category-filter" :value="props.filters.category" @change="updateField('category', $event)">
                <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
            </select>
        </div>

        <div class="field-group">
            <label for="price-filter">Maximum price</label>
            <input
                id="price-filter"
                type="number"
                min="0"
                step="10"
                :value="props.filters.maxPrice ?? ''"
                @input="updateField('maxPrice', $event)"
            >
        </div>

        <div class="field-group">
            <label for="sort-filter">Sort by</label>
            <select id="sort-filter" :value="props.filters.sort" @change="updateField('sort', $event)">
                <option value="default">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="name">Name</option>
            </select>
        </div>

        <button type="button" class="secondary-button" @click="$emit('reset')">Reset Filters</button>
    </section>
</template>