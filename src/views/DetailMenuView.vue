<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { menuAwal } from '../data/menu.js'

const route = useRoute()

const menu = computed(() => {
  return menuAwal.find(item => item.id === Number(route.params.id))
})
</script>

<template>
  <div>
    <div v-if="menu" class="detail-menu">
      <h1>{{ menu.nama }}</h1>

      <p><strong>ID Menu:</strong> {{ menu.id }}</p>
      <p><strong>Kategori:</strong> {{ menu.kategori }}</p>
      <p><strong>Harga:</strong> Rp{{ menu.harga.toLocaleString('id-ID') }}</p>
      <p><strong>Ukuran:</strong> {{ menu.ukuran }}</p>
      <p><strong>Deskripsi:</strong> {{ menu.deskripsi }}</p>
      <p>
        <strong>Status:</strong>
        {{ menu.tersedia ? 'Tersedia' : 'Habis' }}
      </p>
    </div>

    <div v-else>
      <h2>Menu tidak ditemukan</h2>
      <p>Maaf, menu yang kamu cari tidak tersedia.</p>
    </div>

    <RouterLink to="/menu">Kembali ke Daftar Menu</RouterLink>
  </div>
</template>

<style scoped>
.detail-menu {
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 22px;
  margin-bottom: 20px;
}

h1 {
  color: #765337;
}

p {
  line-height: 1.6;
}

a {
  color: #765337;
}
</style>