/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional API endpoint used by the contact form. Never set in frontend code. */
  readonly VITE_ENQUIRY_ENDPOINT?: string;
  /** Base path override for GitHub Pages project sites (e.g. /repo/). */
  readonly VITE_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
