<script setup lang="ts">
import { computed, nextTick, reactive, ref } from 'vue'

import AppHeader from './components/AppHeader.vue'
import FilterBar from './components/FilterBar.vue'
import PartCard from './components/PartCard.vue'
import EmptyState from './components/EmptyState.vue'
import CartDrawer from './components/CartDrawer.vue'
import ProfileModal from './components/ProfileModal.vue'

import { components } from './data/components.ts'
import type {
    CartItem,
    FilterState,
    PartItem
} from './types/hardware.ts'

const filters = reactive<FilterState>({
    search: '',
    category: 'All',
    maxPrice: null,
    sort: 'default'
})

const catalog = ref<PartItem[]>(components)
const cartItems = ref<CartItem[]>([])
const isCartOpen = ref(false)
const isProfileOpen = ref(false)
const liveMessage = ref('')
let returnFocusTarget: HTMLElement | null = null

const filteredParts = computed(() => {
    const normalizedSearch = filters.search.toLowerCase().trim()
    
    let results = catalog.value.filter((part) => {
        const matchesSearch =
          part.name.toLowerCase().includes(normalizedSearch) ||
          part.category.toLowerCase().includes(normalizedSearch)

        const matchesCategory =
          filters.category === 'All' ||
          part.category === filters.category

        const matchesBudget =
          filters.maxPrice === null ||
          part.price <= filters.maxPrice

        return matchesSearch && matchesCategory && matchesBudget
    })

    if (filters.sort === 'price-low') {
        results = results.sort((a, b) => a.price - b.price)
    }

    if (filters.sort === 'price-high') {
        results = results.sort((a, b) => b.price - a.price)
    }

    if (filters.sort === 'name') {
        results = results.sort((a, b) => a.name.localeCompare(b.name))
    }

    return results
})

const cartCount = computed(() => {
    return cartItems.value.reduce(
        (total, item) => total + item.quantity,
        0
    )
})

const cartSubTotal = computed(() => {
    return cartItems.value.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    )
})

function resetFilters(): void {
    filters.search = ''
    filters.category = 'All'
    filters.maxPrice = null
    filters.sort = 'default'
}

function addToCart(part: PartItem): void {
    if (part.stock === 0) {
        liveMessage.value = `${part.name} is currently out of stock`
        return
    }

    const existingItem = cartItems.value.find((item) => item.id === part.id)
    if (existingItem) {
        if (existingItem.quantity >= part.stock) {
            liveMessage.value = `Maximum available quantity reached for ${part.name}`
            return
        }
        existingItem.quantity += 1
    } else {
        cartItems.value.push({
            id: part.id,
            name: part.name,
            category: part.category,
            price: part.price,
            quantity: 1
        })
    }

    liveMessage.value = `${part.name} added to cart`
}

function changeQuantity(id: string, amount: number): void {
    const item = cartItems.value.find((cartItem) => cartItem.id === id)
    if (!item) return

    const part = catalog.value.find((catalogItem) => catalogItem.id === id)
    const stock = part?.stock ?? item.quantity
    const nextQuantity = item.quantity + amount

    if (nextQuantity <= 0) {
        removeFromCart(id)
        return
    }

    if (nextQuantity > stock) {
        liveMessage.value = `Only ${stock} units of ${item.name} are available`
        return
    }

    item.quantity = nextQuantity
    liveMessage.value = `${item.name} quantity updated to ${item.quantity}`
}

function removeFromCart(id: string): void {
    const item = cartItems.value.find((cartItem) => cartItem.id === id)
    if (!item) return

    cartItems.value = cartItems.value.filter((cartItem) => cartItem.id !== id)
    liveMessage.value = `${item.name} removed from cart`
}

function clearCart(): void {
    cartItems.value = []
    liveMessage.value = 'Cart cleared'
}

function openCart(): void {
    returnFocusTarget = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    isCartOpen.value = true
}

function closeCart(): void {
    isCartOpen.value = false
    void nextTick(() => returnFocusTarget?.focus())
}

function openProfile(): void {
    returnFocusTarget = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    isCartOpen.value = false
    isProfileOpen.value = true
}

function closeProfile(): void {
    isProfileOpen.value = false
    void nextTick(() => {
        const cartButton = document.querySelector<HTMLButtonElement>('.cart-button')
        cartButton?.focus()
    })
}
</script>

<template>
    <a class="skip-link" href="#main-content">Skip to main content</a>

    <AppHeader
        :cart-count="cartCount"
        :cart-subtotal="cartSubTotal"
        @open-cart="openCart"
    />

    <main id="main-content" class="page-container">
        <section class="hero" aria-labelledby="page-title">
            <p class="eyebrow">PC Catalog</p>

            <h1 id="page-title">
                Build your dream PC.
            </h1>

            <p class="hero-description">
                Find the best parts for your PC build.
                Browse the catalog, compare prices,
                and add your items to the cart.
            </p>
        </section>

        <div class="shop-layout">
            <section id="catalog" class="catalog-column">
                <FilterBar
                    :filters="filters"
                    @update:filters="Object.assign(filters, $event)"
                    @reset="resetFilters"
                />

                <section aria-labelledby="catalog-heading">
                    <div class="results-header">
                        <div>
                            <p class="eyebrow">Components</p>
                            <h2 id="catalog-heading">Browse Parts</h2>
                        </div>

                        <p
                          class="results-summary"
                          role="status"
                          aria-live="polite"
                          aria-atomic="true"
                        >
                          {{ filteredParts.length }} parts found
                        </p>
                    </div>

                    <EmptyState
                        v-if="filteredParts.length === 0"
                        @reset="resetFilters"
                    />

                    <div v-else class="product-grid">
                        <PartCard
                          v-for="part in filteredParts"
                          :key="part.id"
                          :part="part"
                          @add="addToCart"
                        />
                    </div>
                </section>
            </section>
        </div>
    </main>

    <CartDrawer
      :open="isCartOpen"
      :items="cartItems"
      :subtotal="cartSubTotal"
      @close="closeCart"
      @change-quantity="changeQuantity"
      @remove="removeFromCart"
      @clear="clearCart"
      @checkout="openProfile"
    />

    <ProfileModal
      :open="isProfileOpen"
      @close="closeProfile"
    />

    <p
      class="live-status"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {{ liveMessage }}
    </p>

    <footer class="site-footer">
        <div class="footer-inner">
            <span>PC Parts</span>
            <span>PC Parts Catalog Prototype</span>
        </div>
    </footer>
</template>