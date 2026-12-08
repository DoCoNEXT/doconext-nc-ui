// @vitest-environment jsdom
/**
 * DcnField: the label belongs to the control in the slot, and the hint and the
 * error are read out with it.
 */
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { h } from 'vue'
import DcnField from '../src/components/DcnField.vue'

type SlotProps = { id: string, describedby?: string, required?: boolean, invalid: boolean }

/**
 * @param props what DcnField gets
 */
function render(props: Record<string, unknown>) {
  return mount(DcnField, {
    props: { label: 'Name', ...props },
    slots: {
      default: (slot: SlotProps) => h('input', {
        id: slot.id,
        'aria-describedby': slot.describedby,
        required: slot.required,
        'aria-invalid': slot.invalid ? 'true' : undefined,
      }),
    },
  })
}

describe('DcnField', () => {
  it('ties its label to the control it holds', () => {
    const w = render({})
    const input = w.get('input')
    expect(input.attributes('id')).toBeTruthy()
    expect(w.get('label').attributes('for')).toBe(input.attributes('id'))
    expect(input.attributes('aria-describedby')).toBeUndefined()
  })

  it('keeps an id the caller gives', () => {
    const w = render({ id: 'mfe-5' })
    expect(w.get('input').attributes('id')).toBe('mfe-5')
    expect(w.get('label').attributes('for')).toBe('mfe-5')
  })

  /*
   * Do:     give a hint and an error.
   * Expect: the control is described by both, the hint first, and marked invalid.
   * Why:    a screen reader reads neither line otherwise; they sit outside the label.
   */
  it('has the control described by its hint and its error', () => {
    const w = render({ id: 'f', hint: 'As on the contract', error: 'Too long' })
    expect(w.get('input').attributes('aria-describedby')).toBe('f-hint f-error')
    expect(w.get('#f-hint').text()).toBe('As on the contract')
    expect(w.get('#f-error').text()).toBe('Too long')
    expect(w.get('input').attributes('aria-invalid')).toBe('true')
  })

  /*
   * Do:     put a button in #labelActions.
   * Expect: it stands beside the label, not inside it.
   * Why:    a button inside a <label> is invalid HTML, and a click on it would focus the control.
   */
  it('puts label actions beside the label, not in it', () => {
    const w = mount(DcnField, {
      props: { label: 'Base path' },
      slots: { labelActions: '<button type="button">?</button>', default: '<input>' },
    })
    expect(w.get('label').find('button').exists()).toBe(false)
    expect(w.get('.dcn-field__label-row').find('button').exists()).toBe(true)
  })

  it('shows the star and the read-only badge only when asked', () => {
    expect(render({}).find('.dcn-field__required').exists()).toBe(false)
    const w = render({ required: true, readonly: true })
    expect(w.get('.dcn-field__required').attributes('aria-hidden')).toBe('true')
    expect(w.get('input').attributes('required')).toBeDefined()
    expect(w.get('.dcn-field__readonly').text()).toBe('Read-only')
    // A tag on the label, as a principal type is, not a status of the field.
    expect(w.get('.dcn-field__readonly').classes()).toEqual(expect.arrayContaining(['dcn-badge--muted', 'dcn-badge--small']))
  })
})
