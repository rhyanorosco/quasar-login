<template>
  <q-page class="flex flex-center">
    <q-card style="min-width: 350px">
      <q-card-section>
        <div class="text-h6">Quasar Supabase Login</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="handleLogin" class="q-gutter-md">
          <q-input
            filled
            v-model="email"
            label="Email"
            type="email"
            lazy-rules
            :rules="[val => !!val || 'Email is required']"
          />

          <q-input
            filled
            v-model="password"
            label="Password"
            type="password"
            lazy-rules
            :rules="[val => !!val || 'Password is required']"
          />

          <q-banner v-if="authStore.error" dense rounded class="text-white bg-negative">
            {{ authStore.error }}
          </q-banner>

          <div>
            <q-btn
              label="Login"
              type="submit"
              color="primary"
              :loading="authStore.loading"
              class="full-width"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from 'stores/auth'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')

async function handleLogin() {
  // Clear any previous error before attempting new login
  authStore.error = null 
  
  const success = await authStore.signIn(email.value, password.value)

  if (success) {
    $q.notify({
      type: 'positive',
      message: 'Login successful!',
      position: 'top'
    })
    // Redirect to the protected area (e.g., the home page)
    router.push('/')
  } else {
    // Error is already set in the Pinia store and displayed via q-banner
    $q.notify({
      type: 'negative',
      message: 'Login failed. Check details.',
      position: 'top'
    })
  }
}
</script>