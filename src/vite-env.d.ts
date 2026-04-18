/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SOCIAL_INSTAGRAM: string;
  readonly VITE_SOCIAL_FACEBOOK: string;
  readonly VITE_SOCIAL_TWITTER: string;
  readonly VITE_SOCIAL_YOUTUBE: string;
  readonly VITE_SOCIAL_PINTEREST: string;
  readonly VITE_SOCIAL_TIKTOK: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
