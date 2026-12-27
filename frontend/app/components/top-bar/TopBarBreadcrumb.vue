<script setup lang="ts">
import logoUrl from "~/assets/images/neurobrew.svg";


const route = useRoute();

const crumbs = computed(() => {
  const path = route.path;
  const [, first, second] = path.split("/");

  if (!first) {
    return [];
  }

  if (first === "app") {
    return second ? [{ label: second, to: `/app/${second}`, current: true }] : [];
  }

  const userPath = `/${first}`;
  const items = [{ label: first, to: userPath, current: path === userPath }];

  if (second) {
    const projectPath = `${userPath}/${second}`;
    items.push({ label: second, to: projectPath, current: path === projectPath });
  }

  return items;
});
</script>

<template>
  <UiBreadcrumb aria-label="Хлебные крошки">
    <UiBreadcrumbList>
      <UiBreadcrumbItem>
        <UiBreadcrumbLink as-child>
          <NuxtLink to="/">
            <img
              :src="logoUrl"
              width="188"
              height="28"
              alt="NeuroBrew"
            >
          </NuxtLink>
        </UiBreadcrumbLink>
      </UiBreadcrumbItem>

      <template v-for="crumb in crumbs" :key="crumb.to">
        <UiBreadcrumbSeparator />
        <UiBreadcrumbItem>
          <UiBreadcrumbLink as-child>
            <NuxtLink
              :to="crumb.to"
              :class="{ 'text-foreground': crumb.current }"
              :aria-current="crumb.current ? 'page' : undefined"
            >
              {{ crumb.label }}
            </NuxtLink>
          </UiBreadcrumbLink>
        </UiBreadcrumbItem>
      </template>
    </UiBreadcrumbList>
  </UiBreadcrumb>
</template>
