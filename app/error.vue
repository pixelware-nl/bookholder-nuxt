<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
</script>

<template>
    <div class="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
        <h1 class="mb-4 text-5xl font-bold">Oops!</h1>
        <p class="mb-2 text-lg">An error occurred:</p>
        <pre class="mb-4 rounded bg-muted p-4 text-left text-sm">{{ props.error.message }}</pre>
        <NuxtLink to="/" class="text-primary hover:underline">Go back to Home</NuxtLink>
    </div>
</template>