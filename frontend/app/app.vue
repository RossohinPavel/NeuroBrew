<script setup lang="ts">
import { useListChangelog } from "~/api/generated/endpoints/metadata/metadata";
import { lookupUser } from "~/api/generated/endpoints/users/users";


const { data: user, error: userError } = await useAsyncData("lookup-user-test", () =>
  lookupUser({ username: "test" }),
);

const {
  data: changelog,
  error: changelogError,
  isFetching,
  refetch,
} = useListChangelog({ query: { enabled: false } });
</script>

<template>
  <NuxtRouteAnnouncer />

  <main class="mx-auto flex max-w-2xl flex-col gap-8 p-6">
    <section class="space-y-2">
      <h1 class="text-xl font-semibold">
        Пользователь test
      </h1>
      <p v-if="userError" role="alert">
        {{ userError.message }}
      </p>
      <p v-else-if="user">
        {{ user.username }} · ID {{ user.id }}
      </p>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold">
        Ченджлог
      </h2>
      <UiButton :disabled="isFetching" @click="refetch()">
        {{ isFetching ? "Загрузка…" : "Загрузить ченджлог" }}
      </UiButton>

      <p v-if="changelogError" role="alert">
        {{ changelogError.message ?? "Не удалось загрузить ченджлог" }}
      </p>
      <p v-else-if="changelog?.length === 0">
        Записей пока нет.
      </p>
      <ul v-else-if="changelog" class="list-disc space-y-1 pl-5">
        <li v-for="entry in changelog" :key="entry.id">
          {{ entry.title }}
        </li>
      </ul>
    </section>
  </main>
</template>
