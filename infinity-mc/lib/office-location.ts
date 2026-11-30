export const officeAddress =
  "3rd Floor (Sublot 31), Lot 13013, Block 16 KCLD, Gala City, Jalan Tun Jugah, 93350 Kuching, Sarawak";

const locationQuery = encodeURIComponent(`${officeAddress}, Malaysia`);

export const officeMapsUrl = `https://www.google.com/maps/search/?api=1&query=${locationQuery}`;
export const officeMapEmbedUrl = `https://www.google.com/maps?q=${locationQuery}&z=17&output=embed`;
