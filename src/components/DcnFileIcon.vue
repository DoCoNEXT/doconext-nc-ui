<template>
  <Folder
    v-if="folder"
    class="dcn-file-icon dcn-file-icon--folder"
    :size="size"
    :fill="empty ? 'none' : 'currentColor'"
    aria-hidden="true" />
  <Mail
    v-else-if="mail"
    class="dcn-file-icon dcn-file-icon--mail"
    :size="size"
    aria-hidden="true" />
  <File
    v-else-if="failed"
    class="dcn-file-icon dcn-file-icon--unknown"
    :size="size"
    aria-hidden="true" />
  <img
    v-else
    class="dcn-file-icon"
    :src="url"
    :width="size"
    :height="size"
    alt=""
    draggable="false"
    @error="failed = true">
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { File, Folder, Mail } from '@lucide/vue'
import { generateUrl } from '@nextcloud/router'

/**
 * What kind of file a row is, drawn as Nextcloud's Files app draws it: the
 * server's own icon for the mime type, so a PDF, a document or a spreadsheet
 * looks here as it looks there, in every DoCoNEXT app.
 *
 * The icon comes from `/core/mimeicon`, the address Files itself falls back
 * on for a file without a thumbnail. The server resolves the type there, so
 * its aliases (every Word and OpenDocument text type is one "document") and
 * an instance's own theme apply without the app knowing either. A type the
 * server has no icon for gets its generic file.
 *
 * Never a thumbnail of the file's contents: at the size of a row that says
 * less about what the file is than its type does.
 *
 * A mail (.eml, .msg) is the one type drawn here instead: the server has no
 * icon for it and answers with its generic file, and a filed mail is too
 * common in these apps to be that. It is told by its mime type, or by `name`
 * where the mime says little: a .msg is often stored as a plain binary.
 *
 * A folder is not asked for: it is drawn here, filled and in the accent
 * colour as Files draws one. `empty` draws its outline only, for an app that
 * knows a folder holds nothing.
 *
 * Decorative: the name beside it says what the row is, so it carries no text
 * of its own.
 */
const props = withDefaults(defineProps<{
  /** The file's mime type; without one, the generic file. */
  mime?: string
  /** The file's name: its extension tells a mail the mime type does not. */
  name?: string
  /** A folder, whatever `mime` says. */
  folder?: boolean
  /** A folder with nothing in it: an outline. */
  empty?: boolean
  /** Width and height in pixels. */
  size?: number
}>(), { mime: undefined, name: undefined, folder: false, empty: false, size: 20 })

const MAIL_MIMES = ['message/rfc822', 'application/vnd.ms-outlook']

const mail = computed(() => MAIL_MIMES.includes(props.mime ?? '') || /\.(eml|msg)$/i.test(props.name ?? ''))

const url = computed(() => generateUrl('/core/mimeicon?mime={mime}', {
  mime: props.mime || 'application/octet-stream',
}))

/* A broken image would draw the browser's own placeholder; a plain file says
   as much as there is to say then. */
const failed = ref(false)
watch(url, () => {
  failed.value = false
})
</script>

<style scoped>
.dcn-file-icon {
  display: block;
  flex: 0 0 auto;
}

.dcn-file-icon--folder {
  color: var(--color-primary-element);
}

.dcn-file-icon--mail,
.dcn-file-icon--unknown {
  color: var(--color-text-maxcontrast);
}
</style>
