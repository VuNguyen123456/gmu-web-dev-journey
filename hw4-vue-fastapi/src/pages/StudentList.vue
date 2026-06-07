<!--
  Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
  Student survey list: loads all surveys from the API, shows them in a table, and supports
  Update (navigate to edit) and Delete. Layout follows the original Angular-style list page.
-->
<style scoped>
.list-container {
  background: #fff;
  width: 90%;
  max-width: 1100px;
  margin: 40px auto;
  padding: 40px;
  border: 2px solid #006633;
}

.list-container h3 {
  margin-top: 0;
}

.action-message {
  color: #1b5e20;
  font-weight: 600;
  margin: 12px 0;
}

.error-message {
  color: #b71c1c;
  margin: 12px 0;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
  min-width: 720px;
}

thead th {
  background: #f8faf8;
  color: #006633;
  font-weight: 600;
  padding: 12px 10px;
  text-align: left;
  border-bottom: 2px solid #006633;
}

tbody td {
  padding: 10px;
  border-bottom: 1px solid #e0e0e0;
  vertical-align: middle;
}

tbody tr:hover {
  background: #fafafa;
}

.table-wrap {
  overflow-x: auto;
}

.actions-cell {
  white-space: nowrap;
}

.action-link {
  background: none;
  border: none;
  color: #006633;
  cursor: pointer;
  font: inherit;
  font-weight: 600;
  padding: 4px 8px;
  margin-right: 10px;
  text-decoration: underline;
}

.action-link:hover {
  color: #004d26;
}

.action-link--delete {
  color: #c62828;
}

.action-link--delete:hover {
  color: #8e0000;
}
</style>

<template>
  <div>
    <div id="top" class="heading-box" style="margin-top: 20px;">
      <h1>George Mason University - Student Survey List</h1>
    </div>

    <div class="nav-buttons">
      <router-link class="nav-btn nav-btn--secondary" to="/">Home</router-link>
    </div>

    <div class="list-container">
      <h3>Student Survey Submissions</h3>

      <p v-if="loading">Loading surveys...</p>
      <p v-if="actionMessage" class="action-message">{{ actionMessage }}</p>
      <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

      <div v-if="surveys.length > 0" class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>City</th>
              <th>State</th>
              <th>Survey Date</th>
              <th>Recommendation</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="survey in surveys" :key="surveyKey(survey)">
              <td>{{ survey.id }}</td>
              <td>{{ survey.firstName }}</td>
              <td>{{ survey.lastName }}</td>
              <td>{{ survey.city }}</td>
              <td>{{ survey.state }}</td>
              <td>{{ formatSurveyDate(survey.surveyDate) }}</td>
              <td>{{ survey.recommendation }}</td>
              <td class="actions-cell">
                <button
                  type="button"
                  class="action-link"
                  :disabled="survey.id == null"
                  @click="onUpdateSurvey(survey)"
                >
                  Update
                </button>
                <button
                  type="button"
                  class="action-link action-link--delete"
                  :disabled="survey.id == null"
                  @click="onDeleteSurvey(survey)"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p v-else-if="!loading">No student surveys available.</p>
    </div>
  </div>
</template>

<script>
/**
 * List page: StudentServeyService for GET/DELETE; update navigates to the survey form route.
 */
import { deleteSurvey, getAllSurveys } from '../services/StudentServeyService.js'

export default {
  name: 'StudentListView',
  data() {
    return {
      surveys: [],
      loading: true,
      errorMessage: '',
      actionMessage: '',
    }
  },
  mounted() {
    this.refresh()
  },
  methods: {
    surveyKey(s) {
      return s.id != null ? s.id : `${s.email}-${s.firstName}`
    },
    formatSurveyDate(value) {
      if (value == null || value === '') return '—'
      if (typeof value === 'string') return value.slice(0, 10)
      try {
        return String(value).slice(0, 10)
      } catch {
        return '—'
      }
    },
    onUpdateSurvey(survey) {
      if (survey.id == null) return
      this.$router.push(`/survey/${survey.id}`)
    },
    async onDeleteSurvey(survey) {
      if (survey.id == null) return
      if (!window.confirm('Delete this survey?')) return
      this.actionMessage = ''
      this.errorMessage = ''
      try {
        await deleteSurvey(survey.id)
        this.actionMessage = 'Survey deleted.'
        await this.refresh()
      } catch (e) {
        this.errorMessage = e.message || 'Delete failed.'
      }
    },
    async refresh() {
      this.loading = true
      this.errorMessage = ''
      try {
        this.surveys = await getAllSurveys()
        if (!Array.isArray(this.surveys)) {
          this.surveys = []
        }
      } catch (e) {
        this.errorMessage = e.message || 'Failed to load surveys.'
        this.surveys = []
      } finally {
        this.loading = false
      }
    },
  },
}
</script>
