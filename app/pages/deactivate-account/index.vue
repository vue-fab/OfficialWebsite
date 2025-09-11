<template>
  <div class="deactivate-page">
    <div class="center-wrap">
      <div class="form-card">
        <h1 class="title">Deactivate Account</h1>
        <p class="subtitle">
          Note: We will process your account cancellation request within 15 business days.
        </p>

        <form @submit.prevent="onSubmit" class="form">
          <div class="field">
            <label class="label">Email</label>
            <input
              v-model.trim="form.email"
              type="email"
              placeholder="you@example.com"
              class="input"
            />
            <p v-if="touched.email && errors.email" class="error">{{ errors.email }}</p>
          </div>

          <div class="field">
            <label class="label">Password</label>
            <input
              v-model="form.password"
              type="password"
              placeholder="Enter your password"
              class="input"
            />
            <p v-if="touched.password && errors.password" class="error">{{ errors.password }}</p>
          </div>

          <div class="field">
            <label class="label">Confirm Password</label>
            <input
              v-model="form.confirmPassword"
              type="password"
              placeholder="Re-enter your password"
              class="input"
            />
            <p v-if="touched.confirmPassword && errors.confirmPassword" class="error">
              {{ errors.confirmPassword }}
            </p>
          </div>

          <div class="actions">
            <button
              type="submit"
              class="btn btn-danger"
              @click="markAllTouched"
            >
              Delete Account
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Fake Success Modal -->
    <div v-if="successVisible" class="modal">
      <div class="modal__backdrop" @click="successVisible = false"></div>
      <div class="modal__dialog">
        <div class="modal__icon">✓</div>
        <h2 class="modal__title">Deactivation Successful</h2>
        <div class="modal__actions">
          <button type="button" class="btn" @click="successVisible = false">Got it</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed, ref } from 'vue'

type FormState = {
  email: string
  password: string
  confirmPassword: string
}

const form = reactive<FormState>({
  email: '',
  password: '',
  confirmPassword: '',
})

const touched = reactive<Record<keyof FormState, boolean>>({
  email: false,
  password: false,
  confirmPassword: false,
})

const errors = reactive<Record<keyof FormState, string | null>>({
  email: null,
  password: null,
  confirmPassword: null,
})

const emailPattern =
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/

const validate = () => {
  errors.email = !form.email
    ? 'Please enter your email'
    : !emailPattern.test(form.email)
      ? 'Invalid email format'
      : null

  errors.password = !form.password
    ? 'Please enter your password'
    : form.password.length < 6
      ? 'Password must be at least 6 characters'
      : null

  errors.confirmPassword = !form.confirmPassword
    ? 'Please confirm your password'
    : form.confirmPassword !== form.password
      ? 'Passwords do not match'
      : null
}

const isValid = computed(() => {
  validate()
  return !errors.email && !errors.password && !errors.confirmPassword
})

const successVisible = ref(false)

const markAllTouched = () => {
  touched.email = true
  touched.password = true
  touched.confirmPassword = true
}

const onSubmit = () => {
  markAllTouched()
  if (!isValid.value) return
  // Integrate real backend deletion logic here (e.g., call API)
  // For now, per requirement, only show a fake success modal
  successVisible.value = true
}

const showFakeSuccess = () => {
  // Directly show the fake success modal
  successVisible.value = true
}
</script>

<style scoped lang="scss">
.deactivate-page {
  min-height: calc(100vh);
  background: radial-gradient(1200px 600px at 20% -10%, rgba(142,160,255,0.2), transparent),
              radial-gradient(1000px 500px at 120% 10%, rgba(246,165,255,0.18), transparent),
              #0b0f1f;
  color: #fff;
  padding: 24px;
}

.center-wrap {
  min-height: calc(100vh - 120px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-card {
  width: 100%;
  max-width: 600px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  padding: 28px;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.35);
}

.title {
  font-size: 28px;
  font-weight: 800;
  margin-bottom: 8px;
  letter-spacing: 0.2px;
}

.subtitle {
  color: rgba(255,255,255,0.7);
  margin-bottom: 22px;
  line-height: 1.6;
}

.form { display: grid; gap: 18px; }

.field { display: grid; gap: 8px; }

.label { font-weight: 700; font-size: 14px; color: #e7e7ea; }

.input {
  width: 100%;
  height: 44px;
  border-radius: 12px;
  padding: 0 14px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.18);
  color: #fff;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.input::placeholder { color: rgba(255,255,255,0.45); }

.input:focus {
  border-color: rgba(142,160,255,0.8);
  box-shadow: 0 0 0 4px rgba(142,160,255,0.18);
  background: rgba(255,255,255,0.06);
}

.error {
  color: #ff7b7b;
  font-size: 12px;
}

.actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  appearance: none;
  border: none;
  border-radius: 12px;
  padding: 12px 18px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02));
  border: 1px solid rgba(255,255,255,0.18);
  cursor: pointer;
  transition: transform 0.08s ease, box-shadow 0.2s ease, background 0.2s ease;
  box-shadow: 0 6px 16px rgba(0,0,0,0.25);
}

.btn:hover { transform: translateY(-1px); }

.btn:active { transform: translateY(0); }

.btn:disabled { opacity: 0.5; cursor: not-allowed; }

.btn-danger {
  background: linear-gradient(180deg, rgba(255, 88, 88, 0.9), rgba(255, 60, 60, 0.8));
  border: 1px solid rgba(255, 80, 80, 0.6);
}

.btn-danger:hover {
  box-shadow: 0 8px 22px rgba(255, 70, 70, 0.35);
}

.btn-secondary {
  background: linear-gradient(180deg, rgba(90, 99, 135, 0.85), rgba(64, 72, 106, 0.85));
  border: 1px solid rgba(130, 140, 180, 0.45);
}

.btn-secondary:hover {
  box-shadow: 0 8px 22px rgba(130, 140, 180, 0.28);
}

/* Modal */
.modal { position: fixed; inset: 0; z-index: 50; }
.modal__backdrop { position: absolute; inset: 0; background: rgba(0,0,0,0.72); }
.modal__dialog {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 300px;
  padding: 16px;
}
.modal__dialog {
  padding: 24px;
}
.modal__dialog {
  flex-direction: column;
  gap: 12px;
  width: min(560px, 92vw);
  margin: auto;
  border-radius: 16px;
  background: rgba(22, 24, 45, 0.95);
  backdrop-filter: blur(8px);
}
.modal__icon {
  width: 44px; height: 44px; display: flex; align-items: center; justify-content: center;
  border-radius: 999px; background: rgba(16, 185, 129, 0.18); color: #34d399; font-weight: 900; font-size: 20px;
}
.modal__title { font-size: 20px; font-weight: 800; margin-top: 4px; }
.modal__desc { color: rgba(255,255,255,0.75); }
.modal__actions { display: flex; justify-content: flex-end; width: 100%; margin-top: 6px; }
</style>