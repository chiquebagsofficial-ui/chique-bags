/** The real Chique Bags gift box photo. Shown unless the owner sets their own photo in Admin > Settings. */
export const DEFAULT_GIFT_IMAGE = "/gifting/gift-box.jpg";
/** The seed script stores stock placeholder photos under these Cloudinary folders; they count as "not set". */
const PLACEHOLDER = /chique-bags\/(stock|seed)\//;

/** The gift box photo to show: the owner's own photo if one is set, otherwise the real gift box photo. */
export function giftBoxPhoto(custom: string): string {
  return custom && !PLACEHOLDER.test(custom) ? custom : DEFAULT_GIFT_IMAGE;
}
