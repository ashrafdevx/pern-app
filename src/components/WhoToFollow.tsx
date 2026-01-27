import { Card } from "./ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { User } from "lucide-react";
import { getRandomUser } from "@/actions/user.actions";
import FollowButton from "./FollowButton";

export default async function WhoToFollow() {
  const suggestions = await getRandomUser();

  return (
    <>
      <Card className="px-4 border-2 dark:bg-black ">
        <h2 className="text-lg font-semibold dar:text-white">Who to Follow</h2>
        <div className="flex flex-col space-y-2">
          {suggestions.length > 0 ? (
            suggestions.map((user) => (
              <div
                key={user.id}
                className="flex items-center space-x-3 rounded-lg hover:px-2 cursor-pointer hover:dark:bg-zinc-800 transition-all duration-200"
              >
                <Avatar className="w-10 h-10">
                  <AvatarImage
                    src={user.image || ""}
                    alt={user.name || user.username}
                  />
                  <AvatarFallback className="bg-linear-to-r from-blue-500 to-purple-500 text-white">
                    <User size={16} />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">
                    {user.name || user.username}
                  </p>
                  <p className="text-xs text-gray-400">@{user.username}</p>
                  <p className="text-xs text-gray-500">
                    {user._count?.followers || 0} followers
                  </p>
                </div>
                <FollowButton userId={user.id} />
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">No suggestions available</p>
          )}
        </div>
      </Card>
    </>
  );
}
