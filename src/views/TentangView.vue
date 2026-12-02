
<script setup>
import { menuAwal } from '../data/menu.js'

const jumlahMenu = menuAwal.length
</script>

<template>
  <div class="tentang">
    <h1>Tentang</h1>
    <p class="deskripsi">Informasi aplikasi dan identitas pembuat.</p>

    <div class="jumlah-menu">
      <p>Jumlah Menu</p>
      <h2>{{ jumlahMenu }}</h2>
    </div>

    <div class="data-diri">
      <h2>Data Diri</h2>

      <div class="isi-data">
        <div class="foto-profil">C</div>

        <div class="detail">
          <p><span>Nama</span><strong>Cindy Natasya Aulia Putri</strong></p>
          <p><span>NIM</span><strong>F1D202310109</strong></p>
          <p><span>Aplikasi</span><strong>Hug in a Mug</strong></p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tentang {
  padding: 15px 0;
}

h1 {
  color: #765337;
  margin-bottom: 5px;
}

.deskripsi {
  color: #777;
  margin-top: 0;
  margin-bottom: 25px;
}

.jumlah-menu {
  background: #eee5dc;
  padding: 18px 22px;
  border-radius: 6px;
  margin-bottom: 25px;
  border-left: 4px solid #765337;
}

.jumlah-menu p {
  color: #765337;
  margin: 0 0 5px;
}

.jumlah-menu h2 {
  color: #65452f;
  font-size: 30px;
  margin: 0;
}

.data-diri {
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 20px;
}

.data-diri h2 {
  color: #765337;
  font-size: 20px;
  margin-top: 0;
  margin-bottom: 20px;
}

.isi-data {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.foto-profil {
  width: 65px;
  height: 65px;
  border-radius: 50%;
  background: #eee5dc;
  color: #765337;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 27px;
  font-weight: bold;
}

.detail {
  flex: 1;
}

.detail p {
  display: flex;
  flex-direction: column;
  gap: 5px;
  border-bottom: 1px solid #eee;
  padding-bottom: 12px;
  margin: 0 0 12px;
}

.detail span {
  color: #888;
  font-size: 13px;
}

.detail strong {
  color: #444;
  font-size: 14px;
  font-weight: normal;
}

@media (max-width: 500px) {
  .isi-data {
    flex-direction: column;
  }
}
</style>
