window.__ModuleLoader__.load({
	id: "@deepseek-ai/dsh-client-ui-theme-cyberpunk",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0dsh-inline-css:/Users/willianangelo/.local/src/deepseek-harness/packages/client/ui-theme-cyberpunk/src/styles/cyberpunk.css.mjs
		var cyberpunk_css_default = "@import \"https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Orbitron:wght@500;600;700;800&family=Share+Tech+Mono&display=swap\";::selection{color:#fff;background:#00f0ff59}html{background-color:#0d0221}body{background-image:radial-gradient(1200px 800px at 12% -8%,#00f0ff33,#0000 60%),radial-gradient(1000px 700px at 105% 18%,#ff2a6d2b,#0000 62%),radial-gradient(1100px 900px at 50% 115%,#b967ff30,#0000 65%);background-attachment:fixed}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-track{background:0 0}::-webkit-scrollbar-thumb{background:linear-gradient(#00f0ff73,#b967ff80) padding-box padding-box;border:2px solid #0000;border-radius:8px}::-webkit-scrollbar-thumb:hover{background:linear-gradient(#00f0ffbf,#b967ffcc) padding-box padding-box;border:2px solid #0000}";
		//#endregion
		//#region src/client/index.ts
		/** Plugin-owned identities: stylesheet tag and override-layer source label. */
		const PLUGIN_ID = "@deepseek-ai/dsh-client-ui-theme-cyberpunk";
		const UI_STACK = "'Chakra Petch', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif";
		const DISPLAY_STACK = "'Orbitron', 'Chakra Petch', sans-serif";
		const MONO_STACK = "'Share Tech Mono', 'JetBrains Mono', Consolas, monospace";
		/** The same set shaped for the two-mode override layer (scheme-invariant). */
		const NEON_LAYER = Object.fromEntries(Object.entries({
			"--dsw-alias-bg-base": "#0d0221",
			"--dsw-alias-bg-layer-1": "rgba(23, 13, 49, 0.66)",
			"--dsw-alias-bg-layer-2": "rgba(31, 19, 60, 0.52)",
			"--dsw-alias-bg-overlay": "rgba(16, 8, 38, 0.82)",
			"--dsw-alias-border-l1": "#2b1e52",
			"--dsw-alias-border-l2": "#00f0ff",
			"--dsw-alias-brand-primary": "#00f0ff",
			"--dsw-alias-label-primary": "#eafcff",
			"--dsw-alias-label-secondary": "#a49ad8",
			"--dsw-alias-state-error-primary": "#ff2a6d",
			"--dsw-alias-state-success-primary": "#05ffa1",
			"--dsw-alias-state-warn-primary": "#fcee0a",
			"--dsw-specific-sidebar-fill": "rgba(18, 8, 41, 0.55)",
			"--dsw-font-family": UI_STACK,
			"--ds-font-family-code": MONO_STACK,
			"--dsw-font-mono": MONO_STACK,
			"--dsw-font-markdown-h1": `700 24px/34px ${DISPLAY_STACK}`,
			"--dsw-font-markdown-h1-font-family": DISPLAY_STACK,
			"--dsw-font-markdown-h2": `700 22px/32px ${DISPLAY_STACK}`,
			"--dsw-font-markdown-h2-font-family": DISPLAY_STACK,
			"--dsw-font-markdown-h3": `700 20px/30px ${DISPLAY_STACK}`,
			"--dsw-font-markdown-h3-font-family": DISPLAY_STACK,
			"--dsw-font-markdown-h4": `600 16px/28px ${DISPLAY_STACK}`,
			"--dsw-font-markdown-h4-font-family": DISPLAY_STACK,
			"--dsw-font-xl-24": `600 24px/32px ${DISPLAY_STACK}`,
			"--dsw-font-xl-24-font-family": DISPLAY_STACK,
			"--dsw-font-l-20": `500 20px/28px ${DISPLAY_STACK}`,
			"--dsw-font-l-20-font-family": DISPLAY_STACK,
			"--dsw-font-m-18": `500 16px/28px ${DISPLAY_STACK}`,
			"--dsw-font-m-18-font-family": DISPLAY_STACK
		}).map(([name, value]) => [name, {
			light: value,
			dark: value
		}]));
		/**
		* Hard dependency: the theme runtime owned by @deepseek-ai/dsh-client-ui-theme.
		*/
		const inject = ["theme"];
		/**
		* Client plugin body: mount the override layer and the webfont/detail sheet
		* for exactly this bundle's lifetime. No preference write happens — the layer
		* wins visually over any stored or adopted theme while it exists.
		* @param ctx - client cordis context.
		*/
		function apply(ctx) {
			const disposeLayer = ctx.theme.overrideTokens(PLUGIN_ID, NEON_LAYER);
			ctx.effect(() => disposeLayer, "ui-theme-cyberpunk: neon token layer");
			ctx.effect(() => {
				if (typeof document === "undefined") return () => {};
				const tag = document.createElement("style");
				tag.dataset.plugin = PLUGIN_ID;
				tag.dataset.pluginCss = `${PLUGIN_ID}/cyberpunk.css`;
				tag.textContent = cyberpunk_css_default;
				document.head.appendChild(tag);
				return () => {
					tag.remove();
				};
			}, "ui-theme-cyberpunk: neon detail stylesheet");
		}
		//#endregion
		exports.PLUGIN_ID = PLUGIN_ID;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map