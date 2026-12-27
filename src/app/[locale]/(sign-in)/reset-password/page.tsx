import { pageLang } from "@/i18n/page-lang";
import { answersIn, doorMetadata, type DoorProps } from "../_parts/page";
import { TITLE } from "../_parts/say";
import { ResetPassword } from "./reset-password";

export const generateMetadata = doorMetadata(TITLE.password);

export default async function Page({ params, searchParams }: DoorProps) {
  await pageLang(params);
  const { email, token } = await answersIn(searchParams);
  return <ResetPassword email={email} token={token} />;
}
