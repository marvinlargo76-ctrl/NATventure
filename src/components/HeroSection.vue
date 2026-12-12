<script setup>
import {
  ArrowRight,
  BookOpen,
  Check,
  Play,
  Sparkles,
  Star,
  Trophy,
} from '@lucide/vue'
</script>

<template>
  <section
    id="home"
    class="hero-section"
    aria-labelledby="hero-title"
  >
    <div class="hero-blur hero-blur-one" />
    <div class="hero-blur hero-blur-two" />

    <div class="container hero-grid">
      <div class="hero-copy reveal-up">
        <div class="eyebrow-pill">
          <Sparkles
            :size="15"
            fill="currentColor"
          />
          <span>Your learning adventure starts here</span>
        </div>

        <h1 id="hero-title">
          Explore.<br><span>Learn. Achieve.</span>
        </h1>
        <p class="hero-subtitle">
          Your NAT adventure starts here!
        </p>
        <p class="hero-description">
          Get ready for your National Achievement Test with interactive lessons, exciting practice
          quizzes, and fun learning challenges. Discover what you know, improve your skills, and
          track your progress with NATventure!
        </p>

        <div class="hero-actions">
          <a
            class="button button-primary button-large"
            href="/signup"
          >
            Get started
            <ArrowRight :size="18" />
          </a>
          <a
            class="button button-ghost button-large"
            href="/login"
          >
            <Play
              :size="16"
              fill="currentColor"
            />
            Log in
          </a>
        </div>

        <div class="hero-note">
          <span class="note-check"><Check :size="13" /></span>
          <span>Your journey to learning success begins with one click!</span>
        </div>
      </div>

      <div
        class="hero-visual"
        aria-label="NATventure student characters"
      >
        <div class="visual-grid" />
        <div class="visual-glow" />

        <div class="floating-card floating-card-progress">
          <span class="floating-icon icon-blue"><Trophy :size="18" /></span>
          <span>
            <strong>New achievement!</strong>
            <small>Ready to unlock</small>
          </span>
        </div>

        <div class="floating-card floating-card-book">
          <span class="floating-icon icon-yellow"><BookOpen :size="18" /></span>
          <span>
            <strong>Keep exploring</strong>
            <small>One lesson at a time</small>
          </span>
        </div>

        <div class="character-backdrop" />
        <div class="sparkle sparkle-one">
          <Star
            :size="17"
            fill="currentColor"
          />
        </div>
        <div class="sparkle sparkle-two">
          <Sparkles
            :size="21"
            fill="currentColor"
          />
        </div>
        <div class="sparkle sparkle-three">
          <Star
            :size="12"
            fill="currentColor"
          />
        </div>

        <img
          class="character character-male"
          src="/characters/male-student.png"
          alt="Student wearing glasses and holding a book"
        >
        <img
          class="character character-female"
          src="/characters/female-student.png"
          alt="Student wearing headphones and a blue cardigan"
        >
      </div>
    </div>

    <div class="hero-bottom container">
      <span class="hero-bottom-label">A smarter way to prepare for the NAT</span>
      <div class="hero-bottom-line" />
      <span class="hero-bottom-detail">Designed for Grade 6 learners</span>
    </div>
  </section>
</template>
