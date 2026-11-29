<script setup lang="ts">
import type { PartItem } from '../types/hardware'

defineProps<{ part: PartItem }>()
defineEmits<{ (event: 'add', part: PartItem): void }>()

const formatPrice = (value: number) => `$${value.toFixed(2)}`
</script>

<template>
    <article class="part-card">
        <div class="part-card-heading">
            <p class="part-category">{{ part.category }}</p>
            <p :class="['stock-label', { 'out-of-stock': part.stock === 0 }]">
                {{ part.stock > 0 ? `${part.stock} in stock` : 'Out of stock' }}
            </p>
        </div>
        <h3>{{ part.name }}</h3>
        <p class="part-description">{{ part.description }}</p>
        <dl v-if="Object.keys(part.specs).length" class="spec-list">
            <div v-for="(value, name) in part.specs" :key="name">
                <dt>{{ name }}</dt>
                <dd>{{ value }}</dd>
            </div>
        </dl>
        <div class="part-card-footer">
            <strong>{{ formatPrice(part.price) }}</strong>
            <button
                type="button"
                class="primary-button"
                :disabled="part.stock === 0"
                :aria-label="part.stock === 0 ? `${part.name} is unavailable` : `Add ${part.name} to cart`"
                @click="$emit('add', part)"
            >
                {{ part.stock === 0 ? 'Unavailable' : 'Add to Cart' }}
            </button>
        </div>
    </article>
</template>