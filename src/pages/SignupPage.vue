<script setup>
import { ArrowLeft, ChevronDown, Compass, LockKeyhole, Mail, UserRound, UsersRound } from '@lucide/vue'
import { ref } from 'vue'

const section = ref('')
</script>

<template>
  <main class="auth-page">
    <div class="auth-orb auth-orb-one" />
    <div class="auth-orb auth-orb-two" />
    <section
      class="auth-card"
      aria-labelledby="signup-title"
    >
      <a
        class="auth-back"
        href="/"
      ><ArrowLeft :size="15" /> Back to NATventure</a>
      <div class="auth-brand">
        <span class="brand-mark"><Compass :size="22" /></span>
      </div>
      <span class="section-kicker">Start your adventure</span>
      <h1 id="signup-title">
        Make space for<br><span>big achievements.</span>
      </h1>
      <p class="auth-copy">
        The student sign-up form will be connected when authentication is added.
      </p>
      <form
        class="auth-form"
        @submit.prevent
      >
        <label>Full name <span class="auth-input"><UserRound :size="17" /><input
          type="text"
          placeholder="Your full name"
        ></span></label>
        <label>Email address <span class="auth-input"><Mail :size="17" /><input
          type="email"
          placeholder="you@example.com"
        ></span></label>
        <label for="student-section">Section <span class="auth-input"><UsersRound :size="17" /><select
          id="student-section"
          v-model="section"
          required
          aria-label="Student section"
        >
          <option
            value=""
            disabled
          >Select your section</option>
          <option value="A">Section A</option>
          <option value="B">Section B</option>
        </select><ChevronDown class="auth-select-chevron" :size="16" aria-hidden="true" /></span></label>
        <label>Password <span class="auth-input"><LockKeyhole :size="17" /><input
          type="password"
          placeholder="Create a password"
        ></span></label>
        <button
          class="button button-primary button-large"
          type="submit"
        >
          Create account
        </button>
      </form>
      <p class="auth-switch">
        Already have an account? <a href="/login">Log in</a>
      </p>
    </section>
  </main>
</template>
