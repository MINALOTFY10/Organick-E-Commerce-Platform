import { pageLang } from "@/i18n/page-lang";
import { answersIn, doorMetadata, type DoorProps } from "../_parts/page";
import { TITLE } from "../_parts/say";
import { Register } from "./register";

export const generateMetadata = doorMetadata(TITLE.register);

export default async function Page({ params, searchParams }: DoorProps) {
  await pageLang(params);
  return <Register back={(await answersIn(searchParams)).callbackUrl} />;
}
