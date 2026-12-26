<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { devStudentSession, logoutTestStudent } from '../auth/devStudentSession'
import {
  Activity,
  ArrowRight,
  Award,
  Bell,
  BookCheck,
  BookOpen,
  Brain,
  Calculator,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Compass,
  FlaskConical,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Medal,
  Settings,
  Sparkles,
  Star,
  Target,
  Trophy,
  X,
} from '@lucide/vue'

const route = useRoute()
const router = useRouter()
const mobileMenuOpen = ref(false)
const notificationsOpen = ref(false)
const profileMenuOpen = ref(false)

const student = computed(() => devStudentSession.student || {
  displayName: 'Explorer',
  grade: 6,
  section: '',
  points: 0,
  level: 1,
  levelName: 'Explorer',
  avatar: '/characters/female-student.png',
})

const subjects = [
  { name: 'Mathematics', slug: 'mathematics', description: 'Solve problems and build number confidence.', lessons: 18, progress: 62, icon: Calculator, tone: 'blue' },
  { name: 'Science', slug: 'science', description: 'Explore living things, matter, and our world.', lessons: 16, progress: 48, icon: FlaskConical, tone: 'mint' },
  { name: 'English', slug: 'english', description: 'Grow your reading, grammar, and vocabulary.', lessons: 20, progress: 74, icon: BookOpen, tone: 'pink' },
  { name: 'Filipino', slug: 'filipino', description: 'Hasaing lalo ang wika at pag-unawa sa pagbasa.', lessons: 15, progress: 35, icon: GraduationCap, tone: 'violet' },
  { name: 'Araling Panlipunan', slug: 'araling-panlipunan', description: 'Discover our history, places, and communities.', lessons: 14, progress: 21, icon: Globe2, tone: 'gold' },
]

const continueLessons = [
  { id: 'fractions', title: 'Understanding Fractions', subject: 'Mathematics', progress: 65, icon: Calculator, tone: 'blue', time: '12 min left' },
  { id: 'ecosystems', title: 'Our Local Ecosystems', subject: 'Science', progress: 32, icon: FlaskConical, tone: 'mint', time: '18 min left' },
]

const recommended = [
  { title: 'Fractions and Decimals', subject: 'Mathematics', reason: 'A good next step based on your learning path.', duration: '15 min', icon: Calculator, tone: 'blue' },
  { title: 'Reading for Meaning', subject: 'English', reason: 'Build a strong habit of finding key ideas.', duration: '12 min', icon: BookOpen, tone: 'pink' },
  { title: 'Matter Around Us', subject: 'Science', reason: 'Review a core topic before your next quiz.', duration: '18 min', icon: FlaskConical, tone: 'mint' },
]

const activities = [
  { title: 'Completed a practice quiz', detail: 'Mathematics · 8 out of 10', time: 'Today', icon: Check, tone: 'blue' },
  { title: 'Continued a lesson', detail: 'Our Local Ecosystems', time: 'Yesterday', icon: BookOpen, tone: 'mint' },
  { title: 'Earned a new badge', detail: 'First Steps', time: '2 days ago', icon: Medal, tone: 'pink' },
]

const achievements = [
  { title: 'First Steps', subtitle: 'Your first lesson', icon: Sparkles, earned: true, tone: 'gold' },
  { title: 'Quiz Explorer', subtitle: '5 quizzes completed', icon: Brain, earned: true, tone: 'blue' },
  { title: 'Science Star', subtitle: 'Try a science activity', icon: FlaskConical, earned: false, tone: 'mint' },
  { title: 'Learning Champion', subtitle: 'Keep your streak going', icon: Trophy, earned: false, tone: 'pink' },
]

const sectionTitles = {
  subjects: 'My Subjects',
  lessons: 'Lessons',
  quizzes: 'Practice Quizzes',
  diagnostic: 'Diagnostic Assessment',
  'mock-exam': 'Mock Examination',
  progress: 'My Progress',
  achievements: 'Achievements',
  settings: 'Settings',
}

const currentSection = computed(() => {
  if (route.params.subject) return 'subjects'
  if (route.params.lesson) return 'lessons'
  return String(route.params.section || 'dashboard')
})
const isDashboard = computed(() => currentSection.value === 'dashboard')
const currentTitle = computed(() => sectionTitles[currentSection.value] || 'Learning Adventure')

function openSection(section) {
  mobileMenuOpen.value = false
  notificationsOpen.value = false
  profileMenuOpen.value = false
  router.push(section === 'dashboard' ? '/student/dashboard' : `/student/${section}`)
}

function openSubject(subject) {
  router.push(`/student/subjects/${subject}`)
}

function openLesson(lesson) {
  router.push(`/student/lessons/${lesson}`)
}

function logout() {
  logoutTestStudent()
  router.replace('/login')
}

const navigation = [
  { label: 'Dashboard', section: 'dashboard', icon: LayoutDashboard },
  { label: 'My Subjects', section: 'subjects', icon: BookOpen },
  { label: 'Lessons', section: 'lessons', icon: BookCheck },
  { label: 'Practice Quizzes', section: 'quizzes', icon: Brain },
  { label: 'Diagnostic Assessment', section: 'diagnostic', icon: Target },
  { label: 'Mock Examination', section: 'mock-exam', icon: GraduationCap },
  { label: 'My Progress', section: 'progress', icon: Activity },
  { label: 'Achievements', section: 'achievements', icon: Award },
]
</script>

<template>
  <main class="student-dashboard">
    <button v-if="mobileMenuOpen" class="dashboard-scrim" type="button" aria-label="Close navigation" @click="mobileMenuOpen = false" />

    <aside class="dashboard-sidebar" :class="{ 'dashboard-sidebar--open': mobileMenuOpen }">
      <div class="dashboard-brand-row">
        <RouterLink class="dashboard-brand" to="/student/dashboard" @click="mobileMenuOpen = false">
          <span class="dashboard-brand__mark"><Compass :size="21" /></span>
          <span><strong>NATventure</strong><small>GRADE 6 REVIEWER</small></span>
        </RouterLink>
        <button class="dashboard-sidebar__close" type="button" aria-label="Close navigation" @click="mobileMenuOpen = false"><X :size="19" /></button>
      </div>

      <div class="sidebar-label">YOUR LEARNING SPACE</div>
      <nav class="dashboard-nav" aria-label="Student navigation">
        <button v-for="item in navigation" :key="item.section" type="button" :class="{ 'dashboard-nav__item--active': currentSection === item.section }" @click="openSection(item.section)">
          <component :is="item.icon" :size="18" :stroke-width="2.1" />
          <span>{{ item.label }}</span>
          <span v-if="item.section === 'dashboard'" class="nav-active-dot" />
        </button>
      </nav>

      <div class="sidebar-bottom">
        <div class="sidebar-profile">
          <img :src="student.avatar" :alt="`${student.displayName} avatar`">
          <div class="sidebar-profile__copy"><strong>{{ student.displayName }}</strong><span>Grade {{ student.grade }} · Section {{ student.section }}</span></div>
          <button type="button" aria-label="Student settings" @click="openSection('settings')"><Settings :size="17" /></button>
        </div>
        <button class="sidebar-logout" type="button" @click="logout"><LogOut :size="17" /> Log Out</button>
      </div>
    </aside>

    <section class="dashboard-main">
      <header class="dashboard-topbar">
        <div class="topbar-left">
          <button class="mobile-menu-trigger" type="button" aria-label="Open navigation" @click="mobileMenuOpen = true"><Menu :size="21" /></button>
          <div><p class="topbar-greeting">Good morning, {{ student.displayName }}!</p><p class="topbar-subtitle">Ready for another learning adventure?</p></div>
        </div>
        <div class="topbar-actions">
          <div class="topbar-popover-wrap">
            <button class="icon-button notification-button" type="button" aria-label="Notifications" :aria-expanded="notificationsOpen" @click="notificationsOpen = !notificationsOpen; profileMenuOpen = false"><Bell :size="19" /><span class="notification-dot" /></button>
            <div v-if="notificationsOpen" class="topbar-popover notification-popover"><div class="popover-heading"><strong>Notifications</strong><span>2 new</span></div><div class="notification-row"><span class="notification-row__icon"><Star :size="16" /></span><div><strong>A new adventure awaits</strong><p>Keep going with your learning today.</p></div></div><div class="notification-row"><span class="notification-row__icon notification-row__icon--pink"><Award :size="16" /></span><div><strong>Badge progress</strong><p>You’re getting closer to Science Star.</p></div></div></div>
          </div>
          <div class="topbar-popover-wrap profile-popover-wrap">
            <button class="topbar-profile-button" type="button" :aria-expanded="profileMenuOpen" @click="profileMenuOpen = !profileMenuOpen; notificationsOpen = false"><img :src="student.avatar" alt=""><span>{{ student.displayName }}</span><ChevronDown :size="15" /></button>
            <div v-if="profileMenuOpen" class="topbar-popover profile-popover"><button type="button" @click="openSection('settings')"><Settings :size="16" /> Profile & settings</button><button type="button" @click="logout"><LogOut :size="16" /> Log out</button></div>
          </div>
        </div>
      </header>

      <div v-if="isDashboard" class="dashboard-content">
        <div class="prototype-note"><Sparkles :size="14" /> UI prototype · learning details shown here are sample content and are not student records.</div>

        <section class="welcome-hero">
          <div class="welcome-hero__glow welcome-hero__glow--one" /><div class="welcome-hero__glow welcome-hero__glow--two" />
          <div class="hero-floating hero-floating--star"><Star :size="17" fill="currentColor" /></div><div class="hero-floating hero-floating--book"><BookOpen :size="19" /></div><div class="hero-floating hero-floating--spark"><Sparkles :size="16" /></div>
          <div class="welcome-hero__copy">
            <span class="hero-kicker"><Sparkles :size="14" /> YOUR NEXT CHAPTER STARTS HERE</span>
            <h1>Welcome Back,<br><span>Explorer!</span></h1>
            <p>Your NAT adventure continues! Explore your subjects, complete exciting challenges, and prepare yourself for success.</p>
            <div class="hero-actions"><button class="dashboard-primary-button" type="button" @click="openLesson('fractions')">Continue Learning <ArrowRight :size="17" /></button><span class="hero-microcopy"><Check :size="14" /> Little steps make big progress</span></div>
            <div class="hero-achievement-strip"><div><span class="hero-achievement-strip__icon"><Medal :size="17" /></span><span><small>YOUR LEVEL</small><strong>Level {{ student.level }} · {{ student.levelName }}</strong></span></div><i /><div><span class="hero-achievement-strip__icon hero-achievement-strip__icon--gold"><Star :size="17" fill="currentColor" /></span><span><small>POINTS EARNED</small><strong>{{ student.points.toLocaleString() }} XP</strong></span></div></div>
          </div>
          <div class="welcome-hero__visual" aria-label="NATventure student characters">
            <div class="hero-character-halo" /><div class="hero-character-platform" />
            <img class="hero-character hero-character--back" src="/characters/male-student.png" alt="Student explorer holding a book">
            <img class="hero-character hero-character--front" src="/characters/female-student.png" alt="Student explorer smiling with a book">
            <div class="hero-glass-note"><span><Trophy :size="17" /></span><div><strong>You’re doing great!</strong><small>Keep your adventure going</small></div></div>
          </div>
          <span class="hero-orbit hero-orbit--one" /><span class="hero-orbit hero-orbit--two" />
        </section>

        <section class="dashboard-stats" aria-label="Learning overview">
          <article class="dashboard-stat dashboard-stat--blue"><span class="dashboard-stat__icon"><BookOpen :size="20" /></span><div><small>MY SUBJECTS</small><strong>5</strong><span>adventures to explore</span></div><ArrowRight class="dashboard-stat__arrow" :size="16" /></article>
          <article class="dashboard-stat dashboard-stat--mint"><span class="dashboard-stat__icon"><BookCheck :size="20" /></span><div><small>COMPLETED LESSONS</small><strong>12</strong><span class="stat-inline-progress"><i><b /></i>Keep it up!</span></div><ArrowRight class="dashboard-stat__arrow" :size="16" /></article>
          <article class="dashboard-stat dashboard-stat--pink"><span class="dashboard-stat__icon"><Brain :size="20" /></span><div><small>QUIZ ACTIVITY</small><strong>8 <em>quizzes</em></strong><span>Average score · 82%</span></div><ArrowRight class="dashboard-stat__arrow" :size="16" /></article>
          <article class="dashboard-stat dashboard-stat--gold"><span class="dashboard-stat__icon"><Star :size="20" /></span><div><small>MY POINTS</small><strong>1,250 <em>XP</em></strong><span>Growing every day</span></div><ArrowRight class="dashboard-stat__arrow" :size="16" /></article>
        </section>

        <section class="dashboard-section-block">
          <div class="dashboard-section-heading"><div><span class="dashboard-section-kicker">PICK YOUR PATH</span><h2>Your Learning Adventures</h2><p>There’s always something new to discover.</p></div><button class="text-action" type="button" @click="openSection('subjects')">All subjects <ArrowRight :size="15" /></button></div>
          <div class="subject-adventure-grid">
            <article v-for="(subject, index) in subjects" :key="subject.slug" class="subject-adventure-card" :class="`subject-adventure-card--${subject.tone}`" :style="{ '--card-index': index }" @click="openSubject(subject.slug)">
              <div class="subject-adventure-card__top"><span class="subject-adventure-card__icon"><component :is="subject.icon" :size="21" /></span><span class="subject-card-index">0{{ index + 1 }}</span></div>
              <h3>{{ subject.name }}</h3><p>{{ subject.description }}</p>
              <div class="subject-card-lessons"><BookOpen :size="13" /> {{ subject.lessons }} lessons <span>{{ subject.progress }}%</span></div><div class="subject-progress-track"><i :style="{ width: `${subject.progress}%` }" /></div>
              <button type="button" @click.stop="openSubject(subject.slug)">Explore Subject <ArrowRight :size="14" /></button>
              <span class="subject-card-decoration" />
            </article>
          </div>
        </section>

        <div class="dashboard-content-grid">
          <section class="dashboard-section-block continue-section">
            <div class="dashboard-section-heading"><div><span class="dashboard-section-kicker">RIGHT WHERE YOU LEFT OFF</span><h2>Continue Your Journey</h2></div><button class="round-arrow-button" type="button" aria-label="View all lessons" @click="openSection('lessons')"><ArrowRight :size="17" /></button></div>
            <div class="continue-lesson-list">
              <article v-for="lesson in continueLessons" :key="lesson.id" class="continue-lesson-card">
                <span class="lesson-subject-icon" :class="`tone-${lesson.tone}`"><component :is="lesson.icon" :size="20" /></span><div class="continue-lesson-card__body"><span class="lesson-subject-label">{{ lesson.subject }}</span><h3>{{ lesson.title }}</h3><div class="lesson-progress-info"><span>{{ lesson.time }}</span><strong>{{ lesson.progress }}%</strong></div><div class="lesson-progress-track"><i :style="{ width: `${lesson.progress}%` }" /></div></div><button type="button" aria-label="Continue lesson" @click="openLesson(lesson.id)"><ArrowRight :size="17" /></button>
              </article>
            </div>
          </section>

          <section class="dashboard-section-block recommended-section">
            <div class="dashboard-section-heading"><div><span class="dashboard-section-kicker">A LITTLE NUDGE FORWARD</span><h2>Recommended for You</h2></div><span class="prototype-pill">SAMPLE</span></div>
            <div class="recommendation-list">
              <article v-for="lesson in recommended" :key="lesson.title" class="recommendation-card"><span class="recommendation-icon" :class="`tone-${lesson.tone}`"><component :is="lesson.icon" :size="18" /></span><div class="recommendation-card__body"><span class="recommendation-subject">{{ lesson.subject }} <i /> {{ lesson.duration }}</span><h3>{{ lesson.title }}</h3><p>{{ lesson.reason }}</p></div><button type="button" :aria-label="`Start ${lesson.title}`" @click="openLesson(lesson.title.toLowerCase().replaceAll(' ', '-') )"><ArrowRight :size="16" /></button></article>
            </div>
          </section>
        </div>

        <div class="dashboard-content-grid dashboard-content-grid--lower">
          <section class="dashboard-section-block activity-section">
            <div class="dashboard-section-heading"><div><span class="dashboard-section-kicker">YOUR RECENT WINS</span><h2>Recent Activities</h2></div><button class="text-action" type="button" @click="openSection('progress')">See progress <ArrowRight :size="15" /></button></div>
            <div class="activity-list"><article v-for="activity in activities" :key="activity.title" class="activity-item"><span class="activity-icon" :class="`tone-${activity.tone}`"><component :is="activity.icon" :size="16" /></span><div><strong>{{ activity.title }}</strong><p>{{ activity.detail }}</p></div><time>{{ activity.time }}</time></article></div>
          </section>
          <section class="dashboard-section-block achievement-section">
            <div class="dashboard-section-heading"><div><span class="dashboard-section-kicker">EVERY STEP COUNTS</span><h2>Your Achievements</h2></div><button class="text-action" type="button" @click="openSection('achievements')">View all <ArrowRight :size="15" /></button></div>
            <div class="achievement-grid"><article v-for="badge in achievements" :key="badge.title" class="achievement-badge" :class="{ 'achievement-badge--locked': !badge.earned }"><span class="achievement-badge__medal" :class="`tone-${badge.tone}`"><component :is="badge.icon" :size="20" /></span><strong>{{ badge.title }}</strong><small>{{ badge.subtitle }}</small><span v-if="badge.earned" class="badge-earned"><Check :size="10" /></span></article></div>
          </section>
        </div>

        <footer class="dashboard-footer"><RouterLink class="dashboard-footer__brand" to="/student/dashboard"><span><Compass :size="16" /></span><strong>NATventure</strong></RouterLink><p>Keep learning, keep exploring!</p><span>School of the Future · San Carlos City</span><small>Student Portal · v1.0</small></footer>
      </div>

      <div v-else class="dashboard-placeholder-page">
        <div class="dashboard-breadcrumb"><button type="button" @click="openSection('dashboard')">Dashboard</button><span>/</span><strong>{{ currentTitle }}</strong></div>
        <section class="dashboard-placeholder-card"><span class="dashboard-placeholder-icon"><component :is="navigation.find((item) => item.section === currentSection)?.icon || CircleHelp" :size="28" /></span><span class="dashboard-section-kicker">YOUR LEARNING SPACE</span><h1>{{ currentTitle }}</h1><p>This page is set up as a navigation destination. Its learning materials and student records can be connected when those modules are ready.</p><span class="prototype-pill">UI PROTOTYPE</span><div><button class="dashboard-primary-button" type="button" @click="openSection('dashboard')"><ArrowRight :size="16" class="back-arrow" /> Back to Dashboard</button></div></section>
      </div>
    </section>

    <nav class="dashboard-mobile-tabs" aria-label="Quick navigation"><button type="button" :class="{ active: currentSection === 'dashboard' }" @click="openSection('dashboard')"><LayoutDashboard :size="19" /><span>Home</span></button><button type="button" :class="{ active: currentSection === 'subjects' }" @click="openSection('subjects')"><BookOpen :size="19" /><span>Subjects</span></button><button type="button" :class="{ active: currentSection === 'lessons' }" @click="openSection('lessons')"><BookCheck :size="19" /><span>Lessons</span></button><button type="button" :class="{ active: currentSection === 'achievements' }" @click="openSection('achievements')"><Award :size="19" /><span>Rewards</span></button></nav>
  </main>
</template>
