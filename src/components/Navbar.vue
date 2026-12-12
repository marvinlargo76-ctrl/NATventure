<script setup>
import { ref } from 'vue'
import { Menu, X } from '@lucide/vue'
import BrandLogo from './BrandLogo.vue'

const isMenuOpen = ref(false)

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="site-header">
    <nav
      class="nav-shell container"
      aria-label="Main navigation"
    >
      <BrandLogo />

      <button
        class="mobile-menu-button"
        type="button"
        :aria-expanded="isMenuOpen"
        aria-controls="main-menu"
        aria-label="Toggle navigation menu"
        @click="isMenuOpen = !isMenuOpen"
      >
        <X
          v-if="isMenuOpen"
          :size="22"
        />
        <Menu
          v-else
          :size="22"
        />
      </button>

      <div
        id="main-menu"
        class="nav-content"
        :class="{ 'is-open': isMenuOpen }"
      >
        <div class="nav-links">
          <a
            class="nav-link active"
            href="#home"
            @click="closeMenu"
          >Home</a>
          <a
            class="nav-link"
            href="#about"
            @click="closeMenu"
          >About</a>
          <a
            class="nav-link"
            href="#features"
            @click="closeMenu"
          >Features</a>
          <a
            class="nav-link"
            href="#subjects"
            @click="closeMenu"
          >Subjects</a>
        </div>

        <div class="nav-actions">
          <a
            class="nav-login"
            href="/login"
            @click="closeMenu"
          >Log in</a>
          <a
            class="button button-small button-primary"
            href="/signup"
            @click="closeMenu"
          >
            Sign up
          </a>
        </div>
      </div>
    </nav>
  </header>
</template>
