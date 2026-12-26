import { reactive } from 'vue'
import { DEV_STUDENT_CREDENTIALS, TEST_STUDENT } from './devStudentConfig'

const STORAGE_KEY = 'natventure-dev-student-session'

function readStoredStudent() {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

export const devStudentSession = reactive({ student: readStoredStudent() })

export function loginTestStudent(email, password) {
  if (email.trim().toLowerCase() !== DEV_STUDENT_CREDENTIALS.email || password !== DEV_STUDENT_CREDENTIALS.password) {
    return false
  }

  devStudentSession.student = { ...TEST_STUDENT }
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(TEST_STUDENT))
  } catch {
    // Keep the in-memory prototype session if browser storage is unavailable.
  }
  return true
}

export function logoutTestStudent() {
  devStudentSession.student = null
  try {
    sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // The in-memory state is still cleared if browser storage is unavailable.
  }
}

export function hasTestStudentSession() {
  return devStudentSession.student?.role === 'student'
}
