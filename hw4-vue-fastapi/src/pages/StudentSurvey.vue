<!--
  Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
  Student survey form: new submission at /survey and edit at /survey/:id.
  Collects fields, validates required input before calling the API, and shows success or
  user-friendly error messages (including field-level hints).
-->
<style>
/* Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
   Styles for the student survey form layout and submit/update message UI. */
/* Intentionally left minimal.
   Shared GMU theme styles are now in src/assets/global.css */

.submit-message {
  border-radius: 6px;
  margin: 10px 0 14px;
  padding: 10px 12px;
}

.submit-message--success {
  background: #e8f5e9;
  border: 1px solid #66bb6a;
  color: #1b5e20;
}

.submit-message--error {
  background: #ffebee;
  border: 1px solid #ef5350;
  color: #b71c1c;
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 8px;
}

.form-btn {
  border: 1px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 600;
  min-width: 120px;
  padding: 9px 16px;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.12s ease;
}

.form-btn:active {
  transform: translateY(1px);
}

.form-btn--primary {
  background: #006633;
  border-color: #006633;
  color: #ffffff;
}

.form-btn--primary:hover {
  background: #005227;
  border-color: #005227;
}

.form-btn--secondary {
  background: #ffcc00;
  border-color: #e0b000;
  color: #333333;
}

.form-btn--secondary:hover {
  background: #f0bf00;
}

/* Match Angular / W3.CSS-style utility classes used in the original template */
.w3-center {
  text-align: center;
}

.w3-large {
  font-size: 1.125rem;
}

/* Asterisk in intro line (not inside .form-control label) */
.survey-container > .w3-large .required {
  color: red;
}

.field-error {
  color: #c62828;
  font-size: 0.875rem;
  margin-top: 6px;
}

.form-control--invalid input,
.form-control--invalid select,
.form-control--invalid textarea {
  border-color: #ef5350 !important;
}

.checkbox-group--invalid,
.radio-group--invalid {
  outline: 2px solid #ef5350;
  outline-offset: 4px;
  padding: 8px;
  border-radius: 4px;
}
</style>

<!--
  Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
  Layout mirrors the Angular survey page; Vue uses v-model instead of formControlName.
-->
<template>
  <div>
    <div id="top" class="heading-box" style="margin-top: 20px;">
      <h1>George Mason University - Student Survey Form</h1>
    </div>

    <div class="nav-buttons">
      <router-link class="nav-btn nav-btn--primary" to="/">Home</router-link>
      <router-link class="nav-btn nav-btn--secondary" to="/student-list">Student List</router-link>
    </div>

    <div class="survey-container">
      <h3 class="w3-center">{{ isEditMode ? 'Update Student Survey' : 'Student Survey' }}</h3>
      <p class="w3-center w3-large">
        Please fill out the survey. Fields marked with <span class="required">*</span> are required.
      </p>

      <form @submit.prevent="onSubmit" autocomplete="on" novalidate>
        <div class="form-control" :class="{ 'form-control--invalid': fieldErrors.firstName }">
          <label for="firstName">First Name <span class="required">*</span></label>
          <input
            id="firstName"
            v-model="form.firstName"
            type="text"
            autocomplete="given-name"
            @input="clearFieldError('firstName')"
          />
          <div v-if="fieldErrors.firstName" class="field-error">{{ fieldErrors.firstName }}</div>
        </div>

        <div class="form-control" :class="{ 'form-control--invalid': fieldErrors.lastName }">
          <label for="lastName">Last Name <span class="required">*</span></label>
          <input
            id="lastName"
            v-model="form.lastName"
            type="text"
            autocomplete="family-name"
            @input="clearFieldError('lastName')"
          />
          <div v-if="fieldErrors.lastName" class="field-error">{{ fieldErrors.lastName }}</div>
        </div>

        <div class="form-control" :class="{ 'form-control--invalid': fieldErrors.streetAddress }">
          <label for="streetAddress">Street Address <span class="required">*</span></label>
          <input
            id="streetAddress"
            v-model="form.streetAddress"
            type="text"
            autocomplete="street-address"
            @input="clearFieldError('streetAddress')"
          />
          <div v-if="fieldErrors.streetAddress" class="field-error">{{ fieldErrors.streetAddress }}</div>
        </div>

        <div class="form-control" :class="{ 'form-control--invalid': fieldErrors.city }">
          <label for="city">City <span class="required">*</span></label>
          <input
            id="city"
            v-model="form.city"
            type="text"
            autocomplete="address-level2"
            @input="clearFieldError('city')"
          />
          <div v-if="fieldErrors.city" class="field-error">{{ fieldErrors.city }}</div>
        </div>

        <div class="form-control" :class="{ 'form-control--invalid': fieldErrors.state }">
          <label for="state">State <span class="required">*</span></label>
          <input
            id="state"
            v-model="form.state"
            type="text"
            autocomplete="address-level1"
            @input="clearFieldError('state')"
          />
          <div v-if="fieldErrors.state" class="field-error">{{ fieldErrors.state }}</div>
        </div>

        <div class="form-control" :class="{ 'form-control--invalid': fieldErrors.zip }">
          <label for="zip">Zip <span class="required">*</span></label>
          <input
            id="zip"
            v-model="form.zip"
            type="text"
            autocomplete="postal-code"
            @input="clearFieldError('zip')"
            @blur="populateFromZIPCode"
          />
          <div v-if="zipStatusMessage" style="color: red; margin-top: 6px">
            {{ zipStatusMessage }}
          </div>
          <div v-if="fieldErrors.zip" class="field-error">{{ fieldErrors.zip }}</div>
        </div>

        <div class="form-control" :class="{ 'form-control--invalid': fieldErrors.telephone }">
          <label for="telephone">Telephone Number <span class="required">*</span></label>
          <input
            id="telephone"
            v-model="form.telephone"
            type="tel"
            autocomplete="tel"
            @input="clearFieldError('telephone')"
          />
          <div v-if="fieldErrors.telephone" class="field-error">{{ fieldErrors.telephone }}</div>
        </div>

        <div class="form-control" :class="{ 'form-control--invalid': fieldErrors.email }">
          <label for="email">E-mail <span class="required">*</span></label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            autocomplete="email"
            @input="clearFieldError('email')"
          />
          <div v-if="fieldErrors.email" class="field-error">{{ fieldErrors.email }}</div>
        </div>

        <div class="form-control" :class="{ 'form-control--invalid': fieldErrors.surveyDate }">
          <label for="surveyDate">Date of Survey <span class="required">*</span></label>
          <input
            id="surveyDate"
            v-model="form.surveyDate"
            type="date"
            autocomplete="off"
            @change="clearFieldError('surveyDate')"
          />
          <div v-if="fieldErrors.surveyDate" class="field-error">{{ fieldErrors.surveyDate }}</div>
        </div>

        <div class="checkbox-group">
          <div><label>What did you like most about the campus?</label></div>
          <label v-for="item in likedOptions" :key="item.value">
            <input type="checkbox" :value="item.value" v-model="form.likedMost" />
            {{ item.label }}
          </label>
        </div>

        <div
          class="radio-group"
          :class="{ 'radio-group--invalid': fieldErrors.interestSource }"
        >
          <div>
            <label>How did you become interested in the university? <span class="required">*</span></label>
          </div>
          <label v-for="opt in interestOptions" :key="opt.value">
            <input
              type="radio"
              v-model="form.interestSource"
              :value="opt.value"
              @change="clearFieldError('interestSource')"
            />
            {{ opt.label }}
          </label>
          <div v-if="fieldErrors.interestSource" class="field-error">{{ fieldErrors.interestSource }}</div>
        </div>

        <div class="form-control" :class="{ 'form-control--invalid': fieldErrors.recommendation }">
          <label for="recommendation">
            How likely are you to recommend this school to other prospective students?
            <span class="required">*</span>
          </label>
          <select
            id="recommendation"
            v-model="form.recommendation"
            @change="clearFieldError('recommendation')"
          >
            <option value="">-- Please select an option --</option>
            <option value="Very Likely">Very Likely</option>
            <option value="Likely">Likely</option>
            <option value="Unlikely">Unlikely</option>
          </select>
          <div v-if="fieldErrors.recommendation" class="field-error">{{ fieldErrors.recommendation }}</div>
        </div>

        <div class="form-control">
          <label for="comments">Additional Comments</label>
          <textarea id="comments" v-model="form.comments" rows="5"></textarea>
        </div>

        <div class="form-actions">
          <button type="submit" class="form-btn form-btn--primary">
            {{ isEditMode ? 'Update' : 'Submit' }}
          </button>
          <button type="button" class="form-btn form-btn--secondary" @click="onCancel">
            Cancel
          </button>
        </div>

        <p
          v-if="submitStatusMessage"
          :class="submitMessageClass"
        >
          {{ submitStatusMessage }}
        </p>
      </form>
    </div>
  </div>
</template>

<script>
/**
 * Survey form: owns UI state and user messages.
 * HTTP to the FastAPI backend goes through ../services/StudentServeyService.js — not raw fetch here —
 * so URL, methods, and error handling stay in one place (easier to test and change).
 */
import {
  createSurvey,
  getSurveyById,
  updateSurvey,
} from '../services/StudentServeyService.js'
import zipcodesData from '../assets/zipcodes.json'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default {
  data() {
    return {
      // Determines create vs edit mode
      isEditMode: false,
      surveyId: null,

      zipStatusMessage: '',
      submitStatusMessage: '',
      /** Timeout id for auto-hiding success message (cleared on unmount / new submit). */
      submitStatusTimer: null,
      /** Per-field validation messages (keys match form fields). */
      fieldErrors: {},

      // Checkbox options (value = API JSON; label = display text like Angular)
      likedOptions: [
        { value: 'students', label: 'Students' },
        { value: 'location', label: 'Location' },
        { value: 'campus', label: 'Campus' },
        { value: 'atmosphere', label: 'Atmosphere' },
        { value: 'dorm rooms', label: 'Dorm Rooms' },
        { value: 'sports', label: 'Sports' },
      ],

      interestOptions: [
        { value: 'friends', label: 'Friends' },
        { value: 'television', label: 'Television' },
        { value: 'internet', label: 'Internet' },
        { value: 'other', label: 'Other' },
      ],

      // Form state (replaces Angular FormGroup)
      form: {
        firstName: '',
        lastName: '',
        streetAddress: '',
        city: '',
        state: '',
        zip: '',
        telephone: '',
        email: '',
        surveyDate: '',
        likedMost: [],
        interestSource: '',
        recommendation: '',
        comments: ''
      }
    };
  },

  computed: {
    /** Maps submit text to green vs red box */
    submitMessageClass() {
      if (!this.submitStatusMessage) return []
      const t = this.submitStatusMessage.toLowerCase()
      if (t.includes('successfully')) {
        return ['submit-message', 'submit-message--success']
      }
      const isError =
        t.includes('fix the errors') ||
        t.includes('highlighted') ||
        t.includes('missing') ||
        t.includes('request failed') ||
        t.includes('server could not') ||
        t.includes('something went wrong') ||
        t.includes('could not load') ||
        t.includes('could not save') ||
        t.includes('invalid') ||
        t.includes('failed') ||
        t.includes(' error') ||
        t.startsWith('error')
      return ['submit-message', isError ? 'submit-message--error' : 'submit-message--success']
    },
  },

  // Runs when component loads (replaces ngOnInit)
  mounted() {
    const id = this.$route?.params?.id;

    if (id) {
      this.isEditMode = true;
      this.surveyId = id;
      this.loadSurvey(id);
    }
  },

  beforeUnmount() {
    this.clearSubmitStatusTimer()
  },

  methods: {
    clearSubmitStatusTimer() {
      if (this.submitStatusTimer != null) {
        clearTimeout(this.submitStatusTimer)
        this.submitStatusTimer = null
      }
    },

    /** Hide green success banner after a few seconds (errors stay until user acts). */
    scheduleDismissSuccessMessage() {
      this.clearSubmitStatusTimer()
      this.submitStatusTimer = setTimeout(() => {
        this.submitStatusMessage = ''
        this.submitStatusTimer = null
      }, 5000)
    },

    clearFieldError(key) {
      if (!(key in this.fieldErrors)) return
      const next = { ...this.fieldErrors }
      delete next[key]
      this.fieldErrors = next
    },

    /** Returns true when the form is valid. Sets fieldErrors for any problems. */
    validateForm() {
      const e = {}
      const need = (fieldKey, label) => {
        const raw = this.form[fieldKey]
        const s = typeof raw === 'string' ? raw.trim() : raw
        if (s === '' || s == null) {
          e[fieldKey] = `${label} is required. Please fill it in.`
        }
      }

      need('firstName', 'First name')
      need('lastName', 'Last name')
      need('streetAddress', 'Street address')
      need('city', 'City')
      need('state', 'State')
      need('zip', 'Zip')
      need('telephone', 'Telephone number')
      need('email', 'E-mail')
      need('surveyDate', 'Date of survey')
      need('recommendation', 'Recommendation')

      const em = (this.form.email || '').trim()
      if (!e.email && em && !EMAIL_RE.test(em)) {
        e.email = 'Enter a valid e-mail address.'
      }

      const src = (this.form.interestSource || '').trim()
      if (!src) {
        e.interestSource = 'Choose how you became interested in the university.'
      }

      this.fieldErrors = e
      return Object.keys(e).length === 0
    },

    // Look up city/state from bundled zip list (no fetch — avoids missing /public path).
    populateFromZIPCode() {
      const zip = (this.form.zip || '').trim()
      if (!zip) {
        this.zipStatusMessage = ''
        return
      }

      const list = zipcodesData.zipcodes || []
      const match = list.find((z) => z.zip === zip)

      if (match) {
        this.form.city = match.city
        this.form.state = match.state
        this.zipStatusMessage = ''
      } else {
        this.zipStatusMessage = 'Invalid zip'
      }
    },

    // create vs update — client validation first; API errors are normalized in the service
    async onSubmit() {
      this.clearSubmitStatusTimer()
      this.submitStatusMessage = ''
      if (!this.validateForm()) {
        this.submitStatusMessage =
          'Please fix the errors highlighted below, then submit again.'
        return
      }

      this.fieldErrors = {}
      try {
        if (this.isEditMode) {
          await updateSurvey(this.surveyId, this.form)
          this.submitStatusMessage = 'Updated successfully.'
          this.zipStatusMessage = ''
          this.scheduleDismissSuccessMessage()
        } else {
          await createSurvey(this.form)
          this.submitStatusMessage = 'Submitted successfully.'
          this.clearFormFields()
          this.scheduleDismissSuccessMessage()
        }
      } catch (err) {
        this.submitStatusMessage = err.message || 'Request failed.'
      }
    },

    async loadSurvey(id) {
      this.clearSubmitStatusTimer()
      this.submitStatusMessage = ''
      this.fieldErrors = {}
      try {
        const data = await getSurveyById(id)
        this.form = { ...this.form, ...data }
        if (!Array.isArray(this.form.likedMost)) {
          this.form.likedMost = []
        }
      } catch (e) {
        this.submitStatusMessage = e.message || 'Could not load survey.'
      }
    },

    /** Empty all form fields and zip/helper messages (keeps submitStatusMessage). */
    clearFormFields() {
      this.fieldErrors = {}
      this.zipStatusMessage = ''
      Object.keys(this.form).forEach((k) => {
        this.form[k] = Array.isArray(this.form[k]) ? [] : ''
      })
    },

    // Reset form
    onCancel() {
      this.clearSubmitStatusTimer()
      this.submitStatusMessage = ''
      this.clearFormFields()
    },
  }
};
</script>
