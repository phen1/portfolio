import { describe, expect, it } from 'vitest'
import { sanitizeRichHtml } from '~/utils/sanitize'
import { validateContactForm } from '~/composables/useContact'

describe('sanitizeRichHtml', () => {
  it('preserves safe editorial markup while stripping XSS vectors', () => {
    const input = '<p>Hello <strong>Laravel</strong><script>alert(1)</script><a href="javascript:evil()" onclick="steal()">link</a></p>'
    const clean = sanitizeRichHtml(input)

    expect(clean).toContain('<p>Hello <strong>Laravel</strong>')
    expect(clean).not.toContain('<script>')
    expect(clean).not.toContain('alert(1)')
    expect(clean).not.toContain('onclick')
    expect(clean).not.toContain('javascript:')
  })

  it('handles null and empty values gracefully', () => {
    expect(sanitizeRichHtml(null)).toBe('')
    expect(sanitizeRichHtml(undefined)).toBe('')
  })
})

describe('validateContactForm', () => {
  it('returns field errors for invalid contact input', () => {
    const errors = validateContactForm({
      name: 'A',
      email: 'invalid-email',
      subject: 'Hi',
      message: 'short',
    })

    expect(errors.name).toBeDefined()
    expect(errors.email).toBeDefined()
    expect(errors.subject).toBeDefined()
    expect(errors.message).toBeDefined()
  })

  it('passes validation for complete valid inquiry data', () => {
    const errors = validateContactForm({
      name: 'Sarah Engineering Lead',
      email: 'sarah@example.com',
      subject: 'Laravel Backend Architecture Inquiry',
      message: 'We are looking for a senior PHP/Laravel backend developer to help optimize our API layer.',
    })

    expect(Object.keys(errors)).toHaveLength(0)
  })
})
