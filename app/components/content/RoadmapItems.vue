<!--
  The features of one release on the roadmap page (`::roadmap-items` in MDC, items in its YAML
  block): one row each, with a moon that fills up with the item's status (app/utils/roadmapStatus.ts).
  `backticks` in the text become inline code; `to` links the title to its issue or repository.
-->
<template>
  <ul class="not-prose my-8 list-none border-b border-white/10 p-0">
    <li
      v-for="item in rows"
      :key="item.title"
      class="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-t border-white/10 py-5 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-x-6"
    >
      <MoonPhaseIcon
        :phase="item.phase"
        class="h-10 w-10 sm:h-12 sm:w-12"
      />
      <div>
        <div class="flex flex-wrap items-baseline justify-between gap-x-4">
          <h3 class="text-lg font-semibold text-white">
            <!-- The span keeps main.css's `.prose h3 > a` (anchor links, no underline) off this link -->
            <span v-if="item.to"><a
              :href="item.to"
              class="underline decoration-white/40 underline-offset-4 hover:text-indigo-200 hover:decoration-indigo-200"
            >{{ item.title }}</a></span>
            <template v-else>
              {{ item.title }}
            </template>
          </h3>
          <p
            class="text-sm font-medium"
            :class="item.status === 'planned' ? 'text-gray-450' : 'text-indigo-200'"
          >
            {{ item.label }}
          </p>
        </div>
        <p class="mt-1 text-base text-gray-400">
          <!-- One element per part, so no whitespace sneaks in before punctuation -->
          <template
            v-for="(part, index) in splitInlineCode(item.text)"
            :key="index"
          >
            <code
              v-if="part.code"
              class="rounded bg-white/5 px-1.5 py-0.5 text-sm text-indigo-200"
              v-text="part.text"
            />
            <span
              v-else
              v-text="part.text"
            />
          </template>
        </p>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
type RoadmapItem = { title: string, status: RoadmapStatus, text: string, to?: string }

const props = defineProps<{ items: RoadmapItem[] }>()

const rows = computed(() => props.items.map(item => ({ ...item, ...roadmapStatus(item.status) })))
</script>
