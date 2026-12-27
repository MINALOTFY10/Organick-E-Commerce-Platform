import type BlogSection from "./blog-section";
import type { Written } from "./blog-section";

export default interface Blog {
  id: string;
  slug: string;
  heroImage: string;
  publishDate: string;
  author: string;
  title: Written;
  subtitle: Written;
  sections: BlogSection[];
}
