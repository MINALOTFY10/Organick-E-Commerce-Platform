import { smallPrintPage } from "../_parts/page";
import { TERMS } from "./say";

const { generateMetadata, Page } = smallPrintPage("terms", TERMS);

export { generateMetadata };
export default Page;
