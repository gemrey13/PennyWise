"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@clerk/nextjs/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export interface ActionResult {
  success: boolean;
  error?: string;
}

// =============================================================================
// VALIDATION SCHEMAS
// =============================================================================

const usernameSchema = z.object({
  username: z
    .string({ message: "Username is required." })
    .min(2, "Username must be at least 2 characters.")
    .max(30, "Username must be 30 characters or fewer.")
    .regex(
      /^[a-zA-Z0-9 ]+$/,
      "Username can only contain letters, numbers, and spaces."
    ),
});

const createCategorySchema = z.object({
  name: z
    .string({ message: "Category name is required." })
    .min(2, "Name must be at least 2 characters.")
    .max(50, "Name must be 50 characters or fewer."),
  type: z.enum(["income", "expense"], {
    message: "Type must be income or expense.",
  }),
});

const updateCategorySchema = z.object({
  id: z.number({ message: "Category ID is required." }).int().positive(),
  name: z
    .string({ message: "Category name is required." })
    .min(2, "Name must be at least 2 characters.")
    .max(50, "Name must be 50 characters or fewer."),
});

// =============================================================================
// PROFILE ACTIONS
// =============================================================================

export async function updateProfile(data: {
  username: string;
}): Promise<ActionResult> {
  const parsed = usernameSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: "Not authenticated." };
  }

  const supabase = createServerSupabaseClient();

  const { error } = await supabase.from("profiles").upsert({
    user_id: userId,
    username: parsed.data.username,
  });

  if (error) {
    return { success: false, error: "Failed to update profile." };
  }

  revalidatePath("/settings");
  revalidatePath("/leaderboard");

  return { success: true };
}

// =============================================================================
// CATEGORY ACTIONS
// =============================================================================

export async function createCategory(data: {
  name: string;
  type: "income" | "expense";
}): Promise<ActionResult> {
  const parsed = createCategorySchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: "Not authenticated." };
  }

  const supabase = createServerSupabaseClient();

  const { error } = await supabase.from("categories").insert({
    user_id: userId,
    name: parsed.data.name,
    type: parsed.data.type,
  });

  if (error) {
    return { success: false, error: "Failed to create category." };
  }

  revalidatePath("/settings");

  return { success: true };
}

export async function updateCategory(data: {
  id: number;
  name: string;
}): Promise<ActionResult> {
  const parsed = updateCategorySchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: "Not authenticated." };
  }

  const supabase = createServerSupabaseClient();

  // RLS ensures only the owner can update
  const { error } = await supabase
    .from("categories")
    .update({ name: parsed.data.name })
    .eq("id", parsed.data.id)
    .eq("user_id", userId);

  if (error) {
    return { success: false, error: "Failed to update category." };
  }

  revalidatePath("/settings");

  return { success: true };
}

export async function deleteCategory(id: number): Promise<ActionResult> {
  if (!id || id <= 0) {
    return { success: false, error: "Invalid category ID." };
  }

  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: "Not authenticated." };
  }

  const supabase = createServerSupabaseClient();

  // RLS ensures only the owner can delete
  const { error } = await supabase
    .from("categories")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (error) {
    return { success: false, error: "Failed to delete category." };
  }

  revalidatePath("/settings");

  return { success: true };
}
