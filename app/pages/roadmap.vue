<template>
  <StoryPage
    :page="page"
    crumb="Roadmap"
  />
</template>

<script setup lang="ts">
const { data } = await useAsyncData('roadmap', () => queryCollection('roadmap').first())

if (!data.value) {
  throw createError({ statusCode: 404, statusMessage: 'Roadmap page not found', fatal: true })
}

const page = computed(() => data.value!)

usePageSeo({
  title: 'Lunar Linux roadmap',
  description: page.value.description
})
</script>
