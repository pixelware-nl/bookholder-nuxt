<template>
  <div class="bg-black text-white min-h-screen flex flex-col justify-between items-center">
    <!-- sidebar + content -->
    <div class="w-full flex flex-col md:flex-row">
      <!-- sidebar -->
      <div class="w-full md:w-1/10 px-4 py-8 h-screen">
        <h1 class="text-2xl font-bold mb-4 ps-4">Pixelware<span class="text-red-500">.</span></h1>
        <ul class="space-y-2">
          <li>
            <SidebarLink to="/users">Users</SidebarLink>
          </li>
          <li>
            <SidebarLink to="/products">Products</SidebarLink>
          </li>
          <li>
            <SidebarLink to="/orders">Orders</SidebarLink>
          </li>
        </ul>
      </div>
      <!-- content -->
      <div class="w-full md:w-9/10 m-4 ml-0 rounded-xl bg-neutral-950 p-6">
        <slot />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
</script>