// @vitest-environment jsdom
/**
 * What a click on a file does: the choices each gesture offers, a stored
 * choice read back, and each action carried out.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import {
  FILE_OPEN_DEFAULTS,
  fileOpenActions,
  openFile,
  readFileOpenAction,
} from '../src/fileOpen'
import type { FileOpenHandlers } from '../src/fileOpen'
import DcnFileOpenSetting from '../src/components/DcnFileOpenSetting.vue'

vi.mock(import('@nextcloud/router'), async (importOriginal) => ({
  ...await importOriginal(),
  generateUrl: (path: string, params?: object) => `/index.php${path.replace('{id}', String((params as { id: number }).id))}`,
}))

/**
 * @param fine whether the device has a mouse or trackpad
 */
function pointer(fine: boolean): void {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: query === '(any-pointer: fine)' ? fine : false }))
}

function handlers(withFolder = true): FileOpenHandlers & Record<string, ReturnType<typeof vi.fn>> {
  return {
    here: vi.fn(),
    details: vi.fn(),
    local: vi.fn(),
    ...(withFolder ? { folder: vi.fn() } : {}),
  } as FileOpenHandlers & Record<string, ReturnType<typeof vi.fn>>
}

describe('the choices', () => {
  it('are the same defaults for both gestures', () => {
    expect(FILE_OPEN_DEFAULTS).toEqual({ name: 'here', doubleClick: 'here' })
  })

  it('offer no "do nothing" for a click on a name, which would read as broken', () => {
    expect(fileOpenActions('name', { folder: true })).not.toContain('nothing')
    expect(fileOpenActions('doubleClick', { folder: true })).toContain('nothing')
  })

  it('offer the folder only to an app that has one', () => {
    expect(fileOpenActions('name', { folder: false })).not.toContain('folder')
    expect(fileOpenActions('name', { folder: true })).toContain('folder')
  })

  it('offer no download', () => {
    expect(fileOpenActions('doubleClick', { folder: true })).not.toContain('download')
  })
})

describe('a stored choice read back', () => {
  it('keeps one the app offers', () => {
    expect(readFileOpenAction('local', 'name', { folder: false })).toBe('local')
  })

  it('falls back to the default for one it does not', () => {
    expect(readFileOpenAction('nothing', 'name', { folder: true })).toBe('here')
    expect(readFileOpenAction('folder', 'doubleClick', { folder: false })).toBe('here')
    expect(readFileOpenAction(undefined, 'doubleClick', { folder: true })).toBe('here')
    expect(readFileOpenAction('download', 'name', { folder: true })).toBe('here')
  })
})

describe('openFile', () => {
  let open: ReturnType<typeof vi.fn>
  let assign: ReturnType<typeof vi.fn>

  beforeEach(() => {
    open = vi.fn()
    assign = vi.fn()
    vi.stubGlobal('open', open)
    vi.spyOn(window, 'location', 'get').mockReturnValue({ ...window.location, assign } as Location)
    pointer(true)
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('opens in Files in a new tab by the internal link', async () => {
    await openFile('files-new-tab', 42, handlers())
    expect(open).toHaveBeenCalledWith('/index.php/f/42', '_blank', 'noopener,noreferrer')
  })

  it('opens in Files in this tab', async () => {
    await openFile('files-this-tab', 42, handlers())
    expect(assign).toHaveBeenCalledWith('/index.php/f/42')
  })

  it('hands "here", "details", "folder" and "local" to the app', async () => {
    for (const action of ['here', 'details', 'folder', 'local'] as const) {
      const h = handlers()
      await openFile(action, 42, h)
      expect(h[action]).toHaveBeenCalledOnce()
    }
  })

  it('shows the details for a stored folder choice in an app without one', async () => {
    const h = handlers(false)
    await openFile('folder', 42, h)
    expect(h.details).toHaveBeenCalledOnce()
  })

  it('opens in Files instead of the computer\'s app on a touch-only device', async () => {
    pointer(false)
    const h = handlers()
    await openFile('local', 42, h)
    expect(h.local).not.toHaveBeenCalled()
    expect(assign).toHaveBeenCalledWith('/index.php/f/42')
  })

  it('does nothing when asked to', async () => {
    const h = handlers()
    await openFile('nothing', 42, h)
    expect(open).not.toHaveBeenCalled()
    expect(assign).not.toHaveBeenCalled()
    for (const fn of Object.values(h)) {
      expect(fn).not.toHaveBeenCalled()
    }
  })
})

describe('DcnFileOpenSetting', () => {
  it('explains the computer\'s app only when it is chosen', () => {
    const local = mount(DcnFileOpenSetting, { props: { modelValue: 'local', gesture: 'name' } })
    expect(local.find('.dcn-file-open-setting__hint').exists()).toBe(true)
    local.unmount()

    const here = mount(DcnFileOpenSetting, { props: { modelValue: 'here', gesture: 'name' } })
    expect(here.find('.dcn-file-open-setting__hint').exists()).toBe(false)
    here.unmount()
  })
})
