/** What an admin wrote. The Arabic is null until somebody writes it. */
export interface Written { en: string; ar: string | null }

export default interface BlogSection {
  id: string;
  type: "HEADING" | "PARAGRAPH" | "ORDERED_LIST" | "LIST" | "QUOTE";
  /** Null for a list. */
  content: Written | null;
  /** Empty for the other types. */
  items: Written[];
}
