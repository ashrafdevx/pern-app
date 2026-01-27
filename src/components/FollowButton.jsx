"use client";
import React, { useState, useTransition } from "react";
import { Button } from "./ui/button";
import { followUser } from "@/actions/user.actions";
import { toast } from "sonner";

const FollowButton = ({ userId }) => {
  const [isPending, startTransition] = useTransition();
  const [isFollowing, setIsFollowing] = useState(false);

  const handleFollow = () => {
    startTransition(async () => {
      const result = await followUser(userId);
      if (result?.success) {
        setIsFollowing(result.action === "followed");
        toast.success(
          result.action === "followed" ? "User followed!" : "User unfollowed!",
        );
      } else {
        toast.error(result.error || "Failed to follow/unfollow user");
        console.log("followButton", result?.error);
      }
    });
  };

  return (
    <Button
      size="sm"
      className="cursor-pointer transition-all duration-200"
      onClick={handleFollow}
      disabled={isPending}
    >
      {isPending ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      ) : isFollowing ? (
        "Unfollow"
      ) : (
        "Follow"
      )}
    </Button>
  );
};

export default FollowButton;
