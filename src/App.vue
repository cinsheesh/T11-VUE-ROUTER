
<template>
  <div class="app">
    <header class="menu">
      <h2>Hug in a Mug</h2>

      <nav>
        <RouterLink to="/">Beranda</RouterLink>
        <RouterLink to="/menu">Daftar Menu</RouterLink>
        <RouterLink to="/tentang">Tentang</RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>

    <footer>
      <p>Hug in a Mug © 2026</p>
    </footer>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f8f5f0;
  color: #333;
}

.app {
  max-width: 1000px;
  margin: auto;
  padding: 0 20px;
}

.menu {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 18px 0;
  border-bottom: 1px solid #ddd;
}

.menu h2 {
  margin: 0;
  color: #765337;
}

nav {
  display: flex;
  gap: 16px;
}

nav a {
  color: #555;
  text-decoration: none;
}

nav a.router-link-exact-active {
  color: #765337;
  font-weight: bold;
}

main {
  min-height: 75vh;
  padding: 24px 0;
}

footer {
  text-align: center;
  border-top: 1px solid #ddd;
  padding: 12px;
  color: #777;
}

@media (max-width: 600px) {
  .menu {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
