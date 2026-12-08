<template>
  <span class="dcn-badge"
        :class="[color ? 'dcn-badge--color' : `dcn-badge--${tone}`, dot !== 'none' && `dcn-badge--dot-${dot}`, size === 'small' && 'dcn-badge--small']"
        :style="color ? { '--dcn-badge-color': color } : undefined">
    <slot />
  </span>
</template>

<script setup lang="ts">
import type { BadgeDot, BadgeSize, BadgeTone } from '../types'

/**
 * A short label beside a value: a status, a type, a count. The tones come from
 * Nextcloud's own background + text pairs, which hold their contrast in every
 * theme. Give a status a dot, so it reads without colour being the only
 * difference between neighbours; a hollow dot says "not yet".
 *
 * `color` is for the categories Nextcloud has no pair for — a pipeline stage,
 * a priority, a record type: the text in that colour on a 13% tint of it, and
 * it replaces `tone`. The contrast is then the app's to keep, so pass a
 * variable the app defines for a light and a dark theme (`var(--crm-blue)`),
 * not a fixed hex that only holds in one of them.
 *
 * `size="small"` is the tag beside a name or a label: what kind of thing it
 * is ("Group") or what holds for it ("Read-only"). Smaller, regular weight,
 * square-cornered, so it reads as a note on the name rather than a status
 * of its own; with `tone="muted"` it is grey on grey.
 */
withDefaults(defineProps<{
  tone?: BadgeTone
  dot?: BadgeDot
  /** Any CSS colour, ideally a themed variable; replaces `tone`. */
  color?: string
  /** `small` for a tag beside a name or a label. */
  size?: BadgeSize
}>(), { tone: 'neutral', dot: 'none', color: undefined, size: 'normal' })
</script>
