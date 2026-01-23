<script lang="ts">
export const description = "An inset sidebar with secondary navigation."
export const iframeHeight = "800px"
</script>

<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <header class="flex h-16 shrink-0 items-center gap-2">
        <div class="flex items-center gap-2 px-4">
          <SidebarTrigger class="-ml-1" />
          <BreadcrumbNav 
            :breadcrumbItems="[{ label: 'Home', url: '#' }, { label: 'Library', url: '#' }]"
            currentPage="Data"
          />
        </div>
      </header>
      <slot />
    </SidebarInset>
  </SidebarProvider>
</template>
