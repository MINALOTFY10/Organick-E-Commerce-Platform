import { describe, expect, it, vi } from "vitest";
import { generateMetadata } from "./page";

// It only works on a server, and the tests run in a browser environment
vi.mock("next-intl/server", () => ({ setRequestLocale: vi.fn() }));

describe("the home page for search engines", () => {
  it.each(["en", "ar"])("has one address in %s, also when it shows a preview", async (locale) => {
    const metadata = await generateMetadata({ params: Promise.resolve({ locale }), searchParams: Promise.resolve({ makers: "Street" }) });
    expect(metadata.alternates?.canonical).toBe(`/${locale}`);
  });
});
