/** The edge of the food as a clip path. It is drawn on the photo at 1250 wide. */
export const FoodEdge = ({ id, height, path }: { id: string; height: number; path: string }) => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <clipPath id={id} clipPathUnits="objectBoundingBox"><path transform={`scale(.0008 ${1 / height})`} d={path} /></clipPath>
  </svg>
);
