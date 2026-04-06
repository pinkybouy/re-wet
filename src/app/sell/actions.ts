"use server";

import { createClient } from "@/utils/supabase/server";

interface CreateListingData {
  brand: string;
  thickness: string;
  condition: string;
  size: string;
  price: number;
  description: string;
  contact_email: string;
  contact_phone: string;
  location: string;
  images: string[];
}

export async function createListing(data: CreateListingData) {
  const supabase = await createClient();

  const { data: listing, error } = await supabase
    .from("listings")
    .insert({
      brand: data.brand,
      thickness: data.thickness,
      condition: data.condition,
      size: data.size,
      price: data.price,
      description: data.description || null,
      contact_email: data.contact_email,
      contact_phone: data.contact_phone || null,
      location: data.location || null,
      images: data.images.length > 0 ? data.images : null,
    })
    .select("id, management_token")
    .single();

  if (error) {
    console.error("Error creating listing:", error);
    return { success: false, error: error.message };
  }

  return {
    success: true,
    listingId: listing.id,
    managementToken: listing.management_token,
  };
}
