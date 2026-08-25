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
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client';
/** Plugin-owned identities: stylesheet tag and override-layer source label. */
export declare const PLUGIN_ID = "@deepseek-ai/dsh-client-ui-theme-cyberpunk";
/**
 * Hard dependency: the theme runtime owned by @deepseek-ai/dsh-client-ui-theme.
 */
export declare const inject: string[];
/**
 * Client plugin body: mount the override layer and the webfont/detail sheet
 * for exactly this bundle's lifetime. No preference write happens — the layer
 * wins visually over any stored or adopted theme while it exists.
 * @param ctx - client cordis context.
 */
export declare function apply(ctx: ClientContext): void;
//# sourceMappingURL=index.d.ts.map