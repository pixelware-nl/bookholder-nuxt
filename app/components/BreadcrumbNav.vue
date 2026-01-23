<script setup lang="ts">
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

const { breadcrumbItems, currentPage } = defineProps<{
    breadcrumbItems?: Array<{ label: string; url: string }>
    currentPage: string
}>();

</script>

<template>
    <Separator
        orientation="vertical"
        class="mr-2 data-[orientation=vertical]:h-4"
    />
    <Breadcrumb>
        <BreadcrumbList>
            <div v-for="breadcrumb in breadcrumbItems" :key="breadcrumb.url" class="flex flex-row items-center gap-2">
                <BreadcrumbItem class="pb-1">
                    <BreadcrumbLink :href="breadcrumb.url">
                        {{ breadcrumb.label }}
                    </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
            </div>
            <BreadcrumbItem class="pb-1">
                <BreadcrumbPage>{{ currentPage }}</BreadcrumbPage>
            </BreadcrumbItem>
        </BreadcrumbList>
    </Breadcrumb>
</template>