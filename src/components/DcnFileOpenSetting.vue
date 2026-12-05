<template>
  <div class="dcn-file-open-setting">
    <NcSelect
      class="dcn-file-open-setting__select"
      :model-value="selected"
      :options="options"
      label="label"
      :input-label="gestureLabel"
      :clearable="false"
      :searchable="false"
      :disabled="disabled"
      @update:model-value="onChange" />
    <p v-if="modelValue === 'local'" class="dcn-file-open-setting__hint">
      {{ localHint }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { NcSelect } from '@nextcloud/vue'
import { translate } from '../config'
import { fileOpenActionLabel, fileOpenActions } from '../fileOpen'
import type { FileOpenAction, FileOpenGesture } from '../fileOpen'

/**
 * The person's choice for one gesture, on an app's personal settings page:
 * one for a click on a file's name, one for a double-click on its row. The
 * app stores the value; the words and the choices are the package's, so they
 * read the same in every app.
 */
const props = defineProps<{
  modelValue: FileOpenAction
  gesture: FileOpenGesture
  /** Whether the app can open a file's folder. */
  folder?: boolean
  disabled?: boolean
}>()
const emit = defineEmits<{ 'update:modelValue': [value: FileOpenAction] }>()

interface Option { id: FileOpenAction, label: string }

const options = computed<Option[]>(() => fileOpenActions(props.gesture, { folder: props.folder === true })
  .map((id) => ({ id, label: fileOpenActionLabel(id) })))

const selected = computed(() => options.value.find((option) => option.id === props.modelValue) ?? null)

const gestureLabel = computed(() => props.gesture === 'name'
  ? translate('Clicking the name of a file')
  : translate('Double-clicking a file'))

const localHint = computed(() => translate('This needs the Nextcloud desktop app on your computer, and DoCoNEXT Bridge for e-mail. Without them nothing happens, and the browser cannot tell. On a phone or tablet the file opens in Files.'))

function onChange(option: Option | null): void {
  if (option && option.id !== props.modelValue) {
    emit('update:modelValue', option.id)
  }
}
</script>

<style scoped>
/* As wide as the app's column: NcSelect's own min-width of 260px cuts off
   the longer labels ("Clicking the name of a file"). One class more than
   NcSelect's rule, as DcnPrincipalPicker does, rather than !important. */
.dcn-file-open-setting__select.nc-select.v-select.select {
  width: 100%;
  min-width: 0;
}

.dcn-file-open-setting__hint {
  margin-top: 4px;
  color: var(--color-text-maxcontrast);
}
</style>
