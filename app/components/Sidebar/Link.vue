<template>
  <NuxtLink
    :to="to"
    :class="'block px-4 py-2 rounded hover:bg-neutral-800 ' + (isActive ? 'bg-neutral-950' : '')"
  >
    <slot/>
  </NuxtLink>
</template>
<script setup lang="ts">
import { useRoute } from 'vue-router'

const { to } = defineProps<{
  to: string
}>()

const route = useRoute()

const isActive = computed(() => route.path === to)
</script>