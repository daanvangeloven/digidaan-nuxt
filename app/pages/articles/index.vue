<script setup lang="ts">
import { articles } from '~/data/articles';

definePageMeta({ layout: 'article' });

const title = 'Articles – Daan van Geloven';
const description = 'Articles by Daan van Geloven about the products he builds, including Combie and indoorgolfsimulator.nl.';

useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogUrl: 'https://digidaan.io/articles' });
useHead({ link: [{ rel: 'canonical', href: 'https://digidaan.io/articles' }] });
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">
      Articles
    </h1>
    <ul class="flex flex-col gap-5">
      <li v-for="article in articles" :key="article.slug">
        <NuxtLink :to="`/articles/${article.slug}`" class="text-base font-bold underline">
          {{ article.title }}
        </NuxtLink>
        <p class="text-xs text-w95-dark-gray mt-1">
          {{ article.date }}
        </p>
        <p class="text-sm mt-1">
          {{ article.description }}
        </p>
      </li>
    </ul>
  </div>
</template>
