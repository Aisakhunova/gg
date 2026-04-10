<template>
  <div style="background:var(--color-bg)">
    <NavBar :lang="lang" @update:lang="lang=$event"/>

    <!-- ═══ HERO ═══ -->
    <section id="hero" class="gs-band-dark relative min-h-screen flex items-center overflow-hidden" style="padding:0 clamp(1.25rem,5vw,4rem)">
      <div class="absolute inset-0 grid" style="grid-template-columns:3fr 2fr;grid-template-rows:1fr 1fr">
        <div class="row-span-2 bg-cover bg-center" style="background-image:url('/src/assets/photos/charyn2.jpg');opacity:0.35"/>
        <div class="bg-cover" style="background-image:url('/src/assets/photos/group_samarkand.jpg');opacity:0.3;background-position:center 25%"/>
        <div class="bg-cover bg-center" style="background-image:url('/src/assets/photos/kolsai2.jpg');opacity:0.28;background-position:center 35%"/>
      </div>
      <div class="absolute inset-0" style="background:linear-gradient(to right,rgba(13,20,32,0.93) 0%,rgba(13,20,32,0.65) 55%,rgba(13,20,32,0.3) 100%)"/>
      <div class="absolute inset-0" style="background:linear-gradient(to top,rgba(13,20,32,1) 0%,transparent 30%)"/>
      <div class="absolute rounded-full pointer-events-none" style="width:600px;height:600px;background:var(--color-green);filter:blur(180px);opacity:0.07;bottom:-100px;right:5%;animation:float 10s ease-in-out infinite alternate"/>

      <div class="relative z-10 pt-16 max-w-[820px]">
        <div class="anim-1 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 mb-6" style="background:rgba(42,157,114,0.15);border:1px solid rgba(42,157,114,0.3);font-family:var(--font-ui);font-size:0.72rem;font-weight:600;letter-spacing:0.07em;color:var(--color-green-light)">
          <span class="w-2 h-2 rounded-full" style="background:var(--color-green-light);animation:blink 2s infinite"/>
          {{ t('hero.countries') }}
        </div>
        <h1 class="gs-h1 text-white anim-2 mb-5" v-html="nl2br(t('hero.title'))"/>
        <p class="anim-3 mb-8 text-base leading-relaxed max-w-[520px]" style="color:rgba(255,255,255,0.65)">{{ t('hero.sub') }}</p>
        <div class="anim-4 flex flex-wrap gap-3 mb-5">
          <a class="gs-btn gs-btn-orange gs-btn-lg" href="#tours" @click.prevent="scrollTo('tours')">
            {{ t('hero.cta') }}<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a class="gs-btn gs-btn-outline-white gs-btn-lg" href="https://wa.me/77712652532" target="_blank">{{ t('hero.cta2') }}</a>
        </div>
        <div class="anim-4 inline-flex items-center gap-2 rounded-lg px-4 py-2 mb-10" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);font-family:var(--font-ui);font-size:0.78rem;color:rgba(255,255,255,0.5)">
          {{ t('hero.priceTag') }} <strong style="color:var(--color-orange-light);font-size:0.88rem">{{ t('hero.priceAmount') }}</strong>
        </div>
        <div class="anim-5 flex flex-wrap gap-8 pt-7" style="border-top:1px solid rgba(255,255,255,0.1)">
          <div v-for="s in heroStats" :key="s.k">
            <div style="font-family:var(--font-display);font-size:clamp(1.7rem,3vw,2.2rem);font-weight:700;color:#fff;line-height:1">{{ s.n }}</div>
            <div class="mt-1" style="font-family:var(--font-ui);font-size:0.64rem;letter-spacing:0.14em;text-transform:uppercase;color:rgba(255,255,255,0.35)">{{ t('stats.'+s.k) }}</div>
          </div>
        </div>
      </div>

      <!-- Photo stack right (hidden on mobile) -->
      <div class="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-3 z-10">
        <RouterLink v-for="(c,i) in photoCards" :key="i" :to="`/tour/${c.slug}`"
          class="rounded-xl overflow-hidden relative anim-fade-in" style="text-decoration:none"
          :style="`width:${c.w}px;height:108px;border:1px solid rgba(255,255,255,0.12);box-shadow:0 8px 28px rgba(0,0,0,0.45);transition:transform 0.3s;animation-delay:${i*0.15}s`"
          @mouseenter="e=>e.currentTarget.style.transform='translateX(-5px) scale(1.03)'"
          @mouseleave="e=>e.currentTarget.style.transform='none'">
          <img :src="photoCatalog[c.key]" :alt="c.label" class="w-full h-full object-cover" :style="c.pos||''"/>
          <div class="absolute bottom-0 left-0 right-0 px-2.5 pb-2 pt-4" style="background:linear-gradient(to top,rgba(0,0,0,0.7),transparent);font-family:var(--font-ui);font-size:0.6rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.75)">{{ c.label }}</div>
        </RouterLink>
      </div>

      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 cursor-pointer" @click="scrollTo('tours')">
        <div class="w-px h-12 relative overflow-hidden" style="background:rgba(255,255,255,0.15)">
          <div class="absolute left-0 right-0 h-1/2" style="background:linear-gradient(to bottom,transparent,var(--color-orange));animation:scrollDown 2s ease-in-out infinite"/>
        </div>
      </div>
    </section>

    <!-- ═══ TOURS ═══ -->
    <section id="tours" class="gs-band-white" style="padding:clamp(4rem,7vw,6.5rem) clamp(1.25rem,5vw,4rem)">
      <div class="gs-container">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span class="gs-eyebrow">{{ t('tours.eyebrow') }}</span>
            <h2 class="gs-h2" v-html="nl2br(t('tours.title'))"/>
          </div>
          <p class="gs-lead" style="font-size:0.95rem;max-width:280px">{{ t('tours.sub') }}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <TourCard v-for="tour in featuredTours" :key="tour.id" :tour="tour" :lang="lang"/>
          <div v-if="featuredTours.length < 3" class="gs-card rounded-2xl flex flex-col items-center justify-center text-center p-10" style="border:2px dashed var(--color-border);background:var(--color-gray-50);min-height:320px;box-shadow:none">
            <div class="text-4xl mb-4">✈️</div>
            <h3 class="mb-2" style="font-family:var(--font-display);font-size:1.2rem;font-weight:700;color:var(--color-text)">{{ t('tours.moreSoon') }}</h3>
            <p class="text-sm mb-5" style="color:var(--color-text-muted);max-width:220px">{{ t('tours.moreSubtitle') }}</p>
            <a class="gs-btn gs-btn-orange gs-btn-sm" href="https://www.instagram.com/go.snami?igsh=aHVvM3o1aGt5Njdw" target="_blank">{{ t('tours.followUs') }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ DESTINATIONS ═══ -->
    <section id="destinations" class="gs-band-green" style="padding:clamp(4rem,7vw,6.5rem) clamp(1.25rem,5vw,4rem)">
      <div class="gs-container">
        <div class="mb-12 text-center">
          <div class="inline-flex items-center gap-2 mb-3" style="font-family:var(--font-ui);font-size:0.67rem;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:rgba(255,255,255,0.55)">
            <span style="width:1rem;height:2px;background:rgba(255,255,255,0.4);display:inline-block"/>{{ t('destinations.eyebrow') }}
          </div>
          <h2 class="gs-h2 text-white" v-html="nl2br(t('destinations.title'))"/>
          <p class="gs-lead mt-3 mx-auto" style="color:rgba(255,255,255,0.65)">{{ t('destinations.sub') }}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div v-for="d in destCards" :key="d.code"
            class="relative rounded-2xl overflow-hidden cursor-pointer group" style="aspect-ratio:3/4;transition:transform 0.35s var(--ease-out),box-shadow 0.35s"
            @mouseenter="e=>{e.currentTarget.style.transform='translateY(-8px)';e.currentTarget.style.boxShadow='0 24px 60px rgba(0,0,0,0.35)'}"
            @mouseleave="e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='none'}"
            @click="scrollTo('tours')">
            <div class="absolute inset-0" :style="d.bg"/>
            <div v-if="photoCatalog[d.photoKey]" class="absolute inset-0 bg-cover transition-opacity duration-400 opacity-35 group-hover:opacity-50"
              :style="`background-image:url('${photoCatalog[d.photoKey]}');background-position:center ${d.photoPos||'center'}`"/>
            <div class="absolute inset-0 flex flex-col justify-end p-6" style="background:linear-gradient(to top,rgba(0,0,0,0.88) 0%,rgba(0,0,0,0.4) 45%,transparent 100%)">
              <span class="self-start rounded px-2 py-1 mb-3 text-xs font-bold uppercase tracking-widest" style="color:rgba(255,255,255,0.55);border:1px solid rgba(255,255,255,0.18)">{{ t('destinations.'+d.code+'.tag') }}</span>
              <h3 style="font-family:var(--font-display);font-size:clamp(1.8rem,2.2vw,2.2rem);font-weight:700;color:#fff;line-height:1.1;margin-bottom:0.5rem">{{ t('destinations.'+d.code+'.name') }}</h3>
              <p class="text-sm leading-relaxed mb-3 transition-all duration-400 group-hover:opacity-100" style="color:rgba(255,255,255,0.6);opacity:0;max-height:0;overflow:hidden" ref="destDesc" :data-code="d.code">{{ t('destinations.'+d.code+'.desc') }}</p>
              <div class="flex gap-2 mb-3 text-xl"><span v-for="ic in d.icons" :key="ic">{{ ic }}</span></div>
              <button class="inline-flex items-center gap-2 text-sm font-bold transition-all duration-200 group-hover:gap-3" style="font-family:var(--font-ui);color:var(--color-orange-light)">
                {{ lang==='en'?'Explore':lang==='ru'?'Смотреть':'Көру' }}<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </div>
            <div class="absolute top-4 right-4 text-xs font-bold tracking-widest rounded px-2 py-0.5" style="font-family:var(--font-display);color:rgba(255,255,255,0.22);border:1px solid rgba(255,255,255,0.1)">{{ d.code.toUpperCase() }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ WHY US — fully responsive ═══ -->
    <section id="why" class="gs-band-gray" style="padding:clamp(4rem,7vw,6.5rem) clamp(1.25rem,5vw,4rem)">
      <div class="gs-container">
        <!-- Header — stacked on mobile, side by side on lg -->
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
          <div class="max-w-md">
            <span class="gs-eyebrow">{{ t('why.eyebrow') }}</span>
            <h2 class="gs-h2" v-html="nl2br(t('why.title'))"/>
          </div>
          <div class="flex flex-col gap-4 lg:items-end">
            <p class="gs-lead lg:text-right" style="max-width:320px">{{ t('why.sub') }}</p>
            <a class="gs-btn gs-btn-orange gs-btn-lg self-start lg:self-end" href="#tours" @click.prevent="scrollTo('tours')">
              {{ t('why.cta') }}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </div>
        <!-- Grid — 1 col mobile, 2 col tablet, 3 col desktop -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="item in t('why.items')" :key="item.title" class="gs-card p-5 rounded-2xl">
            <div class="text-2xl mb-2.5">{{ item.icon }}</div>
            <h4 class="font-bold text-sm mb-1.5" style="font-family:var(--font-ui);color:var(--color-text)">{{ item.title }}</h4>
            <p class="text-sm leading-relaxed" style="color:var(--color-text-muted)">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ SOCIAL PROOF ═══ -->
    <section class="gs-band-white" style="padding:clamp(4rem,7vw,6.5rem) clamp(1.25rem,5vw,4rem)">
      <div class="gs-container">
        <div class="text-center mb-12">
          <span class="gs-eyebrow">{{ t('social.eyebrow') }}</span>
          <h2 class="gs-h2" v-html="nl2br(t('social.title'))"/>
          <p class="gs-lead mt-3 mx-auto" style="margin:0.75rem auto 0;text-align:center">{{ t('social.sub') }}</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div class="rounded-2xl overflow-hidden shadow-sm col-span-2" style="height:260px">
            <img src="/src/assets/photos/group_samarkand.jpg" alt="Group at Registan" class="w-full h-full object-cover" style="object-position:center 30%"/>
          </div>
          <div class="rounded-2xl overflow-hidden shadow-sm" style="height:260px">
            <img src="/src/assets/photos/kolsai2.jpg" alt="Kaiyndy Lake" class="w-full h-full object-cover" style="object-position:center 35%"/>
          </div>
          <div class="rounded-2xl overflow-hidden shadow-sm" style="height:260px">
            <img src="/src/assets/photos/drive_mountains.jpg" alt="Kyrgyzstan mountains" class="w-full h-full object-cover" style="object-position:center 30%"/>
          </div>
        </div>
        <div class="flex justify-center">
          <a class="gs-btn gs-btn-outline gs-btn-lg" href="https://www.instagram.com/go.snami?igsh=aHVvM3o1aGt5Njdw" target="_blank">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            {{ t('social.followCta') }}
          </a>
        </div>
      </div>
    </section>

    <!-- ═══ TESTIMONIALS ═══ -->
    <section id="reviews" class="gs-band-blue" style="padding:clamp(4rem,7vw,6.5rem) clamp(1.25rem,5vw,4rem)">
      <div class="gs-container">
        <div class="mb-12 text-center">
          <div class="inline-flex items-center gap-2 mb-3" style="font-family:var(--font-ui);font-size:0.67rem;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:rgba(255,255,255,0.5)">
            <span style="width:1rem;height:2px;background:rgba(255,255,255,0.35);display:inline-block"/>{{ t('testimonials.eyebrow') }}
          </div>
          <h2 class="gs-h2 text-white" v-html="nl2br(t('testimonials.title'))"/>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div v-for="(item,i) in t('testimonials.items')" :key="i"
            class="rounded-2xl p-7 relative overflow-hidden"
            style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.15);transition:transform 0.3s var(--ease-out),background 0.2s"
            @mouseenter="e=>{e.currentTarget.style.transform='translateY(-5px)';e.currentTarget.style.background='rgba(255,255,255,0.15)'}"
            @mouseleave="e=>{e.currentTarget.style.transform='none';e.currentTarget.style.background='rgba(255,255,255,0.1)'}">
            <div class="absolute top-4 right-5 pointer-events-none" style="font-family:var(--font-display);font-size:4.5rem;line-height:1;color:rgba(255,255,255,0.07)">"</div>
            <div class="mb-3 tracking-wider" style="color:var(--color-orange-light);font-size:0.82rem">★★★★★</div>
            <p class="mb-5 leading-relaxed italic text-sm" style="font-family:var(--font-display);color:rgba(255,255,255,0.85)">"{{ item.text }}"</p>
            <div class="flex items-center gap-3 pt-4" style="border-top:1px solid rgba(255,255,255,0.15)">
              <div class="w-9 h-9 rounded-full flex items-center justify-center font-bold flex-shrink-0" style="font-family:var(--font-display);font-size:0.9rem;color:var(--color-blue-dark);background:rgba(255,255,255,0.9)">{{ item.name.charAt(0) }}</div>
              <div>
                <div class="font-bold text-sm text-white" style="font-family:var(--font-ui)">{{ item.name }}</div>
                <div class="text-xs mt-0.5" style="color:rgba(255,255,255,0.5)">{{ item.origin }} · {{ item.tour }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ CONTACT — fully responsive, WhatsApp form ═══ -->
    <section id="contact" class="gs-band-white" style="padding:clamp(4rem,7vw,6.5rem) clamp(1.25rem,5vw,4rem)">
      <div class="gs-container">
        <!-- Header -->
        <div class="text-center mb-12">
          <span class="gs-eyebrow">{{ t('contact.eyebrow') }}</span>
          <h2 class="gs-h2 mb-3" v-html="nl2br(t('contact.title'))"/>
          <p class="gs-lead mx-auto" style="text-align:center;margin:0 auto">{{ t('contact.sub') }}</p>
        </div>

        <!-- Two columns on md+, stacked on mobile -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">

          <!-- Left: direct contact buttons -->
          <div class="flex flex-col gap-4">
            <p class="text-sm font-bold uppercase tracking-wider mb-1" style="font-family:var(--font-ui);color:var(--color-text-faint)">{{ t('contact.or') }}</p>
            <a class="gs-ch gs-ch-wa" href="https://wa.me/77712652532" target="_blank">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              {{ t('contact.whatsapp') }} · +7 771 265-25-32
            </a>
            <a class="gs-ch gs-ch-ig" href="https://www.instagram.com/go.snami?igsh=aHVvM3o1aGt5Njdw" target="_blank">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              {{ t('contact.instagram') }}
            </a>
            <div class="gs-ch" style="cursor:default">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              {{ t('contact.address') }}
            </div>
          </div>

          <!-- Right: WhatsApp form -->
          <div class="rounded-2xl p-6 md:p-8" style="background:var(--color-gray-50);border:1.5px solid var(--color-border)">
            <h3 class="mb-5" style="font-family:var(--font-display);font-size:1.25rem;font-weight:700;color:var(--color-text)">
              {{ lang==='ru'?'Быстрая заявка':lang==='kz'?'Жылдам өтінім':'Quick Application' }}
            </h3>
            <form class="flex flex-col gap-4" @submit.prevent="sendToWhatsApp">
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold" style="font-family:var(--font-ui);color:var(--color-text-muted);letter-spacing:0.05em">{{ t('contact.nameLabel') }}</label>
                <input v-model="form.name" class="gs-input" :placeholder="t('contact.namePh')" type="text" required/>
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold" style="font-family:var(--font-ui);color:var(--color-text-muted);letter-spacing:0.05em">{{ t('contact.phoneLabel') }}</label>
                <input v-model="form.phone" class="gs-input" :placeholder="t('contact.phonePh')" type="tel" required/>
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold" style="font-family:var(--font-ui);color:var(--color-text-muted);letter-spacing:0.05em">{{ t('contact.tourLabel') }}</label>
                <select v-model="form.tour" class="gs-input" style="cursor:pointer">
                  <option value="">{{ t('contact.tourPh') }}</option>
                  <option v-for="tr in allTours" :key="tr.slug" :value="tr.title[lang]||tr.title.ru">{{ tr.title[lang]||tr.title.ru }}</option>
                </select>
              </div>
              <!-- Note about WhatsApp -->
              <p class="text-xs leading-relaxed" style="color:var(--color-text-faint)">
                {{ lang==='ru'?'После нажатия откроется WhatsApp с готовым сообщением':lang==='kz'?'Басқаннан кейін WhatsApp ашылады':'After clicking, WhatsApp will open with your message pre-filled' }}
              </p>
              <a :href="formWaLink" target="_blank"
                class="gs-btn gs-btn-green gs-btn-lg gs-btn-full"
                @click="trackClick">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                {{ t('contact.send') }}
              </a>
            </form>
          </div>
        </div>
      </div>
    </section>

    <FooterBar :lang="lang"/>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { tours, photoCatalog } from '@/data/tours.js'
import NavBar    from '@/components/NavBar.vue'
import FooterBar from '@/components/FooterBar.vue'
import TourCard  from '@/components/TourCard.vue'
import { useTranslation } from '@/i18n/translations.js'

// Eager import ALL photos into photoCatalog
const modules = import.meta.glob('@/assets/photos/*.{jpg,png}', { eager: true, import: 'default' })
for (const [path, mod] of Object.entries(modules)) {
  const key = path.split('/').pop().replace(/\.[^/.]+$/, '')
  photoCatalog[key] = mod
}

const lang = ref('ru')
const t = computed(() => useTranslation(lang.value))
const featuredTours = computed(() => tours.filter(tr => tr.featured))
const allTours = tours

// Form state
const form = ref({ name: '', phone: '', tour: '' })

const formWaLink = computed(() => {
  const parts = []
  if (lang.value === 'ru') {
    parts.push('Здравствуйте, Go S Nami Tour!')
    if (form.value.name)  parts.push(`Меня зовут: ${form.value.name}`)
    if (form.value.phone) parts.push(`Мой номер: ${form.value.phone}`)
    if (form.value.tour)  parts.push(`Интересует тур: ${form.value.tour}`)
    parts.push('Хочу узнать подробности и забронировать место.')
  } else if (lang.value === 'kz') {
    parts.push('Сәлеметсіз бе, Go S Nami Tour!')
    if (form.value.name)  parts.push(`Менің атым: ${form.value.name}`)
    if (form.value.phone) parts.push(`Телефоным: ${form.value.phone}`)
    if (form.value.tour)  parts.push(`Тур: ${form.value.tour}`)
    parts.push('Толығырақ білгім келеді.')
  } else {
    parts.push('Hello, Go S Nami Tour!')
    if (form.value.name)  parts.push(`My name: ${form.value.name}`)
    if (form.value.phone) parts.push(`My phone: ${form.value.phone}`)
    if (form.value.tour)  parts.push(`Tour of interest: ${form.value.tour}`)
    parts.push('I would like to get more details and book.')
  }
  return `https://wa.me/77712652532?text=${encodeURIComponent(parts.join('\n'))}`
})

function sendToWhatsApp() { window.open(formWaLink.value, '_blank') }
function trackClick() { /* analytics hook */ }

const heroStats = [
  { k: 'tours',     n: tours.length + '+' },
  { k: 'travelers', n: '1000+' },
  { k: 'countries', n: '3' },
  { k: 'years',     n: '5+' },
]

const photoCards = [
  { key: 'charyn1',        label: 'Charyn Canyon',  w: 175, pos: 'object-position:center 40%', slug: 'combo-5-locations' },
  { key: 'group_samarkand',label: 'Registan, UZ',   w: 175, pos: 'object-position:center 30%', slug: 'uzbekistan-3-cities' },
  { key: 'drive_mountains',label: 'Kyrgyzstan',     w: 155, pos: 'object-position:center 30%', slug: 'drive-kyrgyzstan' },
]

const destCards = [
  { code: 'kz', photoKey: 'charyn2',         photoPos: '35%', icons: ['🏔️','🦅','🏇','🌾'],
    bg: 'background:radial-gradient(ellipse 65% 45% at 30% 70%,rgba(30,107,175,0.75) 0%,transparent 60%),linear-gradient(160deg,#070e1a 0%,#112040 40%,#060f0a 100%)' },
  { code: 'uz', photoKey: 'group_samarkand', photoPos: '30%', icons: ['🕌','🏛️','🧵','🌅'],
    bg: 'background:radial-gradient(ellipse 70% 55% at 65% 40%,rgba(232,135,58,0.7) 0%,transparent 60%),linear-gradient(155deg,#160a02 0%,#3a1803 30%,#260d02 100%)' },
  { code: 'kg', photoKey: 'kyrg_bridge',     photoPos: '30%', icons: ['🏕️','🌊','🏄','⚡'],
    bg: 'background:radial-gradient(ellipse 60% 55% at 50% 28%,rgba(30,107,175,0.7) 0%,transparent 55%),linear-gradient(160deg,#020b18 0%,#05172a 40%,#050f12 100%)' },
]

function nl2br(s) { return (s || '').replace(/\n/g, '<br>') }
function scrollTo(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
</script>
