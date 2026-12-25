import LandingPage from '../pages/LandingPage.vue'
import LoginPage from '../pages/LoginPage.vue'
import SignupPage from '../pages/SignupPage.vue'
import StudentDashboardPage from '../pages/StudentDashboardPage.vue'

export default [
  { path: '/', component: LandingPage },
  { path: '/login', component: LoginPage },
  { path: '/signup', component: SignupPage },
  { path: '/student/dashboard', component: StudentDashboardPage },
  { path: '/student/subjects/:subject', component: StudentDashboardPage },
  { path: '/student/lessons/:lesson', component: StudentDashboardPage },
  { path: '/student/:section', component: StudentDashboardPage },
]
