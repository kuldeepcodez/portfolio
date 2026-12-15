import { ogImage, ogSize } from "@/components/brand/ogImage";

const headline = "I turn registers and spreadsheets into apps.";

export const alt = `KuldeepCodez: ${headline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("#c2181f", headline, "www.kuldeepcodez.com");
}
