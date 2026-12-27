import { pageLang } from "@/i18n/page-lang";
import { answersIn, doorMetadata, type DoorProps } from "../_parts/page";
import { TITLE } from "../_parts/say";
import { Login } from "./login";

export const generateMetadata = doorMetadata(TITLE.login);

export default async function Page({ params, searchParams }: DoorProps) {
  await pageLang(params);
  return <Login back={(await answersIn(searchParams)).callbackUrl} />;
}
