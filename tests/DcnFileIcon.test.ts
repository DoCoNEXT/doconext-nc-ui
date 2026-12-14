// @vitest-environment jsdom
/**
 * DcnFileIcon: Nextcloud's own icon for a mime type, and a folder drawn here.
 */
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import DcnFileIcon from '../src/components/DcnFileIcon.vue'

vi.mock(import('@nextcloud/router'), async (importOriginal) => ({
  ...await importOriginal(),
  generateUrl: (url: string, params?: object) => Object.entries(params ?? {})
    .reduce((out, [key, value]) => out.replace(`{${key}}`, encodeURIComponent(String(value))), `/index.php${url}`),
}))

describe('DcnFileIcon', () => {
  /*
   * Do:     give a mime type.
   * Expect: an image from the server's mime-icon address, the type encoded.
   * Why:    the server picks the icon, so it is the one Files shows.
   */
  it('asks the server for the icon of a mime type', () => {
    const w = mount(DcnFileIcon, { props: { mime: 'application/pdf', size: 22 } })
    const img = w.get('img')
    expect(img.attributes('src')).toBe('/index.php/core/mimeicon?mime=application%2Fpdf')
    expect(img.attributes('width')).toBe('22')
    expect(img.attributes('height')).toBe('22')
    expect(img.attributes('alt')).toBe('')
  })

  /*
   * Do:     give no mime type, or an empty one.
   * Expect: the generic type is asked for.
   * Why:    the server answers an empty type with nothing to redirect to.
   */
  it('asks for the generic file without a mime type', () => {
    for (const props of [{}, { mime: '' }]) {
      const w = mount(DcnFileIcon, { props })
      expect(w.get('img').attributes('src')).toBe('/index.php/core/mimeicon?mime=application%2Foctet-stream')
    }
  })

  /*
   * Do:     say it is a folder, with a mime type beside it.
   * Expect: no image; a filled folder, and an outline when it is empty.
   * Why:    a folder's mime type (httpd/unix-directory) is not a file type.
   */
  it('draws a folder itself', async () => {
    const w = mount(DcnFileIcon, { props: { folder: true, mime: 'httpd/unix-directory' } })
    expect(w.find('img').exists()).toBe(false)
    expect(w.classes()).toContain('dcn-file-icon--folder')
    expect(w.attributes('fill')).toBe('currentColor')

    await w.setProps({ empty: true })
    expect(w.attributes('fill')).toBe('none')
  })

  /*
   * Do:     give a mail: by its mime type, or by its name beside a mime type
   *         that says nothing; then a PDF whose name only mentions one.
   * Expect: an envelope and no image for the mails; an image for the PDF.
   * Why:    the server has no icon for a mail, and a .msg is often stored as
   *         a plain binary, so only its name tells.
   */
  it('draws a mail itself, told by mime type or extension', () => {
    const mails = [
      { mime: 'message/rfc822' },
      { mime: 'application/vnd.ms-outlook' },
      { mime: 'application/octet-stream', name: 'Reply.MSG' },
      { name: 'Offer.eml' },
    ]
    for (const props of mails) {
      const w = mount(DcnFileIcon, { props })
      expect(w.find('img').exists()).toBe(false)
      expect(w.classes()).toContain('dcn-file-icon--mail')
    }
    const pdf = mount(DcnFileIcon, { props: { mime: 'application/pdf', name: 'Reply.msg.pdf' } })
    expect(pdf.find('img').exists()).toBe(true)
  })

  /*
   * Do:     let the image fail to load, then give another mime type.
   * Expect: a plain file icon in its place; an image again for the new type.
   * Why:    a broken image draws the browser's placeholder, and one failure
   *         says nothing about the next type.
   */
  it('falls back to a plain file when the image fails', async () => {
    const w = mount(DcnFileIcon, { props: { mime: 'application/pdf' } })
    await w.get('img').trigger('error')
    expect(w.find('img').exists()).toBe(false)
    expect(w.classes()).toContain('dcn-file-icon--unknown')

    await w.setProps({ mime: 'text/plain' })
    expect(w.get('img').attributes('src')).toContain('text%2Fplain')
  })
})
