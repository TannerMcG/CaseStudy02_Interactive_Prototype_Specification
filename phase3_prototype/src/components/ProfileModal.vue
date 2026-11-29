<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import type { ProfileErrors, ProfileForm } from '../types/hardware'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ (event: 'close'): void }>()

const form = reactive<ProfileForm>({
    name: '',
    email: '',
    phone: '',
    address: '',
    zip: ''
})
const errors = reactive<ProfileErrors>({})
const isSubmitting = ref(false)
const successMessage = ref('')
const modal = ref<HTMLElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)

function handleKeydown(event: KeyboardEvent): void {
    if (!props.open) return

    if (event.key === 'Escape') {
        event.preventDefault()
        emit('close')
        return
    }

    if (event.key !== 'Tab' || !modal.value) return

    const focusable = Array.from(
        modal.value.querySelectorAll<HTMLElement>(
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

function validateField(field: keyof ProfileForm): void {
    const value = form[field].trim()
    let error = ''

    if (!value) error = 'This field is required'
    if (field === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = 'Enter a valid email address'
    }
    if (field === 'zip' && value && !/^\d{5}(-\d{4})?$/.test(value)) {
        error = 'Enter a valid ZIP code'
    }
    if (field === 'phone' && value && !/^[\d\s().-]{7,}$/.test(value)) {
        error = 'Enter a valid phone number'
    }

    if (error) errors[field] = error
    else delete errors[field]
}

function validateForm(): void {
    ;(['name', 'email', 'phone', 'address', 'zip'] as Array<keyof ProfileForm>)
        .forEach(validateField)
}

const isValid = computed(() => {
    return (
        Object.values(form).every((value) => value.trim().length > 0) &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
        /^\d{5}(-\d{4})?$/.test(form.zip) &&
        /^[\d\s().-]{7,}$/.test(form.phone)
    )
})

async function submitForm(): Promise<void> {
    validateForm()
    if (Object.keys(errors).length > 0) return

    isSubmitting.value = true
    successMessage.value = ''
    await new Promise((resolve) => setTimeout(resolve, 1200))
    isSubmitting.value = false
    successMessage.value = 'Profile and shipping information saved.'
}

watch(() => props.open, (open) => {
    if (open) {
        successMessage.value = ''
        requestAnimationFrame(() => closeButton.value?.focus())
    }
})
</script>

<template>
    <div v-if="open" class="modal-backdrop" @click.self="$emit('close')">
        <section ref="modal" class="profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-heading">
            <div class="drawer-header">
                <h2 id="profile-heading">Shipping & Billing</h2>
                <button ref="closeButton" type="button" class="icon-button" aria-label="Close profile form" @click="$emit('close')">X</button>
            </div>

            <p v-if="successMessage" class="success-banner" role="status">{{ successMessage }}</p>

            <form novalidate :aria-busy="isSubmitting" @submit.prevent="submitForm">
                <div v-for="field in (['name', 'email', 'phone', 'address', 'zip'] as const)" :key="field" class="field-group">
                    <label :for="`profile-${field}`">{{ field === 'zip' ? 'ZIP code' : field.charAt(0).toUpperCase() + field.slice(1) }}</label>
                    <input
                        :id="`profile-${field}`"
                        v-model="form[field]"
                        :type="field === 'email' ? 'email' : 'text'"
                        required
                        :autocomplete="field === 'name' ? 'name' : field === 'email' ? 'email' : field === 'address' ? 'street-address' : field === 'zip' ? 'postal-code' : 'tel'"
                        :aria-invalid="Boolean(errors[field])"
                        :aria-describedby="errors[field] ? `error-${field}` : undefined"
                        @blur="validateField(field)"
                        @input="validateField(field)"
                    >
                    <span v-if="errors[field]" :id="`error-${field}`" class="field-error" role="alert">{{ errors[field] }}</span>
                </div>

                <button type="submit" class="primary-button" :disabled="!isValid || isSubmitting">
                    <span v-if="isSubmitting" class="button-spinner" aria-hidden="true"></span>
                    {{ isSubmitting ? 'Saving...' : 'Save Profile' }}
                </button>
            </form>
        </section>
    </div>
</template>