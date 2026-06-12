Ini kode penuh yang sudah diperbaiki dan bebas dari *typo* tag penutup tadi. Kamu bisa langsung salin seluruh kodenya untuk menggantikan isi file kamu.

### `src/components/ModalBuatKunjungan.vue`

```vue
<template>
  <q-dialog v-model="isOpen" persistent>
    <q-card style="width: 450px; max-width: 80vw; border-radius: 12px;">
      <q-card-section class="row items-center q-pb-none">
        <div class="text-subtitle1 text-weight-bold text-center full-width text-uppercase text-grey-9">
          Buat Kunjungan
        </div>
        <q-btn icon="close" flat round dense v-close-popup class="absolute-right q-mr-sm" />
      </q-card-section>

      <q-card-section class="q-pt-md q-px-lg">
        <div class="text-caption text-weight-bold text-grey-9 q-mb-xs">Cari Pasien</div>
        <q-input 
          v-model="searchRm" 
          dense 
          outlined 
          placeholder="No. Rekam Medik"
          class="q-mb-md"
          @keyup.enter="handleCariPasien"
        >
          <template v-slot:append>
            <q-icon name="search" class="cursor-pointer" @click="handleCariPasien" />
          </template>
        </q-input>

        <q-separator class="q-my-md" />

        <div class="text-caption text-weight-bold text-grey-9 q-mb-sm">Data Pasien</div>
        
        <div class="row q-col-gutter-md q-mb-md">
          <div class="col-6">
            <div class="text-caption text-grey-7 q-mb-xs">Nama Pasien</div>
            <q-input v-model="form.nama" dense outlined bg-color="grey-3" readonly placeholder="Nama Pasien" />
          </div>
          <div class="col-6">
            <div class="text-caption text-grey-7 q-mb-xs">NIK</div>
            <q-input v-model="form.nik" dense outlined bg-color="grey-3" readonly placeholder="NIK" />
          </div>
        </div>

        <div class="text-caption text-grey-7 q-mb-xs">Alamat</div>
        <q-input 
          v-model="form.alamat" 
          type="textarea" 
          dense 
          outlined 
          bg-color="grey-3"
          readonly
          placeholder="Alamat"
          rows="3"
        />
      </q-card-section>

      <q-card-actions align="center" class="q-pb-lg q-px-lg">
        <q-btn 
          label="BUAT KUNJUNGAN" 
          color="primary" 
          class="full-width text-weight-bold" 
          style="background-color: #2F69CD !important; border-radius: 8px;"
          :disable="!form.nama"
          @click="handleKunjungan"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: Boolean
})

const emit = defineEmits(['update:modelValue', 'buat-kunjungan', 'cari-pasien'])

const isOpen = ref(props.modelValue)
const searchRm = ref('')
const form = ref({
  no_rm: '',
  nama: '',
  nik: '',
  alamat: ''
})

watch(() => props.modelValue, (val) => {
  isOpen.value = val
  if (!val) {
    searchRm.value = ''
    form.value = { no_rm: '', nama: '', nik: '', alamat: '' }
  }
})

watch(isOpen, (val) => {
  emit('update:modelValue', val)
})

const handleCariPasien = () => {
  emit('cari-pasien', searchRm.value, (dataPasien) => {
    if (dataPasien) {
      form.value = {
        medical_record_number: dataPasien.medical_record_number,
        nama: dataPasien.name || dataPasien.nama || '',
        nik: dataPasien.nik || '',
        alamat: dataPasien.address || dataPasien.alamat || ''
      }
    }
  })
}

const handleKunjungan = () => {
  emit('buat-kunjungan', {
    medical_record_number: searchRm.value
  })

  isOpen.value = false
}
</script>

```