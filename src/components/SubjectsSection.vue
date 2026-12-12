<script setup>
import { ArrowUpRight, Atom, BookOpen, Calculator, FlaskConical, Languages } from '@lucide/vue'

const subjects = [
  {
    name: 'English',
    description: 'Build confidence in reading, writing, and communication.',
    icon: Languages,
    color: 'blue',
  },
  {
    name: 'Mathematics',
    description: 'Think critically and solve problems with confidence.',
    icon: Calculator,
    color: 'violet',
  },
  {
    name: 'Science',
    description: 'Discover how the world works through curious learning.',
    icon: FlaskConical,
    color: 'cyan',
  },
  {
    name: 'Filipino',
    description: 'Strengthen language skills and celebrate our culture.',
    icon: BookOpen,
    color: 'orange',
  },
]
</script>

<template>
  <section
    id="subjects"
    class="section section-soft"
    aria-labelledby="subjects-title"
  >
    <div class="container">
      <div class="section-heading centered-heading reveal-up">
        <span class="section-kicker"><Atom :size="15" /> Learn your way</span>
        <h2 id="subjects-title">
          Discover what you can learn
        </h2>
        <p>Explore different subjects and strengthen your knowledge through engaging review activities.</p>
      </div>

      <div class="subjects-grid">
        <article
          v-for="subject in subjects"
          :key="subject.name"
          class="subject-card reveal-up"
        >
          <div
            class="subject-icon"
            :class="`subject-${subject.color}`"
          >
            <component
              :is="subject.icon"
              :size="24"
              :stroke-width="1.9"
            />
          </div>
          <div class="subject-card-copy">
            <h3>{{ subject.name }}</h3>
            <p>{{ subject.description }}</p>
          </div>
          <span class="card-arrow"><ArrowUpRight :size="17" /></span>
        </article>
      </div>
    </div>
  </section>
</template>
