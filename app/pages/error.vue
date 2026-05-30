<template>
    <div>
      <h1 data-testid="error-title">{{ error.statusCode }}</h1>
      <p data-testid="error-message">{{ error.statusMessage }}</p>
      <button data-testid="error-home-btn" @click="handleError">Go Home</button>
    </div>
  </template>
  
  <script setup lang="ts">
  const props = defineProps<{ error: { statusCode: number; statusMessage: string } }>()
  
  const handleError = () => clearError({ redirect: '/' })
  </script>