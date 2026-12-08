<script setup lang="ts">
import { articles, findArticle } from '~/data/articles';

definePageMeta({ layout: 'article' });

const route = useRoute();
const article = findArticle(route.params.slug as string);

if (!article) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true });
}

const url = `https://digidaan.io/articles/${article.slug}`;
const related = articles.filter(a => a.slug !== article.slug && a.project === article.project);

useSeoMeta({
  title: `${article.title} – Daan van Geloven`,
  description: article.description,
  ogTitle: article.title,
  ogDescription: article.description,
  ogType: 'article',
  ogUrl: url,
});

useHead({
  link: [{ rel: 'canonical', href: url }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        'headline': article.title,
        'description': article.description,
        'datePublished': article.date,
        'url': url,
        'author': { '@type': 'Person', 'name': 'Daan van Geloven', 'url': 'https://digidaan.io' },
      }),
    },
  ],
});
</script>

<template>
  <article v-if="article">
    <h1 class="text-2xl font-bold">
      {{ article.title }}
    </h1>
    <p class="text-xs text-w95-dark-gray mt-1 mb-5">
      Daan van Geloven · {{ article.date }}
    </p>
    <!-- eslint-disable-next-line vue/no-v-html -- trusted HTML from app/data/articles.ts -->
    <div class="article-body" v-html="article.body" />
    <div v-if="related.length" class="mt-8 pt-4 border-t border-w95-dark-gray">
      <h2 class="text-base font-bold mb-2">
        Related
      </h2>
      <ul class="text-sm list-disc list-inside">
        <li v-for="r in related" :key="r.slug">
          <NuxtLink :to="`/articles/${r.slug}`" class="underline">
            {{ r.title }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.article-body :deep(p),
.article-body :deep(ul),
.article-body :deep(ol),
.article-body :deep(table) {
  font-size: 0.875rem;
  line-height: 1.6;
  margin-bottom: 1rem;
}
.article-body :deep(h2) {
  font-size: 1.125rem;
  font-weight: bold;
  margin: 1.5rem 0 0.5rem;
}
.article-body :deep(ul) {
  list-style: disc;
  padding-left: 1.25rem;
}
.article-body :deep(ol) {
  list-style: decimal;
  padding-left: 1.25rem;
}
.article-body :deep(li) {
  margin-bottom: 0.35rem;
}
.article-body :deep(a) {
  text-decoration: underline;
}
.article-body :deep(table) {
  border-collapse: collapse;
  width: 100%;
}
.article-body :deep(th),
.article-body :deep(td) {
  border: 1px solid #808080;
  padding: 0.25rem 0.5rem;
  text-align: left;
}
.article-body :deep(th) {
  background: #c0c0c0;
}
</style>
