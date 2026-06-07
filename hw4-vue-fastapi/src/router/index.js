/**
 * Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
 * Vue Router is used to navigate between different pages in the application.
 */
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import StudentSurvey from '../pages/StudentSurvey.vue'
import StudentList from '../pages/StudentList.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/survey', name: 'survey-new', component: StudentSurvey },
  { path: '/survey/:id', name: 'survey-edit', component: StudentSurvey },
  { path: '/student-list', name: 'student-list', component: StudentList },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router
