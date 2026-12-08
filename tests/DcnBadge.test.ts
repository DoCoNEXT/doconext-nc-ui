// @vitest-environment jsdom
/**
 * DcnBadge: a tone, or an app's own colour in its place.
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import DcnBadge from '../src/components/DcnBadge.vue'

describe('DcnBadge', () => {
  it('draws a tone', () => {
    const w = mount(DcnBadge, { props: { tone: 'success', dot: 'filled' }, slots: { default: 'Paid' } })
    expect(w.classes()).toEqual(expect.arrayContaining(['dcn-badge', 'dcn-badge--success', 'dcn-badge--dot-filled']))
    expect(w.text()).toBe('Paid')
  })

  /*
   * Do:     give a colour beside a tone.
   * Expect: the colour, as the custom property the stylesheet tints from; no tone class.
   * Why:    a tone's background would cover the colour's tint.
   */
  it('lets a colour replace the tone', () => {
    const w = mount(DcnBadge, { props: { tone: 'success', color: 'var(--app-blue)' } })
    expect(w.classes()).toContain('dcn-badge--color')
    expect(w.classes()).not.toContain('dcn-badge--success')
    expect((w.element as HTMLElement).style.getPropertyValue('--dcn-badge-color')).toBe('var(--app-blue)')
  })

  /*
   * Do:     ask for the small size.
   * Expect: the small class beside the tone.
   * Why:    a tag beside a name is drawn smaller than a status; the tone
   *         still picks its colours.
   */
  it('draws a small tag', () => {
    const w = mount(DcnBadge, { props: { tone: 'muted', size: 'small' }, slots: { default: 'Group' } })
    expect(w.classes()).toEqual(expect.arrayContaining(['dcn-badge--muted', 'dcn-badge--small']))
  })
})
