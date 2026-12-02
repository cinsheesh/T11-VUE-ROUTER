<script setup>
import { menuAwal } from '../data/menu.js'
</script>

<template>
  <div class="beranda">
    <h1>Selamat Datang di Hug in a Mug!</h1>

    <p>
      Tempat sederhana untuk menikmati kopi dan makanan favoritmu.
    </p>

    <p>
      Kami menyediakan {{ menuAwal.length }} pilihan menu
      yang bisa kamu nikmati.
    </p>

    <RouterLink to="/menu" class="tombol">
      Lihat Daftar Menu
    </RouterLink>
  </div>
</template>

<style scoped>
.beranda {
  text-align: center;
  padding: 70px 20px;
}

h1 {
  color: #765337;
}

p {
  color: #555;
  line-height: 1.7;
}

.tombol {
  display: inline-block;
  margin-top: 15px;
  padding: 10px 18px;
  background: #765337;
  color: white;
  text-decoration: none;
  border-radius: 5px;
}
</style>