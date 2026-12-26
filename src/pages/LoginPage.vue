<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Compass, LockKeyhole, Mail } from '@lucide/vue'
import { loginTestStudent } from '../auth/devStudentSession'

const router = useRouter()
const email = ref('')
const password = ref('')
const errorMessage = ref('')

function useTestAccount() {
  email.value = 'student@gmail.com'
  password.value = 'student123'
  errorMessage.value = ''
}

function handleLogin() {
  if (!loginTestStudent(email.value, password.value)) {
    errorMessage.value = 'Invalid email or password. Please try again.'
    return
  }

  errorMessage.value = ''
  router.push('/student/dashboard')
}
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
        Sign in to continue your NATventure learning adventure.
      </p>
      <form
        class="auth-form"
        novalidate
        @submit.prevent="handleLogin"
      >
        <label>Email address <span class="auth-input"><Mail :size="17" /><input
          v-model="email"
          type="email"
          autocomplete="username"
          required
          placeholder="you@example.com"
          @input="errorMessage = ''"
        ></span></label>
        <label>Password <span class="auth-input"><LockKeyhole :size="17" /><input
          v-model="password"
          type="password"
          autocomplete="current-password"
          required
          placeholder="Enter your password"
          @input="errorMessage = ''"
        ></span></label>
        <p v-if="errorMessage" class="auth-error" role="alert">{{ errorMessage }}</p>
        <button
          class="button button-primary button-large"
          type="submit"
        >
          Log in
        </button>
        <button class="test-account-button" type="button" @click="useTestAccount">Use Test Account</button>
      </form>
      <p class="test-account-note">Development-only test login. No backend authentication is used.</p>
      <p class="auth-switch">
        New to NATventure? <a href="/signup">Create an account</a>
      </p>
    </section>
  </main>
</template>
