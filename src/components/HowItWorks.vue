<script setup>
import { ArrowRight, Compass, Search, TrendingUp } from '@lucide/vue'

const steps = [
  {
    number: '01',
    title: 'Join the adventure',
    description: 'Create your student account or log in to access NATventure.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Explore and learn',
    description: 'Study lessons, answer practice questions, and take assessments.',
    icon: Search,
  },
  {
    number: '03',
    title: 'Track your progress',
    description: 'Review your results, improve weak topics, and earn achievements.',
    icon: TrendingUp,
  },
]
</script>

<template>
  <section
    id="about"
    class="section section-soft how-section"
    aria-labelledby="how-title"
  >
    <div class="container">
      <div class="section-heading centered-heading reveal-up">
        <span class="section-kicker"><Compass :size="15" /> Your path to progress</span>
        <h2 id="how-title">
          Your learning adventure<br><span>in 3 simple steps</span>
        </h2>
      </div>

      <div class="steps-grid">
        <template
          v-for="(step, index) in steps"
          :key="step.number"
        >
          <article class="step-card reveal-up">
            <div class="step-header">
              <span class="step-number">{{ step.number }}</span>
              <span class="step-icon"><component
                :is="step.icon"
                :size="23"
              /></span>
            </div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </article>
          <ArrowRight
            v-if="index < steps.length - 1"
            class="step-arrow"
            :size="21"
          />
        </template>
      </div>
    </div>
  </section>
</template>
