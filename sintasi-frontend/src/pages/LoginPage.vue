<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <q-page class="flex flex-center login-container">
        <q-card class="login-card shadow-5">
          <q-card-section class="text-center q-pt-xl q-pb-md">
            <img
              src="~assets/logo-medisin.png"
              alt="Medisin Logo"
              class="login-logo"
            />
          </q-card-section>

          <q-card-section class="q-px-xl q-pb-xl">
            <q-form @submit.prevent="handleLogin" class="q-gutter-md">

              <q-input
                v-model="email"
                type="email"
                placeholder="Email"
                filled
                rounded
                dense
                bg-color="grey-3"
                input-class="q-px-sm"
                :rules="[val => !!val || 'Email tidak boleh kosong']"
                hide-bottom-space
              />

              <q-input
                v-model="password"
                type="password"
                placeholder="Password"
                filled
                rounded
                dense
                bg-color="grey-3"
                input-class="q-px-sm"
                :rules="[val => !!val || 'Password tidak boleh kosong']"
                hide-bottom-space
              />

              <div class="q-mt-lg">
                <q-btn
                  label="LOGIN"
                  type="submit"
                  color="primary"
                  class="full-width login-btn text-weight-bold"
                />
              </div>

            </q-form>
          </q-card-section>
        </q-card>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from 'boot/axios'
import { useQuasar } from 'quasar'

const router = useRouter()
const $q = useQuasar()

const email = ref('')
const password = ref('')

const handleLogin = async () => {
  $q.loading.show({
    message: 'Logging in...'
  })

  try {
    const response = await api.post('/login', {
      email: email.value,
      password: password.value
    })

    const token =
      response.data.token ||
      response.data.data?.token

    if (!token) {
      throw new Error('Token not found')
    }

    // ✅ simpan token asli (ONLY ONCE)
    localStorage.setItem('token', token)

    $q.notify({
      color: 'positive',
      position: 'top',
      message: 'Login successful',
      icon: 'done'
    })

    // kasih sedikit delay biar UX halus
    setTimeout(() => {
      router.push('/dashboard')
    }, 300)

  } catch (error) {
    console.error('LOGIN ERROR:', error.response?.data || error)

    $q.notify({
      color: 'negative',
      position: 'top',
      message:
        error.response?.data?.message ||
        'Email or password is incorrect',
      icon: 'report_problem'
    })
  } finally {
    $q.loading.hide()
  }
}
</script>

<style scoped>
.login-container {
  background-color: #2F69CD;
  min-height: 100vh;
}

.login-card {
  width: 100%;
  max-width: 460px;
  border-radius: 24px;
  background: #ffffff;
}

.login-logo {
  height: 50px;
  max-width: 100%;
  object-fit: contain;
}

.login-btn {
  background-color: #2F69CD !important;
  border-radius: 20px;
  padding: 10px 0;
  font-size: 14px;
  letter-spacing: 1px;
}

:deep(.q-field--filled .q-field__control) {
  border-radius: 20px !important;
  background: #E0E0E0 !important;
}

:deep(.q-field--filled .q-field__control:before),
:deep(.q-field--filled .q-field__control:after) {
  border-bottom: none !important;
}
</style>