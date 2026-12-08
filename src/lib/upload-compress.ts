/**
 * Every photo uploaded from the admin or by a customer is shrunk by Cloudinary as it arrives, and only the small copy is kept:
 * at most 1800 px on the long side (never enlarged), saved as WebP at quality 80. A 5 MB phone photo ends up around 150 to 300 KB
 * with no visible loss. Keeping the stored original small cuts storage and every size made from it.
 * The signature route signs this exact text, so the browser cannot ask for anything else.
 */
export const SHOP_UPLOAD_TRANSFORMATION = "c_limit,w_1800,h_1800,q_80,f_webp";
/** Customers' return photos only need to show damage, so they are kept smaller. */
export const RETURN_UPLOAD_TRANSFORMATION = "c_limit,w_1400,h_1400,q_72,f_webp";
