<script setup lang="ts">
const route = useRoute();
</script>

<template>
  <nav aria-label="Основная навигация" class="flex gap-1">
    <UiButton as-child variant="secondary" size="lg">
      <NuxtLink
        to="/app/login"
        :aria-current="route.path === '/app/login' ? 'page' : undefined"
      >
        Sign In
      </NuxtLink>
    </UiButton>

    <UiButton as-child size="lg">
      <NuxtLink
        to="/app/register"
        :aria-current="route.path === '/app/register' ? 'page' : undefined"
      >
        Sign Up
      </NuxtLink>
    </UiButton>
  </nav>
</template>
