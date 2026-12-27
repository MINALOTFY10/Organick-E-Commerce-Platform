"use server";

import { refresh } from "next/cache";
import { newAddress } from "@/lib/account/address-body";
import { readAddress } from "@/lib/account/address-form";
import { actionFailure } from "@/lib/api/action-failure";
import { authedSend } from "@/lib/session/authed-send";
import type { ActionResult } from "@/types/action-result";

async function mutate(change: () => Promise<unknown>, message: string): Promise<ActionResult> {
  try {
    await change();
    refresh();
    return { success: true, message };
  } catch (error) {
    return actionFailure(error);
  }
}

/** Saves the answers of the address form. With an `id` it changes that address. */
export async function saveAddressAction(answers: FormData) {
  const id = String(answers.get("id") ?? "");
  return mutate(async () => {
    const body = await newAddress(answers);
    await (id
      ? authedSend("PUT", "/api/v{version}/addresses/{id}", { params: { id }, body })
      : authedSend("POST", "/api/v{version}/addresses", { body: { ...body, isDefault: false } }));
  }, "Address saved.");
}

export async function addAddressAction(formData: FormData) {
  return mutate(
    () => authedSend("POST", "/api/v{version}/addresses", { body: { ...readAddress(formData), isDefault: false } }),
    "Address added successfully.",
  );
}

export async function updateAddressAction(id: string, formData: FormData) {
  return mutate(
    () => authedSend("PUT", "/api/v{version}/addresses/{id}", { params: { id }, body: readAddress(formData) }),
    "Address updated successfully.",
  );
}

export async function setDefaultAddressAction(id: string) {
  return mutate(
    () => authedSend("POST", "/api/v{version}/addresses/{id}/default", { params: { id } }),
    "Default address updated.",
  );
}

export async function deleteAddressAction(id: string) {
  return mutate(
    () => authedSend("DELETE", "/api/v{version}/addresses/{id}", { params: { id } }),
    "Address deleted successfully.",
  );
}
