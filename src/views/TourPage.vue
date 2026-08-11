<template>
  <div style="background:var(--color-bg);min-height:100vh">
    <NavBar :lang="lang" solid @update:lang="lang=$event"/>

    <div v-if="!tour" class="flex flex-col items-center justify-center min-h-screen gap-4 pt-16 text-center px-6">
      <div class="text-5xl">🗺️</div>
      <h1 style="font-family:var(--font-display);font-size:1.8rem;color:var(--color-text)">
        {{ lang==='ru'?'Тур не найден':lang==='kz'?'Тур табылмады':'Tour not found' }}
      </h1>
      <RouterLink to="/" class="gs-btn gs-btn-orange">← {{ lang==='ru'?'На главную':lang==='kz'?'Басты бетке':'Back home' }}</RouterLink>
    </div>

    <template v-else>
      <!-- HERO with slideshow -->
      <section class="relative overflow-hidden" style="height:clamp(380px,55vw,600px)">
        <div class="absolute inset-0">
          <img v-for="(key,i) in tour.photos" :key="key"
            :src="photoCatalog[key]"
            :alt="lv(tour.title)"
            class="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
            :style="`opacity:${i===activePhoto?1:0};object-position:center ${PP[key]||'35%'}`"/>
        </div>
        <div class="absolute inset-0" style="background:linear-gradient(to top,rgba(0,0,0,0.88) 0%,rgba(0,0,0,0.3) 50%,rgba(0,0,0,0.15) 100%)"/>
        <div class="absolute inset-0" style="background:linear-gradient(to right,rgba(0,0,0,0.35) 0%,transparent 60%)"/>

        <!-- Dots -->
        <div v-if="tour.photos.length>1" class="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          <button v-for="(_,i) in tour.photos" :key="i"
            class="rounded-full transition-all duration-200"
            :style="`width:${i===activePhoto?'24px':'8px'};height:8px;background:${i===activePhoto?'var(--color-orange)':'rgba(255,255,255,0.4)'}`"
            @click="activePhoto=i"/>
        </div>

        <div class="absolute inset-0 flex flex-col justify-end z-10" style="padding:0 clamp(1.25rem,5vw,4rem) 2.5rem">
          <div class="max-w-[1240px] mx-auto w-full">
            <RouterLink to="/" class="inline-flex items-center gap-2 mb-5 text-sm self-start rounded-lg px-3 py-1.5"
              style="font-family:var(--font-ui);color:rgba(255,255,255,0.75);background:rgba(0,0,0,0.3);backdrop-filter:blur(4px)">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
              {{ lang==='ru'?'Все туры':lang==='kz'?'Барлық турлар':'All tours' }}
            </RouterLink>
            <div class="flex flex-wrap items-center gap-3 mb-3">
              <span class="rounded-full px-3 py-1 text-sm font-bold text-white" :style="`font-family:var(--font-ui);background:var(--color-${tour.tagColor})`">{{ lv(tour.tag) }}</span>
              <span class="text-2xl">{{ tour.countryFlag }}</span>
              <span class="text-sm font-semibold px-3 py-1 rounded-full" style="font-family:var(--font-ui);background:rgba(0,0,0,0.4);color:rgba(255,255,255,0.9);backdrop-filter:blur(4px)">{{ tour.days }} {{ daysWord }}</span>
            </div>
            <h1 style="font-family:var(--font-display);font-size:clamp(1.9rem,5vw,3.2rem);font-weight:700;color:#fff;line-height:1.1;margin-bottom:0.4rem">{{ lv(tour.title) }}</h1>
            <p style="font-size:1rem;color:rgba(255,255,255,0.7)">{{ lv(tour.subtitle) }}</p>
          </div>
        </div>
      </section>

      <!-- CONTENT -->
      <div class="gs-container py-10 md:py-14">
        <div class="grid gap-8 lg:gap-12" style="grid-template-columns:1fr minmax(0,360px);align-items:start">

          <!-- LEFT -->
          <div class="flex flex-col gap-8">
            <!-- Description -->
            <p style="font-size:1.05rem;color:var(--color-text-muted);line-height:1.8">{{ lv(tour.description) }}</p>

            <!-- Highlights -->
            <div class="rounded-2xl p-6" style="background:var(--color-gray-50);border:1.5px solid var(--color-border)">
              <h2 class="mb-4 text-xs font-bold uppercase tracking-widest" style="font-family:var(--font-ui);color:var(--color-text-muted)">
                {{ lang==='ru'?'Что вас ждёт':lang==='kz'?'Сізді не күтеді':'What awaits you' }}
              </h2>
              <ul class="grid gap-3" :class="lvArr(tour.highlights).length>3?'md:grid-cols-2':''">
                <li v-for="h in lvArr(tour.highlights)" :key="h" class="flex items-start gap-3 text-sm" style="color:var(--color-text)">
                  <svg class="mt-0.5 flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" :style="`color:var(--color-${tour.tagColor})`"><path d="M20 6L9 17l-5-5"/></svg>
                  {{ h }}
                </li>
              </ul>
            </div>

            <!-- Bonus locations (drive tour) -->
            <div v-if="tour.bonusLocations" class="flex items-start gap-3 p-4 rounded-xl" style="background:#FFFBEB;border:1.5px solid rgba(232,135,58,0.25)">
              <span style="font-size:1.2rem;flex-shrink:0">🎁</span>
              <div>
                <p class="font-bold text-sm mb-2" style="font-family:var(--font-ui);color:var(--color-orange-dark)">{{ lang==='ru'?'Бонус-локации':lang==='kz'?'Бонус локациялар':'Bonus locations' }}</p>
                <ul class="flex flex-col gap-1">
                  <li v-for="b in lvArr(tour.bonusLocations)" :key="b" class="text-sm" style="color:var(--color-orange-dark)">• {{ b }}</li>
                </ul>
              </div>
            </div>

            <!-- Includes / Excludes -->
            <div v-if="tour.includes" class="grid md:grid-cols-2 gap-5">
              <div>
                <h2 class="mb-3 text-xs font-bold uppercase tracking-widest" style="font-family:var(--font-ui);color:var(--color-text-muted)">{{ lang==='ru'?'Включено':lang==='kz'?'Кіреді':'Included' }}</h2>
                <ul class="flex flex-col gap-2.5">
                  <li v-for="inc in lvArr(tour.includes)" :key="inc" class="flex items-start gap-2.5 text-sm leading-snug" style="color:var(--color-text-muted)">
                    <svg class="mt-0.5 flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="color:var(--color-green)"><path d="M20 6L9 17l-5-5"/></svg>{{ inc }}
                  </li>
                </ul>
              </div>
              <div v-if="tour.excludes">
                <h2 class="mb-3 text-xs font-bold uppercase tracking-widest" style="font-family:var(--font-ui);color:var(--color-text-muted)">{{ lang==='ru'?'Не включено':lang==='kz'?'Кірмейді':'Not included' }}</h2>
                <ul class="flex flex-col gap-2.5">
                  <li v-for="ex in lvArr(tour.excludes)" :key="ex" class="flex items-start gap-2.5 text-sm leading-snug" style="color:var(--color-text-muted)">
                    <svg class="mt-0.5 flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="color:var(--color-text-faint)"><path d="M18 6L6 18M6 6l12 12"/></svg>{{ ex }}
                  </li>
                </ul>
              </div>
            </div>

            <!-- Kids price -->
            <div v-if="tour.priceKids" class="flex items-start gap-3 p-4 rounded-xl" style="background:var(--color-orange-pale);border:1.5px solid rgba(232,135,58,0.25)">
              <span style="font-size:1.2rem;flex-shrink:0">👶</span>
              <p style="font-size:0.875rem;color:var(--color-orange-dark);line-height:1.55">{{ lv(tour.priceKids) }}</p>
            </div>

            <!-- Accommodation (2-day tour) -->
            <div v-if="tour.accommodation" class="flex items-start gap-3 p-4 rounded-xl" style="background:var(--color-blue-pale);border:1.5px solid rgba(30,107,175,0.2)">
              <span style="font-size:1.2rem;flex-shrink:0">🏠</span>
              <div>
                <p class="font-bold text-sm mb-1" style="font-family:var(--font-ui);color:var(--color-blue-dark)">{{ lang==='ru'?'Размещение':lang==='kz'?'Тұру':'Accommodation' }}</p>
                <p style="font-size:0.875rem;color:var(--color-blue-dark);line-height:1.55">{{ lv(tour.accommodation) }}</p>
              </div>
            </div>

            <!-- Schedule -->
            <div v-if="tour.schedule">
              <h2 class="mb-4 text-xs font-bold uppercase tracking-widest" style="font-family:var(--font-ui);color:var(--color-text-muted)">{{ lang==='ru'?'Программа тура':lang==='kz'?'Тур бағдарламасы':'Tour Programme' }}</h2>
              <div class="rounded-2xl overflow-hidden" style="border:1.5px solid var(--color-border)">
                <div v-for="(row,i) in lvArr(tour.schedule)" :key="i"
                  class="flex gap-4 px-5 py-3"
                  :style="`border-bottom:${i<lvArr(tour.schedule).length-1?'1px solid var(--color-border)':'none'};background:${row.desc===''?'var(--color-gray-100)':i%2===0?'var(--color-white)':'var(--color-gray-50)'}`">
                  <span class="flex-shrink-0 font-bold" :style="`font-family:var(--font-ui);color:var(--color-${tour.tagColor});min-width:52px;font-size:0.78rem;padding-top:0.1rem`">{{ row.time }}</span>
                  <span class="text-sm leading-relaxed" :style="`color:${row.desc===''?'var(--color-text-muted)':'var(--color-text-muted)'};font-weight:${row.desc===''?'700':'400'}`">{{ row.desc||row.time }}</span>
                </div>
              </div>
            </div>

            <!-- Dates -->
            <div v-if="tour.dates">
              <h2 class="mb-4 text-xs font-bold uppercase tracking-widest" style="font-family:var(--font-ui);color:var(--color-text-muted)">{{ lang==='ru'?'Доступные даты':lang==='kz'?'Қол жетімді күндер':'Available Dates' }}</h2>
              <div class="rounded-2xl p-5" style="background:var(--color-green-pale);border:1.5px solid rgba(42,157,114,0.2)">
                <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div v-for="group in lvArr(tour.dates)" :key="group.month">
                    <p class="font-bold text-sm mb-1" style="font-family:var(--font-ui);color:var(--color-green-dark)">{{ group.month }}</p>
                    <p style="font-size:0.82rem;color:var(--color-green);line-height:1.55;overflow-wrap:anywhere">{{ group.dates }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Tips -->
            <div v-if="tour.tips" class="flex items-start gap-3 p-5 rounded-2xl" style="background:#FFFBEB;border:1.5px solid rgba(232,135,58,0.2)">
              <p style="font-size:0.875rem;color:var(--color-orange-dark);line-height:1.65">{{ lv(tour.tips) }}</p>
            </div>

            <!-- Gallery -->
            <div v-if="tour.photos.length>1">
              <h2 class="mb-4 text-xs font-bold uppercase tracking-widest" style="font-family:var(--font-ui);color:var(--color-text-muted)">{{ lang==='ru'?'Фотогалерея':lang==='kz'?'Фотогалерея':'Gallery' }}</h2>
              <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                <div v-for="(key,i) in tour.photos" :key="key"
                  class="rounded-xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
                  :style="`height:${i===0?'200px':'155px'};${i===0?'grid-column:1/3;':''};border:1px solid var(--color-border)`"
                  @click="activePhoto=i;window.scrollTo({top:0,behavior:'smooth'})">
                  <img :src="photoCatalog[key]" :alt="`Photo ${i+1}`" class="w-full h-full object-cover" :style="`object-position:center ${PP[key]||'35%'}`"/>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT: sticky booking card (desktop only) -->
          <div class="hidden lg:block">
            <div class="sticky top-24 rounded-2xl overflow-hidden shadow-lg" style="border:1.5px solid var(--color-border)">
              <div class="p-6" :style="`background:var(--color-${tour.tagColor});color:#fff`">
                <p class="text-xs font-bold uppercase tracking-widest mb-1 opacity-75">{{ lang==='ru'?'Стоимость':lang==='kz'?'Бағасы':'Price' }}</p>
                <div style="font-family:var(--font-display);font-size:2.2rem;font-weight:700;line-height:1">{{ formatPrice(tour.price, tour.currency) }}</div>
                <p class="text-sm mt-1 opacity-75">{{ lang==='ru'?'/ человек':lang==='kz'?'/ адам':'/ person' }}</p>
              </div>
              <div class="p-6 bg-white flex flex-col gap-4">
                <div class="grid grid-cols-2 gap-3">
                  <div class="rounded-xl p-3 text-center" style="background:var(--color-gray-50);border:1px solid var(--color-border)">
                    <p class="text-xs mb-1" style="font-family:var(--font-ui);color:var(--color-text-faint);letter-spacing:0.08em">{{ lang==='ru'?'ДЛИТ.':'DAYS' }}</p>
                    <p style="font-family:var(--font-display);font-size:1.2rem;font-weight:700;color:var(--color-text)">{{ tour.days }} {{ daysWord }}</p>
                  </div>
                  <div class="rounded-xl p-3 text-center" style="background:var(--color-gray-50);border:1px solid var(--color-border)">
                    <p class="text-xs mb-1" style="font-family:var(--font-ui);color:var(--color-text-faint);letter-spacing:0.08em">{{ lang==='ru'?'МЕСТ':lang==='kz'?'ОРЫН':'SEATS' }}</p>
                    <p style="font-family:var(--font-display);font-size:1.2rem;font-weight:700;color:var(--color-text)">{{ tour.maxPersons }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 p-3 rounded-xl" style="background:var(--color-blue-pale);border:1px solid rgba(30,107,175,0.15)">
                  <span style="font-size:1rem;flex-shrink:0">📍</span>
                  <div>
                    <p class="text-xs font-bold" style="font-family:var(--font-ui);color:var(--color-blue-dark)">{{ lang==='ru'?'Выезд из':lang==='kz'?'Шығу':'Departs from' }}</p>
                    <p class="text-sm font-semibold" style="color:var(--color-blue-dark)">{{ lv(tour.departure) }}</p>
                  </div>
                </div>
                <div v-if="tour.meetPoint" class="flex items-start gap-3 p-3 rounded-xl" style="background:var(--color-gray-50);border:1px solid var(--color-border)">
                  <span style="font-size:1rem;flex-shrink:0;margin-top:0.1rem">🕐</span>
                  <p class="text-xs leading-relaxed" style="color:var(--color-text-muted)">{{ lv(tour.meetPoint) }}</p>
                </div>
                <a class="gs-btn gs-btn-green gs-btn-full" :href="waLink" target="_blank">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                  {{ lang==='ru'?'Забронировать':lang==='kz'?'Брондау':'Book Now' }}
                </a>
                <a class="gs-btn gs-btn-outline gs-btn-full" href="https://www.instagram.com/go.snami?igsh=aHVvM3o1aGt5Njdw" target="_blank">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  @go.snami
                </a>
              </div>
            </div>
          </div>

        </div>

        <!-- Other tours -->
        <div v-if="otherTours.length" class="mt-14">
          <div class="flex items-center justify-between mb-8">
            <h2 style="font-family:var(--font-display);font-size:clamp(1.4rem,2.5vw,2rem);font-weight:700;color:var(--color-text)">
              {{ lang==='ru'?'Другие туры':lang==='kz'?'Басқа турлар':'Other Tours' }}
            </h2>
            <RouterLink to="/#tours" class="gs-btn gs-btn-orange gs-btn-sm">{{ lang==='ru'?'Все туры':lang==='kz'?'Барлығы':'All tours' }}</RouterLink>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <RouterLink v-for="ot in otherTours" :key="ot.id" :to="`/tour/${ot.slug}`"
              class="gs-card rounded-2xl overflow-hidden group cursor-pointer" style="text-decoration:none">
              <div class="relative overflow-hidden" style="height:170px">
                <img :src="photoCatalog[ot.coverPhoto]" :alt="lv2(ot.title)"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  :style="`object-position:center ${PP[ot.coverPhoto]||'35%'}`"/>
                <div class="absolute inset-0" style="background:linear-gradient(to top,rgba(0,0,0,0.5),transparent 60%)"/>
                <span class="absolute top-3 left-3 rounded-full px-2.5 py-1 text-xs font-bold text-white" :style="`background:var(--color-${ot.tagColor});font-family:var(--font-ui)`">{{ lv2(ot.tag) }}</span>
              </div>
              <div class="p-4">
                <p class="text-xs mb-1" style="font-family:var(--font-ui);color:var(--color-text-faint)">{{ lv2(ot.subtitle) }}</p>
                <h3 class="mb-2" style="font-family:var(--font-display);font-size:1rem;font-weight:700;color:var(--color-text);line-height:1.2">{{ lv2(ot.title) }}</h3>
                <div class="flex items-center justify-between pt-3" style="border-top:1px solid var(--color-border)">
                  <span style="font-family:var(--font-display);font-size:1.2rem;font-weight:700;color:var(--color-text)">{{ formatPrice(ot.price, ot.currency) }}</span>
                  <span class="text-xs font-semibold" style="font-family:var(--font-ui);color:var(--color-orange)">{{ lang==='ru'?'Подробнее →':lang==='kz'?'Толығырақ →':'View →' }}</span>
                </div>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Mobile sticky bottom bar -->
      <div class="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4" style="background:var(--color-white);border-top:1px solid var(--color-border);box-shadow:0 -4px 20px rgba(0,0,0,0.1)">
        <div class="flex items-center gap-3 max-w-lg mx-auto">
          <div>
            <p class="text-xs" style="font-family:var(--font-ui);color:var(--color-text-faint)">{{ lang==='ru'?'Стоимость':lang==='kz'?'Бағасы':'Price' }}</p>
            <p style="font-family:var(--font-display);font-size:1.35rem;font-weight:700;color:var(--color-text);line-height:1">{{ formatPrice(tour.price, tour.currency) }}</p>
          </div>
          <a class="gs-btn gs-btn-green flex-1 justify-center" :href="waLink" target="_blank">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            {{ lang==='ru'?'Забронировать':lang==='kz'?'Брондау':'Book Now' }}
          </a>
        </div>
      </div>
      <div class="h-24 lg:hidden"/>
    </template>

    <FooterBar :lang="lang"/>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { tours, photoCatalog } from '@/data/tours.js'
import NavBar from '@/components/NavBar.vue'
import FooterBar from '@/components/FooterBar.vue'

// photo vertical positions
const PP = {
  charyn1:'40%',charyn2:'35%',kolsai:'20%',group_samarkand:'30%',group_tashkent:'20%',
  guide_castle:'15%',kyrg_bridge:'30%',kaiyndy1:'35%',kaiyndy2:'30%',kolsai2:'35%',
  kolsai3:'20%',charyn_river:'40%',black_canyon:'30%',almaty_medeu:'35%',
  almaty_city:'40%',almaty_koktobe:'20%',drive_kyrg:'30%',drive_mosque:'25%',
  drive_mountains:'30%',wow2d_kaiyndy:'30%',wow2d_charyn:'35%',wow2d_charyn2:'30%',
}

// eager photo import
const modules = import.meta.glob('@/assets/photos/*.{jpg,png}', { eager: true, import: 'default' })
for (const [path, mod] of Object.entries(modules)) {
  const key = path.split('/').pop().replace(/\.[^/.]+$/, '')
  photoCatalog[key] = mod
}

const route = useRoute()
const lang  = ref('ru')
const activePhoto = ref(0)

const tour = computed(() => tours.find(t => t.slug === route.params.slug) || null)
const otherTours = computed(() => tours.filter(t => t.slug !== route.params.slug && t.featured).slice(0, 3))

// lang value getter helpers
function lv(obj) { if (!obj) return ''; return obj[lang.value] ?? obj.ru ?? '' }
function lv2(obj) { if (!obj) return ''; return obj[lang.value] ?? obj.ru ?? '' }
function lvArr(obj) { if (!obj) return []; return obj[lang.value] ?? obj.ru ?? [] }

const daysWord = computed(() => {
  const n = tour.value?.days
  return { ru: n===1?'день':n<5?'дня':'дней', en: n===1?'day':'days', kz:'күн' }[lang.value] || 'days'
})

const waLink = computed(() => {
  if (!tour.value) return 'https://wa.me/77712652532'
  const name = lv(tour.value.title)
  const price = formatPrice(tour.value.price, tour.value.currency)
  const msg = encodeURIComponent(`Здравствуйте! Хочу забронировать тур «${name}» (${price})`)
  return `https://wa.me/77712652532?text=${msg}`
})

function formatPrice(price, currency) {
  return currency === '₸' ? price.toLocaleString('ru-RU') + ' ₸' : currency + price.toLocaleString()
}

// slideshow
let timer = null
function startSlide() {
  clearInterval(timer)
  if (!tour.value || tour.value.photos.length < 2) return
  timer = setInterval(() => { activePhoto.value = (activePhoto.value + 1) % tour.value.photos.length }, 4500)
}
watch(tour, () => { activePhoto.value = 0; startSlide() }, { immediate: true })
onMounted(startSlide)
onUnmounted(() => clearInterval(timer))
</script>
