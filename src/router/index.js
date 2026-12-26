import LandingPage from '../pages/LandingPage.vue'
import LoginPage from '../pages/LoginPage.vue'
import SignupPage from '../pages/SignupPage.vue'
import StudentDashboardPage from '../pages/StudentDashboardPage.vue'

export default [
  { path: '/', component: LandingPage },
  { path: '/login', component: LoginPage },
  { path: '/signup', component: SignupPage },
  { path: '/student/dashboard', component: StudentDashboardPage, meta: { requiresStudent: true } },
  { path: '/student/subjects/:subject', component: StudentDashboardPage, meta: { requiresStudent: true } },
  { path: '/student/lessons/:lesson', component: StudentDashboardPage, meta: { requiresStudent: true } },
  { path: '/student/:section', component: StudentDashboardPage, meta: { requiresStudent: true } },
]
