<script setup lang="ts">
const colorMode = useColorMode();

const authenticated: boolean = true;
const layout = authenticated ? 'default' : 'auth';

onBeforeMount(() => {
  colorMode.preference = 'system';
});
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout :name="layout">
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
