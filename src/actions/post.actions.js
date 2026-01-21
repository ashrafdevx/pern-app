"use server";

import { revalidatePath } from "next/cache";
import { getDbUserId } from "./user.actions";
import { PrismaClientValidationError } from "@prisma/client/runtime/library";
import { prisma } from "@/lib/prisma";

export const createPost = async (content, image) => {
  try {
    const userId = await getDbUserId();
    if (!userId) throw new Error("Unauthenticated");

    const post = await prisma.post.create({
      data: {
        content,
        authorId: userId,
        image,
      },
    });
    console.log("post", post);
    revalidatePath("/");
    return { success: true, post };
  } catch (error) {
    if (error instanceof PrismaClientValidationError) {
      return {
        success: false,
        error: "Invalid data provided. Please check your input.",
      };
    }
    return { success: false, error: error.message || "Failed to create post." };
  }
};
