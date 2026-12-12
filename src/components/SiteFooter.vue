<script setup>
import { ArrowUpRight, Compass, Heart } from '@lucide/vue'
import BrandLogo from './BrandLogo.vue'
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand-column">
        <BrandLogo />
        <p>NATventure is a web-based National Achievement Test reviewer designed to make learning feel like an adventure.</p>
        <span class="footer-school"><Compass :size="15" /> School of the Future · San Carlos City</span>
      </div>

      <div class="footer-links-column">
        <span class="footer-title">Explore</span>
        <a href="#about">About NATventure <ArrowUpRight :size="14" /></a>
        <a href="#features">Features <ArrowUpRight :size="14" /></a>
        <a href="#subjects">Subjects <ArrowUpRight :size="14" /></a>
      </div>

      <div class="footer-links-column">
        <span class="footer-title">Get started</span>
        <a href="/login">Log in <ArrowUpRight :size="14" /></a>
        <a href="/signup">Create an account <ArrowUpRight :size="14" /></a>
      </div>
    </div>

    <div class="container footer-bottom">
      <span>© 2025 NATventure. Made for curious learners.</span>
      <span>Learn boldly <Heart
        :size="13"
        fill="currentColor"
      /></span>
    </div>
  </footer>
</template>
