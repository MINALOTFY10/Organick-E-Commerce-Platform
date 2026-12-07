"use server";

import { revalidatePath } from "next/cache";
import { readAddress } from "@/lib/account/address-form";
import { actionFailure } from "@/lib/api/action-failure";
import { authedSend } from "@/lib/session/authed-send";
import type { ActionResult } from "@/types/action-result";

async function mutate(change: () => Promise<unknown>, message: string): Promise<ActionResult> {
  try {
    await change();
    revalidatePath("/account/addresses");
    return { success: true, message };
  } catch (error) {
    return actionFailure(error);
  }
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
