import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', () => {
  const mobileMenuOpen = ref(false)
  const activeSection = ref('home')

  function toggleMobileMenu(): void {
    mobileMenuOpen.value = !mobileMenuOpen.value
  }

  function closeMobileMenu(): void {
    mobileMenuOpen.value = false
  }

  function setActiveSection(section: string): void {
    activeSection.value = section
  }

  return {
    mobileMenuOpen,
    activeSection,
    toggleMobileMenu,
    closeMobileMenu,
    setActiveSection,
  }
})
