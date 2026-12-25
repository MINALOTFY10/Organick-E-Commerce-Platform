import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { inShop } from "@/test/in-shop";
import { Button, ButtonLink } from "./button";
import { Choices } from "./choices";
import { LongField, PasswordField, SelectField, TextField, Tick } from "./fields";
import { LOOK_PARTS, LookContext, type Look } from "./look";
import { Message } from "./message";

const PLAIN: Look = { s: Object.fromEntries(LOOK_PARTS.map((part) => [part, part])) as Look["s"] };
const show = (part: React.ReactNode, lang: "en" | "ar" = "en") => render(inShop(lang, <LookContext value={PLAIN}>{part}</LookContext>));

describe("a button", () => {
  it("does not send a form unless it says so", () => {
    show(<><Button>Add</Button><Button type="submit">Send</Button></>);
    expect(screen.getByRole("button", { name: "Add" })).toHaveAttribute("type", "button");
    expect(screen.getByRole("button", { name: "Send" })).toHaveAttribute("type", "submit");
  });

  it("cannot be pressed twice while it is busy, keeps the focus, and says that it is busy", () => {
    const press = vi.fn(), send = vi.fn((event: React.FormEvent) => event.preventDefault());
    show(<form onSubmit={send}><Button type="submit" busy onClick={press}>Send</Button></form>);
    const button = screen.getByRole("button", { name: /Send/ });
    button.focus();
    fireEvent.click(button);
    expect(press).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
    expect(button).toHaveFocus();
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(button).toHaveTextContent("One moment");
  });

  it("is a real link when it goes to a page, in the language of the page", () => {
    show(<ButtonLink href="/products">تسوق</ButtonLink>, "ar");
    expect(screen.getByRole("link", { name: "تسوق" })).toHaveAttribute("href", "/ar/products");
  });
});

describe("a field", () => {
  it("has a name that is found by its label, and tells which ones may stay empty", () => {
    show(<><TextField name="street" label="Street" required /><TextField name="floor" label="Floor" /></>);
    expect(screen.getByLabelText("Street")).toBeRequired();
    expect(screen.getByLabelText(/Floor/)).not.toBeRequired();
    expect(screen.getByText("Floor").closest("label")).toHaveTextContent("Floor (optional)");
  });

  it("reads its hint and its error to a screen reader", () => {
    show(<TextField name="phone" label="Phone" hint="11 digits" error="Write your phone number" required />);
    const input = screen.getByLabelText("Phone");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Write your phone number 11 digits");
  });

  it("is not wrong and has no empty description when there is nothing to say", () => {
    show(<TextField name="phone" label="Phone" required />);
    expect(screen.getByLabelText("Phone")).not.toHaveAttribute("aria-invalid");
    expect(screen.getByLabelText("Phone")).not.toHaveAttribute("aria-describedby");
  });

  it.each(["tel", "email"] as const)("writes %s from left to right, also in Arabic", (type) => {
    show(<TextField name="x" label="x" type={type} required />, "ar");
    expect(screen.getByLabelText("x")).toHaveAttribute("dir", "ltr");
  });

  it("can be a long text", () => {
    show(<LongField name="note" label="Note" error="Too long" required />);
    expect(screen.getByRole("textbox", { name: "Note" })).toHaveAccessibleDescription("Too long");
  });

  it("can be a list, with a first line that is not an answer", () => {
    show(<SelectField name="area" label="Area" empty="Choose your area" options={[{ value: "maadi", label: "Maadi" }]} required />);
    const list = screen.getByRole("combobox", { name: "Area" });
    expect(list).toHaveValue("");
    fireEvent.change(list, { target: { value: "maadi" } });
    expect(list).toHaveValue("maadi");
  });

  it("can show a password and hide it again", () => {
    show(<PasswordField name="password" label="Password" autoComplete="current-password" required />);
    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("type", "password");
    fireEvent.click(screen.getByRole("button", { name: "Show the password" }));
    expect(input).toHaveAttribute("type", "text");
    fireEvent.click(screen.getByRole("button", { name: "Hide the password" }));
    expect(input).toHaveAttribute("type", "password");
  });

  it("can be one thing to agree with", () => {
    show(<Tick name="save" label="Save this address" />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Save this address" }));
    expect(screen.getByRole("checkbox")).toBeChecked();
  });
});

describe("choices", () => {
  const options = [{ value: "cash", label: "Cash", note: "Pay at the door" }, { value: "card", label: "Card", note: "Not yet", disabled: true }];

  it("are one question with one answer", () => {
    show(<Choices name="pay" label="How do you pay?" options={options} defaultValue="cash" />);
    const question = screen.getByRole("group", { name: "How do you pay?" });
    expect(within(question).getByRole("radio", { name: /Cash/ })).toBeChecked();
    expect(within(question).getByRole("radio", { name: /Cash/ })).toHaveAccessibleDescription("Pay at the door");
    expect(within(question).getByRole("radio", { name: /Card/ })).toBeDisabled();
  });

  it("say what is wrong with the answer", () => {
    show(<Choices name="pay" label="How do you pay?" options={options} error="Choose one" />);
    expect(screen.getByRole("group")).toHaveAccessibleDescription("Choose one");
  });
});

describe("a message", () => {
  it("interrupts a screen reader only when something is wrong", () => {
    show(<><Message kind="bad" title="Your card was refused" /><Message kind="good" title="Saved" /></>);
    expect(screen.getByRole("alert")).toHaveTextContent("Your card was refused");
    expect(screen.getByRole("status")).toHaveTextContent("Saved");
  });
});
