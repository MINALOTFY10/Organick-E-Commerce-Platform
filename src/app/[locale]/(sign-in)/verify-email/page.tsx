import { pageLang } from "@/i18n/page-lang";
import { answersIn, doorMetadata, type DoorProps } from "../_parts/page";
import { TITLE } from "../_parts/say";
import { Confirm, Inbox } from "./verify-email";

export const generateMetadata = doorMetadata(TITLE.inbox);

export default async function Page({ params, searchParams }: DoorProps) {
  await pageLang(params);
  const { userId, token, email } = await answersIn(searchParams);
  return userId && token ? <Confirm userId={userId} token={token} /> : <Inbox email={email} />;
}
