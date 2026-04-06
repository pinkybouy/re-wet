"use server";

import { createClient } from "@/utils/supabase/server";

export async function markAsSold(token: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("listings")
    .update({ status: "sold" })
    .eq("management_token", token)
    .eq("status", "active");

  if (error) {
    return { success: false, error: error.message };
  }
  return { success: true };
}

export async function deleteListing(token: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("listings")
    .update({ status: "deleted" })
    .eq("management_token", token);

  if (error) {
    return { success: false, error: error.message };
  }
  return { success: true };
}

export async function extendListing(token: string) {
  const supabase = await createClient();

  // Extend by 30 days from now
  const newExpiry = new Date();
  newExpiry.setDate(newExpiry.getDate() + 30);

  const { error } = await supabase
    .from("listings")
    .update({ expires_at: newExpiry.toISOString() })
    .eq("management_token", token)
    .eq("status", "active");

  if (error) {
    return { success: false, error: error.message };
  }
  return { success: true };
}
