import { pageLang } from "@/i18n/page-lang";
import { doorMetadata, type DoorProps } from "../_parts/page";
import { TITLE } from "../_parts/say";
import { ForgotPassword } from "./forgot-password";

export const generateMetadata = doorMetadata(TITLE.password);

export default async function Page({ params }: DoorProps) {
  await pageLang(params);
  return <ForgotPassword />;
}
