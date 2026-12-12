<script setup>
import { ArrowLeft, Compass, LockKeyhole, Mail } from '@lucide/vue'
</script>

<template>
  <main class="auth-page">
    <div class="auth-orb auth-orb-one" />
    <div class="auth-orb auth-orb-two" />
    <section
      class="auth-card"
      aria-labelledby="login-title"
    >
      <a
        class="auth-back"
        href="/"
      ><ArrowLeft :size="15" /> Back to NATventure</a>
      <div class="auth-brand">
        <span class="brand-mark"><Compass :size="22" /></span>
      </div>
      <span class="section-kicker">Welcome back</span>
      <h1 id="login-title">
        Continue your<br><span>learning adventure.</span>
      </h1>
      <p class="auth-copy">
        The student login form will be connected when authentication is added.
      </p>
      <form
        class="auth-form"
        @submit.prevent
      >
        <label>Email address <span class="auth-input"><Mail :size="17" /><input
          type="email"
          placeholder="you@example.com"
        ></span></label>
        <label>Password <span class="auth-input"><LockKeyhole :size="17" /><input
          type="password"
          placeholder="Enter your password"
        ></span></label>
        <button
          class="button button-primary button-large"
          type="submit"
        >
          Log in
        </button>
      </form>
      <p class="auth-switch">
        New to NATventure? <a href="/signup">Create an account</a>
      </p>
    </section>
  </main>
</template>
