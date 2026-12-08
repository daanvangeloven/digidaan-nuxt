<template>
  <div class="min-h-screen bg-w95-teal font-w95 py-8 px-4 max-sm:p-0">
    <div class="max-w-3xl mx-auto bg-w95-gray w95-button-border">
      <div class="bg-w95-blue text-white h-6 flex items-center justify-between text-[11px] px-1.5 select-none">
        <span>Articles - Digidaan DaanOS '02</span>
        <NuxtLink to="/" class="bg-w95-gray text-black w-4 h-4 flex items-center justify-center text-[10px] font-bold no-underline w95-button-border" aria-label="Back to desktop">
          ✖
        </NuxtLink>
      </div>
      <nav class="flex gap-3 px-2 py-1 text-xs border-b border-w95-dark-gray">
        <NuxtLink to="/" class="text-black no-underline hover:underline">
          Desktop
        </NuxtLink>
        <NuxtLink to="/articles" class="text-black no-underline hover:underline">
          All articles
        </NuxtLink>
        <NuxtLink to="/projects" class="text-black no-underline hover:underline">
          Projects
        </NuxtLink>
      </nav>
      <div class="m-2 bg-white w95-border-inverse p-6 max-sm:p-4">
        <slot />
      </div>
    </div>
  </div>
</template>

<style>
@font-face {
  font-family: "Windows 95";
  src: url("../assets/fonts/w-95-sans-serif.woff") format("woff");
  font-weight: 400;
  font-style: normal;
}
</style>
