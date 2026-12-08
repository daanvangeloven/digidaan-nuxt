<script setup lang="ts">
import { articles } from '~/data/articles';
</script>

<template>
  <div class="p-5 mb-5 flex flex-col gap-4 overflow-y-auto max-w-[70vw] max-h-[70vh] max-md:max-w-full max-sm:max-h-none">
    <h1 class="text-2xl font-bold">
      Articles
    </h1>
    <ul class="flex flex-col gap-4">
      <li v-for="article in articles" :key="article.slug" class="flex flex-col gap-1">
        <a :href="`/articles/${article.slug}`" class="text-sm font-bold underline">
          {{ article.title }}
        </a>
        <p class="text-xs">
          {{ article.description }}
        </p>
      </li>
    </ul>
  </div>
</template>
