import Image from "next/image";
import { FoodEdge } from "@/components/paper/food-edge";
import { unsplash } from "@/lib/shop/photos";
import type { Loaf } from "./loaves";

const edgeId = ({ id }: Loaf) => `loaf-${id}`;

/** The edge of the food in the photo. A design needs it once, before it uses `food` or `alongEdge`. */
export const LoafEdge = ({ loaf }: { loaf: Loaf }) => <FoodEdge id={edgeId(loaf)} height={loaf.height} path={loaf.food} />;

/** Cuts a box that is as large as the photo along the edge of the food. */
export const alongEdge = (loaf: Loaf): React.CSSProperties => ({ clipPath: `url(#${edgeId(loaf)})` });

interface LoafPhotoProps {
  loaf: Loaf;
  className: string;
  sizes: string;
  /** Shows only the food, to lie over the paper. */
  food?: boolean;
  children?: React.ReactNode;
}

export const LoafPhoto = ({ loaf, className, sizes, food, children }: LoafPhotoProps) => (
  <div className={className}>
    <Image loader={unsplash({})} src={loaf.id} alt="" width={1250} height={loaf.height} sizes={sizes} draggable={false} style={food ? alongEdge(loaf) : undefined} />
    {children}
  </div>
);
