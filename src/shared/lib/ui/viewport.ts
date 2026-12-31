import { canUseDOM } from '~/shared/lib/ui/platform';

const NO_ZOOM_VIEWPORT_CONTENT =
  'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, shrink-to-fit=no';

function createViewportMeta(): HTMLMetaElement {
  const meta = document.createElement('meta');
  meta.name = 'viewport';
  document.head.appendChild(meta);
  return meta;
}

export function disableMobileSafariInputZoom(): void {
  if (!canUseDOM()) return;
  const meta =
    document.querySelector<HTMLMetaElement>('meta[name="viewport"]') ?? createViewportMeta();
  meta.setAttribute('content', NO_ZOOM_VIEWPORT_CONTENT);
}
