<script setup lang="ts">
defineProps<{
    cartCount: number
    cartSubtotal: number
}>()

defineEmits<{
    (event: 'open-cart'): void
}>()

const formatPrice = (value: number) => `$${value.toFixed(2)}`
</script>

<template>
    <header class="site-header">
        <div class="header-inner">
            <a class="brand" href="#main-content">PC Parts</a>
            <nav aria-label="Primary navigation">
                <a href="#catalog">Catalog</a>
                <button
                    type="button"
                    class="cart-button"
                    aria-haspopup="dialog"
                    aria-label="Open cart"
                    @click="$emit('open-cart')"
                >
                    Cart
                    <span class="cart-count" aria-label="items in cart">{{ cartCount }}</span>
                    <span>{{ formatPrice(cartSubtotal) }}</span>
                </button>
            </nav>
        </div>
    </header>
</template>