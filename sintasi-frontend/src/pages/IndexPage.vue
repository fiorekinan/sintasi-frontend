<template>
  <q-page class="page-bg flex flex-center">

    <q-card class="main-card">

      <div class="text-center logo-wrapper">
        <img
          src="~assets/logo-medisin.png"
          alt="Medisin Logo"
          class="logo"
        />
      </div>

      <div class="button-wrapper">
        <q-btn
          label="TAMBAH PASIEN"
          color="primary"
          class="action-btn"
          @click="showModalTambah = true"
        />

        <q-btn
          label="BUAT KUNJUNGAN"
          class="visit-btn"
          @click="showModalKunjungan = true"
        />
      </div>

      <div class="table-wrapper">

        <q-table
          :rows="rows"
          :columns="columns"
          row-key="id"
          flat
          bordered
          :loading="loading"
          hide-pagination
          hide-bottom
          :rows-per-page-options="[0]"
        >
          <template v-slot:loading>
            <q-inner-loading showing color="primary" />
          </template>
        </q-table>

      </div>

      <div class="logout-wrapper">
        <q-btn
          label="LOGOUT"
          color="negative"
          icon="logout"
          class="logout-btn"
          @click="handleLogout"
        />
      </div>

      <ModalTambahPasien
        v-model="showModalTambah"
        @simpan="simpanPasienKeBackend"
      />

      <ModalBuatKunjungan
        v-model="showModalKunjungan"
        @cari-pasien="cariPasienKeBackend"
        @buat-kunjungan="simpanKunjunganKeBackend"
      />

    </q-card>

  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { api } from 'boot/axios'
import { useQuasar } from 'quasar'

import ModalTambahPasien from 'components/ModalTambahPasien.vue'
import ModalBuatKunjungan from 'components/ModalBuatKunjungan.vue'

const router = useRouter()
const $q = useQuasar()

const loading = ref(false)
const showModalTambah = ref(false)
const showModalKunjungan = ref(false)
const rows = ref([])

const columns = [
  { name: 'no', label: 'NO', field: 'no', align: 'center' },
  { name: 'no_rm', label: 'NO REKAM MEDIK', field: 'no_rm', align: 'center' },
  { name: 'nama', label: 'NAMA PASIEN', field: 'nama', align: 'center' },
  { name: 'nik', label: 'NIK', field: 'nik', align: 'center' },
  { name: 'alamat', label: 'ALAMAT', field: 'alamat', align: 'center' },
  { name: 'jumlah_kunjungan', label: 'JML KUNJUNGAN', field: 'jumlah_kunjungan', align: 'center' }
]

const fetchPasienData = async () => {
  loading.value = true

  try {
    const response = await api.get('/patients')

    rows.value = (response.data.data || response.data).map((item, index) => ({
      no: index + 1,
      ...item
    }))
  } catch {
    $q.notify({
      color: 'negative',
      position: 'top',
      message: 'Gagal memuat data pasien',
      icon: 'error'
    })
  } finally {
    loading.value = false
  }
}

const handleLogout = () => {
  localStorage.removeItem('token')

  $q.notify({
    color: 'positive',
    position: 'top',
    message: 'Logout berhasil',
    icon: 'logout'
  })

  router.push('/login')
}

const simpanPasienKeBackend = async (dataForm) => {
  $q.loading.show({ message: 'Menyimpan data pasien...' })

  try {
    await api.post('/patients', dataForm)

    $q.notify({
      color: 'positive',
      position: 'top',
      message: 'Data pasien berhasil ditambahkan',
      icon: 'done'
    })

    fetchPasienData()
  } catch {
    $q.notify({
      color: 'negative',
      position: 'top',
      message: 'Gagal menyimpan data pasien',
      icon: 'error'
    })
  } finally {
    $q.loading.hide()
  }
}

const cariPasienKeBackend = async (noRm, callback) => {
  try {
    const response = await api.get(`/patients/${noRm}`)
    callback(response.data.data || response.data)
  } catch {
    $q.notify({
      color: 'negative',
      position: 'top',
      message: 'Pasien tidak ditemukan',
      icon: 'error'
    })
  }
}

const simpanKunjunganKeBackend = async (dataKunjungan) => {
  $q.loading.show({ message: 'Membuat kunjungan...' })

  try {
    await api.post('/visits', dataKunjungan)

    $q.notify({
      color: 'positive',
      position: 'top',
      message: 'Kunjungan berhasil dibuat',
      icon: 'done'
    })

    fetchPasienData()
  } catch {
    $q.notify({
      color: 'negative',
      position: 'top',
      message: 'Gagal membuat kunjungan',
      icon: 'error'
    })
  } finally {
    $q.loading.hide()
  }
}

onMounted(() => {
  fetchPasienData()
})
</script>

<style scoped>
.page-bg {
  min-height: 100vh;
  background: #1565c0;
}

.main-card {
  width: 900px;
  max-width: 92vw;
  min-height: 820px;
  background: #f3f3f3;
  border-radius: 34px;
  padding-top: 24px;
}

.logo-wrapper {
  margin-top: 10px;
  margin-bottom: 40px;
}

.logo {
  width: 260px;
}

.button-wrapper {
  display: flex;
  gap: 12px;
  padding-left: 18px;
  margin-bottom: 22px;
}

.action-btn {
  min-width: 200px;
  height: 42px;
  border-radius: 14px;
  font-weight: 700;
  font-size: 14px;
}

.visit-btn {
  min-width: 200px;
  height: 42px;
  border-radius: 14px;
  font-weight: 700;
  font-size: 14px;
  background: #4ad314 !important;
  color: white;
}

.table-wrapper {
  padding-left: 18px;
  padding-right: 18px;
}

.logout-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 24px;
  margin-bottom: 30px;
}

.logout-btn {
  min-width: 180px;
  border-radius: 14px;
  font-weight: 700;
}

:deep(.q-table thead tr) {
  background: #d9d9d9;
}

:deep(.q-table th),
:deep(.q-table td) {
  text-align: center;
  border: 2px solid #9b9b9b;
  font-size: 13px;
}

:deep(.q-table tbody tr) {
  background: white;
}

:deep(.q-table__bottom) {
  display: none;
}
</style>