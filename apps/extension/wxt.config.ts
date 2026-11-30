import { basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import { createStableDevelopmentHooks } from '@linguio/wxt-stable-output';
import { defineConfig } from 'wxt';

import { readProjectVersion } from '../../scripts/version.mjs';

const assetFiles = [
  'assets/brand/antd.svg',
  'assets/brand/bilibili.svg',
  'assets/brand/chatgpt.svg',
  'assets/brand/cursor.svg',
  'assets/brand/element-plus.svg',
  'assets/brand/element-ui.svg',
  'assets/brand/exts.svg',
  'assets/brand/gitea.svg',
  'assets/brand/github.svg',
  'assets/brand/gmail.svg',
  'assets/brand/grok.svg',
  'assets/brand/iconfont.svg',
  'assets/brand/linear.svg',
  'assets/brand/lucide.svg',
  'assets/brand/namecheap.svg',
  'assets/brand/neon.svg',
  'assets/brand/notion.svg',
  'assets/brand/npm.svg',
  'assets/brand/shadcnio.svg',
  'assets/brand/shadcnui.svg',
  'assets/brand/simpleicons.svg',
  'assets/brand/telegram.svg',
  'assets/brand/text-chsi.svg',
  'assets/brand/text-ielts.svg',
  'assets/brand/text-jlpt.svg',
  'assets/brand/text-pmi.svg',
  'assets/brand/vercel.svg',
  'assets/brand/x.svg',
  'assets/brand/youtube.svg',
  'assets/fonts/OFL.txt',
  'assets/fonts/SOURCE.md',
  'assets/logo/exts-128.png',
  'assets/logo/exts-16.png',
  'assets/logo/exts-32.png',
  'assets/logo/exts-48.png',
] as const;

const outputAssetPaths: string[] = assetFiles.map((file) => `/src/${file}`);
const assetCopies = assetFiles.map((file) => ({
  absoluteSrc: resolve('src', file),
  relativeDest: `src/${file}`,
}));

const actionIcons = {
  16: '/src/assets/logo/exts-16.png',
  32: '/src/assets/logo/exts-32.png',
  48: '/src/assets/logo/exts-48.png',
  128: '/src/assets/logo/exts-128.png',
};

const applicationDirectory = fileURLToPath(new URL('.', import.meta.url));
const stableDevelopmentHooks = createStableDevelopmentHooks({
  targetDir: resolve(applicationDirectory, '../../dist/dev/chrome-mv3-dev-stable'),
});

export default defineConfig({
  srcDir: 'src',
  outDir: resolve(applicationDirectory, '../../dist/.cache/extension'),
  modules: ['@wxt-dev/module-react'],
  vite: () => ({
    plugins: [tailwindcss()],
    // 只扫描源码入口，避免 WXT 重建临时目录时与 Vite 的 HTML 扫描发生竞态。
    optimizeDeps: {
      entries: ['src/entrypoints/newtab/index.html'],
    },
  }),
  hooks: {
    ...stableDevelopmentHooks,
    'config:resolved': (wxt) => {
      // 开发临时目录集中在根缓存；正式构建保留 WXT 浏览器目录名。
      if (wxt.config.command === 'serve') return;
      const outputName = basename(wxt.config.outDir);
      // 基础目录只含扩展缓存，避免 WXT clean 清理其他应用的产物。
      wxt.config.outDir = resolve(applicationDirectory, '../../dist/build', outputName);
    },
    'prepare:publicPaths': (_, paths) => {
      paths.push(...outputAssetPaths);
    },
    'build:publicAssets': (_, files) => {
      files.push(...assetCopies);
    },
  },
  manifest: {
    name: 'Exts',
    // 固定未打包加载的扩展 ID；这是公钥，不用于签名或保存凭据。
    key: 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAyep9KJNkiwxgQMPxqR9ZKmLnaVXERd5ikVWzXtP6mkNI9iuc8LenSpN2Y7zhP7cBJeK86+w97vj7AWUIiZ6Hgr1VF20DTnI8sS5eJsh0dSgCKUWB6sQSQrIM3QJfQ96NoR8Fj+IzEtW2w01+JfVXRIlB7ytSAmic3PvZmYoL1OuSuRfwAn0BaflI0W27+78mpvhHQaVAHRL/cgSLII2dxUs50oRiwMww7sUlfJlPMEZpd8b2e1kmgASAXjkfPccvyEsDhQvu9u35YdBSi9DtpjmKVvoGJsgP7fqutEUn4O7/iEj2DRm+5W2yppwgJ1MatxfLh/i4BLaoLJ/k2xFXxQIDAQAB',
    version: readProjectVersion(),
    description: '将想法与能力延伸为实用工具',
    permissions: ['tabGroups', 'storage', 'identity', 'cookies'],
    host_permissions: ['https://ep-patient-grass-ak8aymgi.neonauth.c-3.us-west-2.aws.neon.tech/*',
      'http://127.0.0.1/*', 'https://api.exts.linguio.dev/*'],
    optional_permissions: ['browsingData'],
    icons: actionIcons,
    action: {
      default_icon: actionIcons,
      default_title: 'Exts',
    },
  },
});
