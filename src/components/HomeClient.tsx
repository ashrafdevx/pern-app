"use client";

import { useUser } from "@clerk/nextjs";

export default function HomeClient() {
  const { user } = useUser();
  if (!user) return null;

  return null;
}
