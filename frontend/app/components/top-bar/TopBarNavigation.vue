<script setup lang="ts">
const isAuthenticated = useIsAuthenticated();
</script>

<template>
  <div class="flex h-9 min-w-44 items-center justify-end">
    <TopBarNavigationAuth v-if="isAuthenticated" />
    <TopBarNavigationUnauth v-else />
  </div>
</template>
