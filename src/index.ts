/**
 * `@doconext/nc-ui`: the DoCoNEXT apps' shared look and layout, on top of
 * Nextcloud's own components. See README.md.
 */
export { configure } from './config'
export type { BadgeDot, BadgeSize, BadgeTone, CardTag, DcnPrincipal, DcnPrincipalKind, SegmentedOption, SettingsTab } from './types'

export { default as DcnBadge } from './components/DcnBadge.vue'
export { default as DcnCard } from './components/DcnCard.vue'
export { default as DcnDialog } from './components/DcnDialog.vue'
export { default as DcnField } from './components/DcnField.vue'
export { default as DcnFileIcon } from './components/DcnFileIcon.vue'
export { default as DcnFileOpenSetting } from './components/DcnFileOpenSetting.vue'
export { default as DcnHelpButton } from './components/DcnHelpButton.vue'
export { default as DcnHelpNavigation } from './components/DcnHelpNavigation.vue'
export { default as DcnHelpPanel } from './components/DcnHelpPanel.vue'
export { default as DcnHelpView } from './components/DcnHelpView.vue'
export { default as DcnLoading } from './components/DcnLoading.vue'
export { default as DcnNavigationRailToggle } from './components/DcnNavigationRailToggle.vue'
export { default as DcnPageTitle } from './components/DcnPageTitle.vue'
export { default as DcnPrincipalPicker } from './components/DcnPrincipalPicker.vue'
export { default as DcnSegmented } from './components/DcnSegmented.vue'
export { default as DcnSettingsNavigation } from './components/DcnSettingsNavigation.vue'
export { default as DcnStat } from './components/DcnStat.vue'

export { FILE_OPEN_DEFAULTS, fileOpenActionLabel, fileOpenActions, filesUrl, openFile, readFileOpenAction } from './fileOpen'
export type { FileOpenAction, FileOpenGesture, FileOpenHandlers } from './fileOpen'

export { RAIL_CLASS, useNavigationRail } from './composables/useNavigationRail'
export { useSidebarResize } from './composables/useSidebarResize'

export { configureHelp, helpUrl, openHelp, useHelp } from './help/state'
export type { ShownManual, UseHelp } from './help/state'
export { formatTopic, parseTopic } from './help/topic.mjs'
export type { HelpHeading, HelpIndex, HelpManual, HelpOptions, HelpPageMeta, HelpTarget, LoadHelpPage } from './help/types'
