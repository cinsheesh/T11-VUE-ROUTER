<template>
  <div class="not-found">
    <h1>404</h1>
    <h2>Halaman Tidak Ditemukan</h2>

    <p>Maaf, halaman yang kamu cari tidak tersedia.</p>

    <RouterLink to="/">Kembali ke Beranda</RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  text-align: center;
  padding: 60px 20px;
}

h1 {
  font-size: 50px;
  color: #765337;
}

a {
  color: #765337;
}
</style>