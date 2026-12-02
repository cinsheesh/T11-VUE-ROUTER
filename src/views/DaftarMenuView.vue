<script setup>
import { menuAwal } from '../data/menu.js'
</script>

<template>
  <div>
    <h1>Daftar Menu</h1>
    <p>Berikut adalah menu yang tersedia di Hug in a Mug.</p>

    <div class="daftar-menu">
      <div
        v-for="menu in menuAwal"
        :key="menu.id"
        class="kartu-menu"
      >
        <h3>{{ menu.nama }}</h3>

        <p>Kategori: {{ menu.kategori }}</p>
        <p>{{ menu.deskripsi }}</p>

        <p>Harga: Rp{{ menu.harga.toLocaleString('id-ID') }}</p>

        <p>
          Status:
          {{ menu.tersedia ? 'Tersedia' : 'Habis' }}
        </p>

        <RouterLink :to="`/menu/${menu.id}`">
          Lihat Detail
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
h1 {
  color: #765337;
}

.daftar-menu {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
  margin-top: 20px;
}

.kartu-menu {
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 18px;
}

.kartu-menu h3 {
  color: #765337;
}

.kartu-menu p {
  color: #555;
  line-height: 1.5;
}

.kartu-menu a {
  color: #765337;
  font-weight: bold;
}
</style>