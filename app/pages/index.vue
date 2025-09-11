<script setup lang="ts">
import { navigateTo } from '#app'

definePageMeta({
  middleware: () => {
    return navigateTo('/dashboard')
  }
})
</script>
