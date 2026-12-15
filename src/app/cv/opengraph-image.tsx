import { ogImage, ogSize } from "@/components/brand/ogImage";
import { personal } from "@/lib/data";

const headline = `${personal.name},\n${personal.role.toLowerCase()}`;

export const alt = headline.replace("\n", " ");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("#1f3a9c", headline, "cv.kuldeepcodez.com");
}
