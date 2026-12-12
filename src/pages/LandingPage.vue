<script setup>
import Navbar from '../components/Navbar.vue'
import HeroSection from '../components/HeroSection.vue'
import SubjectsSection from '../components/SubjectsSection.vue'
import FeaturesSection from '../components/FeaturesSection.vue'
import HowItWorks from '../components/HowItWorks.vue'
import CallToAction from '../components/CallToAction.vue'
import SiteFooter from '../components/SiteFooter.vue'
</script>

<template>
  <div class="site-shell">
    <Navbar />

    <main>
      <HeroSection />
      <SubjectsSection />
      <FeaturesSection />
      <HowItWorks />
      <CallToAction />
    </main>

    <SiteFooter />
  </div>
</template>
