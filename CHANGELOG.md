# Changelog

## 0.7.0 — 2026-12-15

- `dcn-bare-button` reads its background, padding, margin, minimum height
  and corners from variables, as it already did its colour:
  `--dcn-bare-button-background`, `--dcn-bare-button-padding`,
  `--dcn-bare-button-margin`, `--dcn-bare-button-min-height` and
  `--dcn-bare-button-radius`. The class outweighs a component's own class, so
  a component could not give a bare button room around its text or a tint
  under the mouse; it now sets the variable, also under `:hover`, and the
  class keeps Nextcloud's own states away. Unset, nothing changes.
- A bare button gives a little while it is pressed (`scale(0.985)`, 0.1s),
  as an `NcButton` does. With Nextcloud's white flash gone, nothing showed
  that a click had landed.

## 0.6.0 — 2026-12-14

- `DcnFileIcon`: what kind of file a row is, drawn as Nextcloud's Files app
  draws it. It shows the server's own icon for the mime type
  (`/core/mimeicon`), so the server's type aliases and an instance's theme
  apply, and every app shows the same icon for the same file. Never a
  thumbnail. A mail (.eml, .msg) gets an envelope, because the server has
  no icon for one; pass `name` so a .msg stored as a plain binary is told
  too. A folder is drawn by the component: filled and in the accent
  colour, or an outline with `empty`.
- `dcn-bare-button` has a button's rounded corners again, so its focus ring
  matches the one round an `NcButton` beside it instead of a square. The ring
  is Nextcloud's own, which it draws with `!important`: the class's own
  outline colour never showed and is gone; what it adds is 2px between the
  ring and the text.

## 0.5.0 — 2026-12-14

- `dcn-bare-button`, a class for a `<button>` that reads as text: a name
  that opens what it names, a column heading that sorts, a bare × in a row.
  Nextcloud styles every plain button with padding, a minimum height, a
  margin, a border and a background, and under the mouse and while pressed
  with rules a component's own class does not outweigh: a name flashed
  white when clicked. The class outweighs them all, keeps a focus ring for
  the keyboard and takes its colour from `--dcn-bare-button-color`.

## 0.4.6 — 2026-12-14

- A select of several values inside `DcnField` also drops NcSelect's own
  margin (`margin-inline: 1px` for `vs--multiple`), so it is exactly as wide
  as the fields above and below it instead of 2px wider.

## 0.4.5 — 2026-12-11

- A select inside `DcnField` drops NcSelect's own margin (6px above, 4px
  below), so it lines up with a text, date or time field beside it and
  sits as far under its label as they do.

## 0.4.4 — 2026-12-09

- `DcnBadge` takes `tone="error"`: Nextcloud's error background and text,
  for something wrong or about to be destroyed (a missing folder, an
  overdue task, a delete waiting for approval). `BadgeTone` gains `error`.

## 0.4.3 — 2026-12-09

- A disabled control inside `DcnField` reads the same whatever its kind:
  its value in grey at full strength, inside a light 1px frame. Nextcloud
  draws a disabled text field at 40% opacity, a text area at 70% and a
  select in the normal text colour without a frame, so on one form the
  read-only text was the hardest to read and a read-only choice looked
  editable. Outside a `DcnField` a disabled control keeps Nextcloud's look.

## 0.4.2 — 2026-12-08

- `DcnBadge` takes `size="small"`: a tag beside a name or a label, such as
  a principal type or "Read-only" — 11px, regular weight, 3px corners.
  `DcnField`'s "Read-only" badge is one, muted, so it looks like the type
  tags the apps draw beside a name instead of a status badge. New type:
  `BadgeSize`.

## 0.4.1 — 2026-12-08

- `DcnField` takes `#labelActions`: something beside the label, outside it,
  such as a button that explains the field. The label now sits in a row
  (`.dcn-field__label-row`), which looks the same without actions.

## 0.4.0 — 2026-12-07

- `DcnField`: a form field with its label above it, a star when required,
  a "Read-only" badge, a hint between label and field and an error under it,
  around a Nextcloud control in its slot. The slot hands the control the
  `id` its label points at and the `aria-describedby` for the hint and the
  error. The README's new "Form fields" says which control goes in it:
  `NcTextField`, `NcInputField` for the date types, `NcSelect` at its own
  width. New word for the app's catalogue: "Read-only".

## 0.3.0 — 2026-12-05

- What a click on a file does, chosen by the person: `DcnFileOpenSetting`
  for the personal settings page, and `openFile`, `readFileOpenAction`,
  `fileOpenActions`, `fileOpenActionLabel`, `filesUrl` and
  `FILE_OPEN_DEFAULTS` for the list. Same choices, words and defaults in
  every app. See the README's "What a click on a file does". New peer
  dependency: `@nextcloud/router`.
- README: the manuals behind the help are plain Markdown, no longer written
  for Nextcloud Collectives (the apps no longer import them into a wiki), and
  the README says the few rules the help itself needs.

## 0.2.0 — 2026-11-26

- Help: an app's manuals, written for Nextcloud Collectives, shown inside the
  app. The `dcnManuals` Vite plugin (`@doconext/nc-ui/vite`) compiles them
  into the bundle and fails the build on a broken link; `DcnHelpPanel` shows a
  page beside the work, `DcnHelpView` and `DcnHelpNavigation` as a page of its
  own, `DcnHelpButton` opens one; `configureHelp`, `useHelp`, `openHelp` and
  `helpUrl` drive them. `DcnPageTitle` takes `help`, the one place a screen's
  question mark goes. `checkHelpTopics` (`@doconext/nc-ui/testing`) checks an
  app's topics and keeps its question marks few. See the README's "Help".
  New dependency: `markdown-it`, used at build time only.

## 0.1.2 — 2026-11-16

- `DcnDialog` takes `content-scrolls`. Off, the dialog's content no longer
  scrolls as a whole: its root fills the room the modal leaves, and the part
  of it that scrolls (the open tab of a dialog with tabs) does so alone, with
  the tabs in view. A dialog with a height of its own inside NcDialog's
  scrolling content showed two scrollbars whenever the two heights disagreed.

## 0.1.1 — 2026-11-13

- A multiple NcSelect with its label on the border keeps the room for that
  label again. 0.1.0 took it for an NcSelect with `label-outside`, which
  every multiple select resembles from the inside: it grew to 40px and its
  label sat over whatever was above it.

## 0.1.0 — 2026-11-12

- `DcnSettingsNavigation`, from Core's SettingsNavigation: while an app's
  own settings are open, the navigation lists the settings pages and ends in
  "Leave settings". It works with a router (`to`) or without (`@select`,
  `@back`), and the README says which settings belong where.

- `dcn-settings-page` on the root of an admin or personal settings page keeps
  it beside the settings navigation's toggle, which stayed in the corner and
  covered the content scrolled under it.

- A multiple NcSelect that is focused but closed (right after a pick) keeps
  its border; the library's own rules left only a white outline over it.

- An NcSelect with `label-outside` no longer keeps the room for a floating
  label: it lines up with the NcTextField beside it, and the chips of a
  multiple select sit in the middle of the field.

- `DcnBadge` takes a `color`: an app's own category colour (a pipeline stage,
  a priority), as text on a 13% tint of it, instead of one of the tones.

- `DcnPrincipalPicker`, from Core's PrincipalPicker: users, groups and Teams
  from the app's own `search`: one at a time (`@select`), one held in the
  field (`v-model`), or several (`multiple`).
  A user and a group with the same id stay two options, and an answer that
  a later search overtook no longer fills the list.

- `sideEffects` in package.json: an entry that imports only `configure` no
  longer bundles every component and the Nextcloud Vue parts they use. Core's
  tab in the Files sidebar was 473 KiB (gzipped) with them, 105 without.
- A `DcnDialog` without buttons has no footer: the padding and the rule
  above it were drawn on NcDialog's empty footer too.

- `DcnLoading`, from Core's LoadingState: the spinner with a line of text
  for screen readers, centred or `compact`; every spinner inside `.dcn-app`
  turns in the accent colour. `configure()` takes the app's `t` for the
  package's own words.

- The look, moved out of one of the apps: `styles` (cards, tables, badges,
  segmented choices, stats, dialogs; the resizable details panel) and
  `navigation-rail.css`.
- Components: `DcnPageTitle`, `DcnCard`, `DcnBadge` (tones, dots),
  `DcnSegmented` (filters or tabs, with counts), `DcnStat`, `DcnDialog`,
  `DcnNavigationRailToggle`.
- Composables: `useNavigationRail`, `useSidebarResize`, kept per app after
  `configure({ appId })`.
