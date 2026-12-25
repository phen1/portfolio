import type { ContactSubmissionPayload, ContactSubmissionResponse } from '~/types/portfolio'

export interface ContactFieldErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export function validateContactForm(payload: ContactSubmissionPayload): ContactFieldErrors {
  const errors: ContactFieldErrors = {}

  if (!payload.name || payload.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!payload.email || !emailRegex.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!payload.subject || payload.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).'
  }

  if (!payload.message || payload.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters so I can respond meaningfully.'
  }

  return errors
}

export function useContact() {
  const baseURL = useApiBase()
  const isSubmitting = ref(false)
  const successMessage = ref<string | null>(null)
  const generalError = ref<string | null>(null)
  const fieldErrors = ref<ContactFieldErrors>({})

  async function submitContact(payload: ContactSubmissionPayload): Promise<boolean> {
    successMessage.value = null
    generalError.value = null
    fieldErrors.value = {}

    const clientErrors = validateContactForm(payload)
    if (Object.keys(clientErrors).length > 0) {
      fieldErrors.value = clientErrors
      return false
    }

    isSubmitting.value = true

    try {
      const response = await $fetch<ContactSubmissionResponse>('/contact', {
        baseURL,
        method: 'POST',
        body: payload,
      })

      successMessage.value = response.message || 'Your message has been sent successfully.'
      return true
    } catch (error: unknown) {
      const err = error as {
        statusCode?: number
        data?: {
          message?: string
          errors?: Record<string, string[]>
        }
      }

      if (err?.statusCode === 422 && err.data?.errors) {
        const mapped: ContactFieldErrors = {}
        for (const [key, messages] of Object.entries(err.data.errors)) {
          if (key === 'name' || key === 'email' || key === 'subject' || key === 'message') {
            mapped[key] = messages[0]
          }
        }
        fieldErrors.value = mapped
        generalError.value = err.data.message || 'Please review the highlighted fields.'
      } else if (err?.statusCode === 429) {
        generalError.value = 'Too many messages sent in a short window. Please wait a minute and try again.'
      } else {
        generalError.value = err?.data?.message || 'Unable to send your message right now. Please try again shortly.'
      }

      return false
    } finally {
      isSubmitting.value = false
    }
  }

  function resetFeedback(): void {
    successMessage.value = null
    generalError.value = null
    fieldErrors.value = {}
  }

  return {
    isSubmitting,
    successMessage,
    generalError,
    fieldErrors,
    submitContact,
    resetFeedback,
  }
}
