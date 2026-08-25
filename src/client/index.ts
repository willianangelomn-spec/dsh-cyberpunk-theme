/**
 * Cyberpunk Neon theme, browser half — one token override layer plus one
 * detail sheet. The visual identity rides {@link ThemeRuntime.overrideTokens}:
 * the layer composes ABOVE whatever theme preference is active (and whatever
 * the durable settings later adopt), so boot races between plugin activation
 * and settings delivery cannot revert the look. Disabling the bundle removes
 * exactly that layer and restores the stock palette, fonts, and scrollbar
 * styling with no residue — enable/disable of the bundle is the on/off switch.
 *
 * Only what cannot ride a token lives in the detail sheet: the webfont
 * `@import` (stylesheet-level, not a variable) and pseudo-element decoration.
 */

import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
// Type-only: pulls the theme plugin's Context merge (ctx.theme service face)
// and the two-mode token-layer shape it validates at its boundary.
import type { ThemeTokenOverrides } from '@deepseek-ai/dsh-client-ui-theme/client'
import cyberpunkCss from '../styles/cyberpunk.css?inline'

/** Plugin-owned identities: stylesheet tag and override-layer source label. */
export const PLUGIN_ID = '@deepseek-ai/dsh-client-ui-theme-cyberpunk'

const UI_STACK = "'Chakra Petch', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif"
const DISPLAY_STACK = "'Orbitron', 'Chakra Petch', sans-serif"
const MONO_STACK = "'Share Tech Mono', 'JetBrains Mono', Consolas, monospace"

/**
 * The full alias-token override set. Palette values follow the Cyberpunk 2077
 * key art; typography entries reuse the product's own font tokens with their
 * original metrics preserved, so only the family changes. None of these are
 * scheme-dependent, so every token repeats its value across both modes below.
 */
const NEON_TOKENS: Readonly<Record<string, string>> = {
  // Foundation stays fully opaque: every translucent surface composes over it.
  '--dsw-alias-bg-base': '#0d0221',
  // Glass surfaces: pronounced alpha lets the base haze glow through.
  '--dsw-alias-bg-layer-1': 'rgba(23, 13, 49, 0.66)',
  '--dsw-alias-bg-layer-2': 'rgba(31, 19, 60, 0.52)',
  '--dsw-alias-bg-overlay': 'rgba(16, 8, 38, 0.82)',
  '--dsw-alias-border-l1': '#2b1e52',
  '--dsw-alias-border-l2': '#00f0ff',
  '--dsw-alias-brand-primary': '#00f0ff',
  '--dsw-alias-label-primary': '#eafcff',
  '--dsw-alias-label-secondary': '#a49ad8',
  '--dsw-alias-state-error-primary': '#ff2a6d',
  '--dsw-alias-state-success-primary': '#05ffa1',
  '--dsw-alias-state-warn-primary': '#fcee0a',
  '--dsw-specific-sidebar-fill': 'rgba(18, 8, 41, 0.55)',

  // Theme-scoped typography: the base stacks ride the generic family token,
  // display faces ride the heading/title composite tokens (metrics kept).
  '--dsw-font-family': UI_STACK,
  '--ds-font-family-code': MONO_STACK,
  '--dsw-font-mono': MONO_STACK,

  '--dsw-font-markdown-h1': `700 24px/34px ${DISPLAY_STACK}`,
  '--dsw-font-markdown-h1-font-family': DISPLAY_STACK,
  '--dsw-font-markdown-h2': `700 22px/32px ${DISPLAY_STACK}`,
  '--dsw-font-markdown-h2-font-family': DISPLAY_STACK,
  '--dsw-font-markdown-h3': `700 20px/30px ${DISPLAY_STACK}`,
  '--dsw-font-markdown-h3-font-family': DISPLAY_STACK,
  '--dsw-font-markdown-h4': `600 16px/28px ${DISPLAY_STACK}`,
  '--dsw-font-markdown-h4-font-family': DISPLAY_STACK,

  '--dsw-font-xl-24': `600 24px/32px ${DISPLAY_STACK}`,
  '--dsw-font-xl-24-font-family': DISPLAY_STACK,
  '--dsw-font-l-20': `500 20px/28px ${DISPLAY_STACK}`,
  '--dsw-font-l-20-font-family': DISPLAY_STACK,
  '--dsw-font-m-18': `500 16px/28px ${DISPLAY_STACK}`,
  '--dsw-font-m-18-font-family': DISPLAY_STACK,
}

/** The same set shaped for the two-mode override layer (scheme-invariant). */
const NEON_LAYER: ThemeTokenOverrides = Object.fromEntries(
  Object.entries(NEON_TOKENS).map(([name, value]) => [name, { light: value, dark: value }]),
)

/**
 * Hard dependency: the theme runtime owned by @deepseek-ai/dsh-client-ui-theme.
 */
export const inject = ['theme']

/**
 * Client plugin body: mount the override layer and the webfont/detail sheet
 * for exactly this bundle's lifetime. No preference write happens — the layer
 * wins visually over any stored or adopted theme while it exists.
 * @param ctx - client cordis context.
 */
export function apply(ctx: ClientContext): void {
  const disposeLayer = ctx.theme.overrideTokens(PLUGIN_ID, NEON_LAYER)
  ctx.effect(() => disposeLayer, 'ui-theme-cyberpunk: neon token layer')

  ctx.effect(() => {
    if (typeof document === 'undefined') return () => {}
    const tag = document.createElement('style')
    tag.dataset.plugin = PLUGIN_ID
    tag.dataset.pluginCss = `${PLUGIN_ID}/cyberpunk.css`
    tag.textContent = cyberpunkCss
    document.head.appendChild(tag)
    return () => {
      tag.remove()
    }
  }, 'ui-theme-cyberpunk: neon detail stylesheet')
}
