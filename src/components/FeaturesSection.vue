<script setup>
import {
  BarChart3,
  ClipboardCheck,
  GraduationCap,
  Medal,
  MessageCircleQuestion,
  NotebookPen,
  Sparkles,
} from '@lucide/vue'

const features = [
  {
    title: 'Interactive lessons',
    description: 'Explore school-provided NAT review materials through engaging learning activities.',
    icon: NotebookPen,
  },
  {
    title: 'Practice questions',
    description: 'Strengthen your understanding by answering subject-based practice questions.',
    icon: MessageCircleQuestion,
  },
  {
    title: 'Diagnostic assessments',
    description: 'Discover topics that need more attention through diagnostic assessments.',
    icon: ClipboardCheck,
  },
  {
    title: 'Mock examinations',
    description: 'Prepare for the NAT through examination-style assessments.',
    icon: GraduationCap,
  },
  {
    title: 'Progress tracking',
    description: 'Monitor your assessment scores, quiz results, and learning progress.',
    icon: BarChart3,
  },
  {
    title: 'Rewards & achievements',
    description: 'Earn points, unlock badges, and celebrate your learning accomplishments.',
    icon: Medal,
  },
]
</script>

<template>
  <section
    id="features"
    class="section features-section"
    aria-labelledby="features-title"
  >
    <div class="container">
      <div class="section-heading reveal-up">
        <span class="section-kicker"><Sparkles :size="15" /> Built for your best effort</span>
        <h2 id="features-title">
          Everything you need<br><span>for your NAT preparation</span>
        </h2>
        <p>Learn at your pace, practice with purpose, and see how far you have come.</p>
      </div>

      <div class="features-grid">
        <article
          v-for="(feature, index) in features"
          :key="feature.title"
          class="feature-card reveal-up"
        >
          <div class="feature-topline">
            <span class="feature-number">0{{ index + 1 }}</span>
            <span class="feature-icon"><component
              :is="feature.icon"
              :size="22"
            /></span>
          </div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
          <div class="feature-decoration" />
        </article>
      </div>
    </div>
  </section>
</template>
