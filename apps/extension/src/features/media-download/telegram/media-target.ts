import type { DownloadableMedia } from './types';

const viewerSelector = [
  '#MediaViewer',
  '.MediaViewer',
  '.media-viewer',
  '[class*="media-viewer"]',
  '[class*="MediaViewer"]',
  '[role="dialog"]',
].join(',');

export function roundVideoDownload(src: string | null, currentSrc: string): DownloadableMedia | undefined {
  // TG 替换视频时 currentSrc 可能仍指向上一个资源，优先使用视频标签上的新地址。
  const url = [src?.trim(), currentSrc].find(value => value?.startsWith('blob:'));
  return url ? { tagName: 'VIDEO', src: url, currentSrc: url } : undefined;
}

export function findRoundVideoAt(target: EventTarget | null, x: number, y: number): DownloadableMedia | undefined {
  if (!(target instanceof Element) || target.closest('.media-viewer-mover')) return undefined;
  const attachment = target.closest('.attachment.media-container');
  const direct = attachment?.querySelector<HTMLVideoElement>('.media-round video.media-video');
  if (direct) return roundVideoDownload(direct.getAttribute('src'), direct.currentSrc);
  // 覆盖层可能是附件的兄弟节点。只在当前消息内按落点查找，避免选到相邻消息或封面图片。
  const message = target.closest('.bubble') ?? target.closest('.bubble-content-wrapper');
  if (!message) return undefined;
  for (const player of message.querySelectorAll('.attachment.media-container .media-round')) {
    const rect = player.getBoundingClientRect();
    if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom) continue;
    const video = player.querySelector<HTMLVideoElement>('video.media-video');
    if (video) return roundVideoDownload(video.getAttribute('src'), video.currentSrc);
  }
  return undefined;
}

export function findMediaAt(
  document: Document,
  target: EventTarget | null,
  x: number,
  y: number,
): HTMLImageElement | HTMLVideoElement | undefined {
  const element = target as Element | null;
  if (typeof element?.closest !== 'function') return undefined;
  const owner = element.closest(viewerSelector);
  const direct = element.closest<HTMLImageElement | HTMLVideoElement>('img,video');
  const pointed = document
    .elementFromPoint(x, y)
    ?.closest<HTMLImageElement | HTMLVideoElement>('img,video');
  const ownedMedia = owner?.querySelectorAll?.<HTMLImageElement | HTMLVideoElement>('img,video') ?? [];
  const candidates = [direct, pointed, ...ownedMedia].filter(
    (media): media is HTMLImageElement | HTMLVideoElement => Boolean(media),
  );

  return candidates.find((media) => {
    const rect = media.getBoundingClientRect();
    return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  });
}

export function isPreviewMedia(
  media: { closest?: (selector: string) => unknown } | null | undefined,
): boolean {
  return Boolean(media?.closest?.('.media-viewer-mover'));
}

export function canOpenDownloadMenu(
  menuBusy: boolean,
  media: { closest?: (selector: string) => unknown } | null | undefined,
): boolean {
  return !menuBusy && isPreviewMedia(media);
}
