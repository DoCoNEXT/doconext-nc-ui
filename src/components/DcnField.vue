<template>
  <div class="dcn-field">
    <div class="dcn-field__label-row">
      <label :for="fieldId" class="dcn-field__label">
        {{ label }}
        <span v-if="required" class="dcn-field__required" aria-hidden="true">*</span>
        <DcnBadge v-if="readonly" tone="muted" size="small" class="dcn-field__readonly">{{ translate('Read-only') }}</DcnBadge>
      </label>
      <slot name="labelActions" />
    </div>
    <p v-if="hint" :id="hintId" class="dcn-field__hint">{{ hint }}</p>
    <slot :id="fieldId"
          :describedby="describedby"
          :required="required"
          :invalid="Boolean(error)" />
    <p v-if="error" :id="errorId" class="dcn-field__error">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import DcnBadge from './DcnBadge.vue'
import { translate } from '../config'

/**
 * A form field with its label above it: the label, a star when it is
 * required, a "Read-only" badge, a hint between label and field, and
 * an error under it. The field itself is Nextcloud's, in the default slot,
 * which hands it what it needs to belong to the label:
 *
 *   <DcnField :label="t('Name')" required v-slot="{ id, describedby }">
 *     <NcTextField :id="id" :aria-describedby="describedby" v-model="name" label-outside />
 *   </DcnField>
 *
 * `id` goes on the control (an NcSelect takes it as `input-id`), `describedby`
 * on its `aria-describedby`, so the hint and the error are read out with it.
 * `required` and `invalid` are there for a control that should carry them
 * itself. One control per field: a group of radios is a fieldset with a
 * legend, not this.
 *
 * `#labelActions` puts something beside the label, outside it: a button that
 * explains the field ("Show available placeholders"). Not in the label: a
 * button inside a <label> is invalid HTML and clicking it would also focus the
 * control.
 */
const props = defineProps<{
  label: string
  required?: boolean
  readonly?: boolean
  /**
   * Said between the label and the field: what to fill in, or where it comes
   * from. Not `help`: that name is a screen's help topic in this package.
   */
  hint?: string
  /** Said under the field while the value is not acceptable. */
  error?: string | null
  /** The control's id, when the caller already has one; otherwise one is made. */
  id?: string
}>()

const madeId = useId()
const fieldId = computed(() => props.id ?? `dcn-field-${madeId}`)
const hintId = computed(() => `${fieldId.value}-hint`)
const errorId = computed(() => `${fieldId.value}-error`)

const describedby = computed(() => {
  const ids = [props.hint ? hintId.value : null, props.error ? errorId.value : null].filter(Boolean)
  return ids.length > 0 ? ids.join(' ') : undefined
})
</script>
