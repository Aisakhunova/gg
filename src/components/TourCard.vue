<template>
  <RouterLink :to="`/tour/${tour.slug}`" class="gs-card rounded-2xl overflow-hidden cursor-pointer group block" style="text-decoration:none">
    <div class="relative overflow-hidden" style="height:220px">
      <img :src="src" :alt="title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" :style="`object-position:center ${pos}`"/>
      <div class="absolute inset-0" style="background:linear-gradient(to top,rgba(0,0,0,0.55) 0%,transparent 60%)"/>
      <span class="absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold text-white" :style="`font-family:var(--font-ui);background:var(--color-${tour.tagColor})`">{{ tag }}</span>
      <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between">
        <span class="text-white text-lg">{{ tour.countryFlag }}</span>
        <span class="rounded-full px-2.5 py-1 text-xs font-bold" style="background:rgba(0,0,0,0.5);color:rgba(255,255,255,0.9);font-family:var(--font-ui)">{{ tour.days }} {{ daysWord }}</span>
      </div>
    </div>
    <div class="p-5">
      <p class="text-xs font-semibold mb-1 uppercase tracking-wide" style="font-family:var(--font-ui);color:var(--color-text-faint)">{{ subtitle }}</p>
      <h3 class="mb-2" style="font-family:var(--font-display);font-size:1.2rem;font-weight:700;color:var(--color-text);line-height:1.2">{{ title }}</h3>
      <p class="text-sm leading-relaxed mb-4" style="color:var(--color-text-muted)">{{ desc }}</p>
      <ul class="flex flex-col gap-1.5 mb-5">
        <li v-for="h in highlights.slice(0,3)" :key="h" class="flex items-center gap-2 text-xs" style="color:var(--color-text-muted)">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" :style="`color:var(--color-${tour.tagColor})`"><path d="M20 6L9 17l-5-5"/></svg>
          {{ h }}
        </li>
      </ul>
      <div class="flex items-center justify-between pt-4" style="border-top:1px solid var(--color-border)">
        <div>
          <div class="text-xs uppercase tracking-wider" style="font-family:var(--font-ui);color:var(--color-text-faint)">{{ fromLabel }}</div>
          <div style="font-family:var(--font-display);font-size:1.4rem;font-weight:700;color:var(--color-text);line-height:1.1">{{ price }}</div>
        </div>
        <span class="gs-btn gs-btn-sm pointer-events-none" :class="`gs-btn-${tour.tagColor}`">
          {{ viewLabel }}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { photoCatalog } from '@/data/tours.js'

const PP = {
  charyn1:'40%',charyn2:'35%',kolsai:'20%',group_samarkand:'30%',group_tashkent:'20%',
  guide_castle:'15%',kyrg_bridge:'30%',kaiyndy1:'40%',kaiyndy2:'35%',kolsai2:'35%',
  kolsai3:'20%',charyn_river:'40%',black_canyon:'30%',almaty_medeu:'35%',
  almaty_city:'40%',almaty_koktobe:'20%',drive_kyrg:'30%',drive_mosque:'25%',
  drive_mountains:'30%',wow2d_kaiyndy:'30%',wow2d_charyn:'35%',wow2d_charyn2:'30%',
}

const p = defineProps({ tour: Object, lang: { type:String, default:'ru' } })

const src      = computed(() => photoCatalog[p.tour.coverPhoto] || '')
const pos      = computed(() => PP[p.tour.coverPhoto] || '35%')
const title    = computed(() => p.tour.title[p.lang]     || p.tour.title.ru)
const subtitle = computed(() => p.tour.subtitle[p.lang]  || p.tour.subtitle.ru)
const desc     = computed(() => p.tour.description[p.lang]|| p.tour.description.ru)
const tag      = computed(() => p.tour.tag[p.lang]       || p.tour.tag.ru)
const highlights = computed(() => p.tour.highlights[p.lang] || p.tour.highlights.ru)
const n = computed(() => p.tour.days)
const daysWord = computed(() => ({ru: n.value===1?'день':n.value<5?'дня':'дней', en: n.value===1?'day':'days', kz:'күн'}[p.lang]||'days'))
const fromLabel = computed(() => ({ru:'Стоимость',en:'From',kz:'Бастап'}[p.lang]))
const viewLabel = computed(() => ({ru:'Подробнее',en:'View Tour',kz:'Толығырақ'}[p.lang]))
const price     = computed(() => p.tour.currency==='₸' ? p.tour.price.toLocaleString('ru-RU')+' ₸' : p.tour.currency+p.tour.price.toLocaleString())
</script>
