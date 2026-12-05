/**
 * What a click on a file does, as the person chose it. Every DoCoNEXT list of
 * files offers the same choices, under the same words and with the same
 * defaults, so a name that opens a document in one app does not merely select
 * it in the next. Each app stores the person's choice itself: an app must run
 * without the others installed.
 *
 * Two gestures are a choice: a click on a file's name and a double-click on
 * its row. Two are not: a click elsewhere in the row selects it and shows its
 * details, and a folder's name opens the folder. Were those a choice too,
 * somebody could leave themselves no way to reach a file's details.
 *
 * The package knows the actions that mean the same everywhere (Files, by the
 * file's internal link). What "here" means and how a file reaches the
 * person's own machine are the app's, and come in as handlers.
 */
import { generateUrl } from '@nextcloud/router'
import { translate } from './config'

export type FileOpenAction =
  | 'here'
  | 'files-new-tab'
  | 'files-this-tab'
  | 'local'
  | 'folder'
  | 'details'
  | 'nothing'

/** The two gestures a person chooses an action for. */
export type FileOpenGesture = 'name' | 'doubleClick'

/** The same in every app, on purpose: a person who moves between them is not surprised. */
export const FILE_OPEN_DEFAULTS: Readonly<Record<FileOpenGesture, FileOpenAction>> = {
  name: 'here',
  doubleClick: 'here',
}

/** How an app does the actions that are its own. */
export interface FileOpenHandlers {
  /** In the app itself: its editor when the person may change the file, else a preview. */
  here: () => void
  /** Select the file and show what is known about it. */
  details: () => void
  /** On the person's own machine. Nothing reports whether that worked. */
  local: () => void | Promise<void>
  /** Its folder. An app without one (a record's own folder view) leaves it out, and is not offered it. */
  folder?: () => void
}

/** In the order a person reads them in the select. */
const ORDER: FileOpenAction[] = ['here', 'files-new-tab', 'files-this-tab', 'local', 'folder', 'details', 'nothing']

/**
 * The actions a gesture may be given in this app.
 * @param gesture which one is being chosen for
 * @param options what the app offers
 * @param options.folder whether the app can open a file's folder
 */
export function fileOpenActions(gesture: FileOpenGesture, options: { folder: boolean }): FileOpenAction[] {
  return ORDER.filter((action) => {
    if (action === 'folder') {
      return options.folder
    }
    // A click on a name that did nothing would read as broken.
    if (action === 'nothing') {
      return gesture === 'doubleClick'
    }
    return true
  })
}

/**
 * An action in the person's language. The keys go in the app's catalogue.
 * @param action the action
 */
export function fileOpenActionLabel(action: FileOpenAction): string {
  switch (action) {
    case 'here': return translate('Open it here')
    case 'files-new-tab': return translate('Open it in Files, in a new tab')
    case 'files-this-tab': return translate('Open it in Files, in this tab')
    case 'local': return translate('Open it in the app on your computer')
    case 'folder': return translate('Open its folder')
    case 'details': return translate('Show its details')
    case 'nothing': return translate('Do nothing')
  }
}

/**
 * A stored choice read back: a value from an older release, from another app
 * or tampered with falls back to the default rather than to no action.
 * @param stored what the app kept
 * @param gesture which gesture it was for
 * @param options what the app offers
 * @param options.folder whether the app can open a file's folder
 */
export function readFileOpenAction(stored: unknown, gesture: FileOpenGesture, options: { folder: boolean }): FileOpenAction {
  const allowed = fileOpenActions(gesture, options)
  return allowed.includes(stored as FileOpenAction) ? stored as FileOpenAction : FILE_OPEN_DEFAULTS[gesture]
}

/**
 * The file in Files, opened: `/f/{id}` sends it on with `openfile=true`, into
 * Viewer or its editor, as a click on its name in Files does.
 * @param fileId the file
 */
export function filesUrl(fileId: number): string {
  return generateUrl('/f/{id}', { id: fileId })
}

/**
 * A device with no mouse or trackpad at all. A protocol handler such as the
 * desktop client's has nothing to answer it there, so "on your computer"
 * opens the file in Files instead. A laptop with a touch screen has a fine
 * pointer too and keeps the person's choice.
 */
function touchOnly(): boolean {
  return typeof window.matchMedia === 'function' && !window.matchMedia('(any-pointer: fine)').matches
}

/**
 * Does what the person chose.
 * @param action the stored choice, read with readFileOpenAction
 * @param fileId the file
 * @param handlers the app's own actions
 */
export async function openFile(action: FileOpenAction, fileId: number, handlers: FileOpenHandlers): Promise<void> {
  switch (action) {
    case 'here':
      handlers.here()
      return
    case 'details':
      handlers.details()
      return
    case 'files-new-tab':
      window.open(filesUrl(fileId), '_blank', 'noopener,noreferrer')
      return
    case 'files-this-tab':
      window.location.assign(filesUrl(fileId))
      return
    case 'local':
      if (touchOnly()) {
        window.location.assign(filesUrl(fileId))
        return
      }
      await handlers.local()
      return
    case 'folder':
      // An app without a folder action is never offered it; a stored one it
      // cannot do still does something visible.
      if (handlers.folder) {
        handlers.folder()
      } else {
        handlers.details()
      }
      return
    case 'nothing':
      return
  }
}
