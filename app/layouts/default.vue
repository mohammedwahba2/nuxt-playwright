<template>
    <div>
      <header data-testid="header">
        <nav>
          <NuxtLink to="/">Home</NuxtLink>
          <NuxtLink to="/about">About</NuxtLink>
        </nav>
      </header>
      <main>
        <slot />
      </main>
      <footer data-testid="footer">
        <p>Nuxt 4 + Playwright Starter</p>
      </footer>
    </div>
  </template>