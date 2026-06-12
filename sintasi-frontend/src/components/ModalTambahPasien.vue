<template>
  <q-dialog v-model="isOpen" persistent>
    <q-card style="width: 500px; max-width: 90vw; border-radius: 12px;">
      <q-card-section class="row items-center q-pb-none">
        <div class="text-subtitle1 text-weight-bold text-center full-width text-uppercase text-grey-9">
          Tambah Pasien
        </div>

        <q-btn
          icon="close"
          flat
          round
          dense
          v-close-popup
          class="absolute-right q-mr-sm"
        />
      </q-card-section>

      <q-card-section class="q-pt-md q-px-lg">

        <div class="text-caption text-grey-7 q-mb-xs">
          Nama Pasien
        </div>
        <q-input
          v-model="form.name"
          dense
          outlined
          placeholder="Masukkan nama pasien"
          class="q-mb-md"
        />

        <div class="text-caption text-grey-7 q-mb-xs">
          NIK
        </div>
        <q-input
          v-model="form.nik"
          dense
          outlined
          maxlength="16"
          placeholder="Masukkan NIK"
          class="q-mb-md"
        />

        <div class="text-caption text-grey-7 q-mb-xs">
          Email
        </div>
        <q-input
          v-model="form.email"
          type="email"
          dense
          outlined
          placeholder="Masukkan email"
          class="q-mb-md"
        />

        <div class="text-caption text-grey-7 q-mb-xs">
          Tanggal Lahir
        </div>
        <q-input
          v-model="form.birth_date"
          type="date"
          dense
          outlined
          class="q-mb-md"
        />

        <div class="text-caption text-grey-7 q-mb-xs">
          Alamat
        </div>
        <q-input
          v-model="form.address"
          type="textarea"
          dense
          outlined
          rows="3"
          placeholder="Masukkan alamat lengkap"
        />

      </q-card-section>

      <q-card-actions align="center" class="q-pb-lg q-px-lg">
        <q-btn
          label="SIMPAN"
          color="primary"
          class="full-width text-weight-bold"
          style="background-color: #2F69CD !important; border-radius: 8px;"
          @click="handleSimpan"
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

const emit = defineEmits([
  'update:modelValue',
  'simpan'
])

const isOpen = ref(props.modelValue)

const form = ref({
  name: '',
  nik: '',
  email: '',
  address: '',
  birth_date: ''
})

watch(
  () => props.modelValue,
  (val) => {
    isOpen.value = val
  }
)

watch(isOpen, (val) => {
  emit('update:modelValue', val)
})

const resetForm = () => {
  form.value = {
    name: '',
    nik: '',
    email: '',
    address: '',
    birth_date: ''
  }
}

const handleSimpan = () => {
  emit('simpan', {
    ...form.value
  })

  isOpen.value = false
  resetForm()
}
</script>