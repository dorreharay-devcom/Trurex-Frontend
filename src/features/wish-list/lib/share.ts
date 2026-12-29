import { buildShareUrl, shareOrCopyLink } from '~/shared/lib/share';

export function buildWishListShareUrl(userId: string): string {
  return buildShareUrl(`/wish-list/${encodeURIComponent(userId)}`);
}

export function shareWishList(userId: string, isOwnProfile: boolean): Promise<void> {
  const whose = isOwnProfile ? 'my' : 'this';
  const message = `Check out ${whose} wishlist on TruRex`;
  return shareOrCopyLink({
    title: 'TruRex Wishlist',
    message,
    mobileMessage: message,
    url: buildWishListShareUrl(userId),
  });
}
