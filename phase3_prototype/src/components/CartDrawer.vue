<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import type { CartItem } from '../types/hardware'

const props = defineProps<{
    open: boolean
    items: CartItem[]
    subtotal: number
}>()

const emit = defineEmits<{
    (event: 'close'): void
    (event: 'change-quantity', id: string, amount: number): void
    (event: 'remove', id: string): void
    (event: 'clear'): void
    (event: 'checkout'): void
}>()

const closeButton = ref<HTMLButtonElement | null>(null)
const drawer = ref<HTMLElement | null>(null)

watch(() => props.open, (open) => {
    if (open) {
        requestAnimationFrame(() => closeButton.value?.focus())
    }
})

function handleKeydown(event: KeyboardEvent): void {
    if (!props.open) return

    if (event.key === 'Escape') {
        event.preventDefault()
        emit('close')
        return
    }

    if (event.key !== 'Tab' || !drawer.value) return

    const focusable = Array.from(
        drawer.value.querySelectorAll<HTMLElement>(
            'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])'
        )
    )
    if (focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
    }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
const formatPrice = (value: number) => `$${value.toFixed(2)}`
</script>

<template>
    <div v-if="open" class="drawer-backdrop" @click.self="$emit('close')">
        <aside ref="drawer" class="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-heading">
            <div class="drawer-header">
                <h2 id="cart-heading">Your Cart</h2>
                <button ref="closeButton" type="button" class="icon-button" aria-label="Close cart" @click="$emit('close')">X</button>
            </div>

            <div v-if="items.length === 0" class="cart-empty">
                <p>Your cart is empty.</p>
            </div>

            <ul v-else class="cart-list">
                <li v-for="item in items" :key="item.id" class="cart-item">
                    <div>
                        <strong>{{ item.name }}</strong>
                        <span>{{ formatPrice(item.price) }} each</span>
                    </div>
                    <div class="quantity-controls" :aria-label="`Quantity for ${item.name}`">
                        <button type="button" :aria-label="`Decrease ${item.name} quantity`" @click="$emit('change-quantity', item.id, -1)">-</button>
                        <span aria-live="polite">{{ item.quantity }}</span>
                        <button type="button" :aria-label="`Increase ${item.name} quantity`" @click="$emit('change-quantity', item.id, 1)">+</button>
                    </div>
                    <button type="button" class="remove-button" @click="$emit('remove', item.id)">Remove</button>
                </li>
            </ul>

            <div class="drawer-footer">
                <div class="subtotal-row" role="status" aria-live="polite" aria-atomic="true">
                    <span>Subtotal</span>
                    <strong>{{ formatPrice(subtotal) }}</strong>
                </div>
                <button type="button" class="primary-button" :disabled="items.length === 0" @click="$emit('checkout')">Checkout</button>
                <button type="button" class="secondary-button" :disabled="items.length === 0" @click="$emit('clear')">Clear Cart</button>
            </div>
        </aside>
    </div>
</template>