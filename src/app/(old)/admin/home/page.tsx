import { Suspense } from "react";
import { chooseBreadDesign, chooseKitchenDesign, chooseMakersDesign, chooseOrangesDesign } from "@/actions/home-actions";
import AdminPageHeader from "@/app/(old)/admin/_components/admin-page-header";
import { type BreadDesign, DEFAULT_BREAD_DESIGN } from "@/app/[locale]/_home/bread/designs";
import { DEFAULT_KITCHEN_DESIGN, type KitchenDesign } from "@/app/[locale]/_home/kitchen/designs";
import type { MakersDesign } from "@/app/[locale]/_home/makers/designs";
import { DEFAULT_ORANGES_DESIGN, type OrangesDesign } from "@/app/[locale]/_home/oranges/designs";
import { getCurrentHomeSettings } from "@/lib/admin/home-settings";
import { type DesignCard, DesignPicker } from "./_components/design-picker";
import bigOne from "./_previews/big-one.jpg";
import breakOut from "./_previews/break-out.jpg";
import clock from "./_previews/clock.jpg";
import hands from "./_previews/hands.jpg";
import heap from "./_previews/heap.jpg";
import list from "./_previews/list.jpg";
import open from "./_previews/open.jpg";
import oven from "./_previews/oven.jpg";
import sheets from "./_previews/sheets.jpg";
import street from "./_previews/street.jpg";
import sunrise from "./_previews/sunrise.jpg";
import words from "./_previews/words.jpg";

const MAKERS: DesignCard<MakersDesign>[] = [
  { design: "Open", name: "One opens wide", what: "One big maker, the others are strips. Visitors press a strip to open it.", picture: open },
  { design: "BreakOut", name: "Food breaks out", what: "Five tall posters at once. The food lies over the torn paper.", picture: breakOut },
  { design: "Street", name: "Street wall", what: "Tilted posters pasted on a dark blue wall.", picture: street },
];

const ORANGES: DesignCard<OrangesDesign>[] = [
  { design: "Sunrise", name: "Sunrise", what: "Half an orange comes up like the sun on blue paper.", picture: sunrise },
  { design: "Heap", name: "The heap", what: "A sunlit pile of oranges in front of a giant title, on pink paper.", picture: heap },
  { design: "BigOne", name: "The big one", what: "One whole cut orange on a round pink paper, on dark blue.", picture: bigOne },
];

const KITCHEN: DesignCard<KitchenDesign>[] = [
  { design: "Words", name: "Words in the food", what: "Full crates side by side. The name stands in the food, and a star holds the price.", picture: words },
  { design: "List", name: "The list", what: "Ten big names on pink paper. One big photo follows the name you touch.", picture: list },
  { design: "Sheets", name: "Ten sheets", what: "One sheet of coloured paper for each product. The food rises over the torn edge.", picture: sheets },
];

const BREAD: DesignCard<BreadDesign>[] = [
  { design: "Clock", name: "Eight o'clock", what: "A round loaf is the clock, and the star stands at eight. The paper is pink, or blue under the list of the kitchen.", picture: clock },
  { design: "Oven", name: "Out of the oven", what: "The blue paper is torn open like an oven. Two loaves come out on a board.", picture: oven },
  { design: "Hands", name: "Hand to hand", what: "Two hands hold out a big loaf through a hole in the blue paper.", picture: hands },
];

async function Sections() {
  const { makersDesign, orangesDesign, kitchenDesign, breadDesign } = await getCurrentHomeSettings();
  return (
    <>
      <DesignPicker section="makers" title="Makers section" cards={MAKERS} chosen={makersDesign} choose={chooseMakersDesign} />
      <DesignPicker section="oranges" title="Orange season" cards={ORANGES} chosen={orangesDesign ?? DEFAULT_ORANGES_DESIGN} choose={chooseOrangesDesign} />
      <DesignPicker section="kitchen" title="Kitchen section" cards={KITCHEN} chosen={kitchenDesign ?? DEFAULT_KITCHEN_DESIGN} choose={chooseKitchenDesign} />
      <DesignPicker section="bread" title="Bread by eight" cards={BREAD} chosen={breadDesign ?? DEFAULT_BREAD_DESIGN} choose={chooseBreadDesign} />
    </>
  );
}

export default function AdminHomePage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader title="Home page" subtitle="Choose how these sections look. Visitors see the change at once." />
      <Suspense fallback={<p className="text-gray-400">Loading the designs…</p>}>
        <Sections />
      </Suspense>
    </div>
  );
}
