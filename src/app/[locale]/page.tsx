import { getHomeDesigns } from "@/lib/api/home-settings";
import { isBreadDesign } from "./_home/bread/designs";
import { isKitchenDesign } from "./_home/kitchen/designs";
import { isMakersDesign } from "./_home/makers/designs";
import { isOrangesDesign } from "./_home/oranges/designs";
import { Home } from "./_home/home";

type Param = string | string[] | undefined;

/** `?makers=Street`, `?oranges=Heap`, `?kitchen=List` or `?bread=Oven` shows a design without choosing it. The admin page links to it. */
export default async function Page({ searchParams }: { searchParams: Promise<{ makers?: Param; oranges?: Param; kitchen?: Param; bread?: Param }> }) {
  const [preview, chosen] = await Promise.all([searchParams, getHomeDesigns()]);
  const makers = isMakersDesign(preview.makers) ? preview.makers : chosen.makers;
  const oranges = isOrangesDesign(preview.oranges) ? preview.oranges : chosen.oranges;
  const kitchen = isKitchenDesign(preview.kitchen) ? preview.kitchen : chosen.kitchen;
  const bread = isBreadDesign(preview.bread) ? preview.bread : chosen.bread;
  return <Home makers={makers} oranges={oranges} kitchen={kitchen} bread={bread} />;
}
