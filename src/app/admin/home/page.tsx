import { Suspense } from "react";
import { chooseMakersDesign, chooseOrangesDesign } from "@/actions/home-actions";
import AdminPageHeader from "@/app/admin/_components/admin-page-header";
import type { MakersDesign } from "@/app/designs/home/_makers/designs";
import { DEFAULT_ORANGES_DESIGN, type OrangesDesign } from "@/app/designs/home/_oranges/designs";
import { getCurrentHomeSettings } from "@/lib/admin/home-settings";
import { type DesignCard, DesignPicker } from "./_components/design-picker";
import bigOne from "./_previews/big-one.jpg";
import breakOut from "./_previews/break-out.jpg";
import heap from "./_previews/heap.jpg";
import open from "./_previews/open.jpg";
import street from "./_previews/street.jpg";
import sunrise from "./_previews/sunrise.jpg";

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

async function Sections() {
  const { makersDesign, orangesDesign } = await getCurrentHomeSettings();
  return (
    <>
      <DesignPicker section="makers" title="Makers section" cards={MAKERS} chosen={makersDesign} choose={chooseMakersDesign} />
      <DesignPicker section="oranges" title="Orange season" cards={ORANGES} chosen={orangesDesign ?? DEFAULT_ORANGES_DESIGN} choose={chooseOrangesDesign} />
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
