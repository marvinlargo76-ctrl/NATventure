<script setup>
import { Compass } from '@lucide/vue'
</script>

<template>
  <a
    class="brand"
    href="#home"
    aria-label="NATventure home"
  >
    <span class="brand-mark">
      <Compass
        :size="22"
        :stroke-width="2.4"
      />
    </span>
    <span class="brand-name">NAT<span>venture</span></span>
  </a>
</template>
