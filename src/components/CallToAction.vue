<script setup>
import { ArrowRight, Sparkles, Star } from '@lucide/vue'
</script>

<template>
  <section
    class="cta-section"
    aria-labelledby="cta-title"
  >
    <div class="cta-orb cta-orb-one" />
    <div class="cta-orb cta-orb-two" />
    <div class="cta-stars">
      <Star
        :size="22"
        fill="currentColor"
      /><Sparkles :size="18" />
    </div>
    <div class="container cta-content reveal-up">
      <span class="section-kicker kicker-light"><Sparkles :size="15" /> The next chapter is yours</span>
      <h2 id="cta-title">
        Ready to begin your<br><span>NAT adventure?</span>
      </h2>
      <p>Start exploring, learning, and preparing for your National Achievement Test with NATventure!</p>
      <a
        class="button button-white button-large"
        href="/signup"
      >
        Get started now
        <ArrowRight :size="18" />
      </a>
    </div>
  </section>
</template>
