/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_UKTZED_API_URL?: string
  readonly VITE_UKTZED_API_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
