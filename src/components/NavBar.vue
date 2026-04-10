<template>
  <nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="(scrolled||solid) ? 'bg-white shadow-sm border-b border-gray-100' : 'bg-transparent'">
    <div class="gs-container flex items-center h-16 gap-6">
      <RouterLink to="/" class="gs-logo flex-shrink-0" :class="(scrolled||solid)?'':'gs-logo-dark'">
        <img src="@/assets/photos/logo.png" alt="logo" class="gs-logo-img" :class="(scrolled||solid)?'':'gs-logo-img-dark'"/>
        <span class="gs-logo-go">Go&nbsp;</span><span class="gs-logo-sn">S&nbsp;Nami</span><span class="gs-logo-dot"/>
      </RouterLink>

      <div class="hidden md:flex items-center gap-6 ml-auto">
        <RouterLink v-for="l in links" :key="l.id" :to="l.to"
          class="text-sm font-medium transition-colors duration-200"
          :style="(scrolled||solid)?'font-family:var(--font-ui);color:var(--color-text-muted)':'font-family:var(--font-ui);color:rgba(255,255,255,0.75)'"
          @mouseenter="e=>e.target.style.color=(scrolled||solid)?'var(--color-text)':'#fff'"
          @mouseleave="e=>e.target.style.color=(scrolled||solid)?'var(--color-text-muted)':'rgba(255,255,255,0.75)'">
          {{ t('nav.'+l.id) }}
        </RouterLink>
      </div>

      <div class="hidden md:flex items-center gap-3 ml-3">
        <div class="gs-lang" :class="(scrolled||solid)?'':'gs-lang-dark'">
          <button v-for="l in ['ru','en','kz']" :key="l" :class="['gs-lang-btn',{active:lang===l}]" @click="$emit('update:lang',l)">{{ l.toUpperCase() }}</button>
        </div>
        <RouterLink to="/#contact" class="gs-btn gs-btn-orange gs-btn-sm">{{ t('nav.book') }}</RouterLink>
      </div>

      <button class="ml-auto flex flex-col gap-[5px] p-2 md:hidden" @click="mob=!mob">
        <span class="block w-5 h-0.5 rounded transition-all" :style="`background:${(scrolled||solid)?'var(--color-gray-800)':'#fff'};${mob?'transform:translateY(7px) rotate(45deg)':''}`"/>
        <span class="block w-5 h-0.5 rounded transition-all" :style="`background:${(scrolled||solid)?'var(--color-gray-800)':'#fff'};${mob?'opacity:0':''}`"/>
        <span class="block w-5 h-0.5 rounded transition-all" :style="`background:${(scrolled||solid)?'var(--color-gray-800)':'#fff'};${mob?'transform:translateY(-7px) rotate(-45deg)':''}`"/>
      </button>
    </div>

    <div v-show="mob" class="md:hidden bg-white border-t border-gray-100 px-6 pb-5 flex flex-col">
      <RouterLink v-for="l in links" :key="l.id" :to="l.to"
        class="py-3.5 border-b border-gray-100 text-sm text-gray-600" style="font-family:var(--font-ui)"
        @click="mob=false">{{ t('nav.'+l.id) }}</RouterLink>
      <div class="gs-lang my-4 self-start">
        <button v-for="l in ['ru','en','kz']" :key="l" :class="['gs-lang-btn',{active:lang===l}]" @click="$emit('update:lang',l);mob=false">{{ l.toUpperCase() }}</button>
      </div>
      <RouterLink to="/#contact" class="gs-btn gs-btn-orange self-start" @click="mob=false">{{ t('nav.book') }}</RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useTranslation } from '@/i18n/translations.js'

const props = defineProps({ lang: { type: String, default: 'ru' }, solid: { type: Boolean, default: false } })
defineEmits(['update:lang'])

const scrolled = ref(false)
const mob = ref(false)
const t = computed(() => useTranslation(props.lang))

const links = [
  { id: 'tours',        to: '/#tours' },
  { id: 'destinations', to: '/#destinations' },
  { id: 'about',        to: '/#why' },
  { id: 'contact',      to: '/#contact' },
]

function onScroll() { scrolled.value = window.scrollY > 55 }
onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>
