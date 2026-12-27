import { smallPrintPage } from "../_parts/page";
import { PRIVACY } from "./say";

const { generateMetadata, Page } = smallPrintPage("privacy", PRIVACY);

export { generateMetadata };
export default Page;
