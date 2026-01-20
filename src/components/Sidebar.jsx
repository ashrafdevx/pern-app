import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import React from "react";
import { SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { getUserDetails } from "@/actions/user.actions";
import { currentUser } from "@clerk/nextjs/server";
import { Map, MapPin } from "lucide-react";

const Sidebar = async () => {
  const authUser = await currentUser();
  console.log("authUser", authUser);
  //   const user = getUserDetails(authUser.id);
  //   console.log("user", user);

  if (authUser) {
    return <AuthenticatedSidebar user={authUser} />;
  }
  return <UnauthenticatedSidebar />;
};

export default Sidebar;

export const UnauthenticatedSidebar = () => {
  return (
    <Card>
      <CardContent>
        <SignedOut>
          <div className="flex flex-col justify-center space-y-2 text-center">
            <div className="mb-3 text-lg font-bold">Welcome Back!</div>
            <p className="py-6 text-gray-400">
              Login to access your profile and connect to others.
            </p>
            <SignUpButton mode="modal">
              <Button className="w-full cursor-pointer">Sign Up</Button>
            </SignUpButton>
            <SignInButton mode="modal">
              <Button className="w-full cursor-pointer">Sign In</Button>
            </SignInButton>
          </div>
        </SignedOut>
      </CardContent>
    </Card>
  );
};

export const AuthenticatedSidebar = async ({ user }) => {
  const userDetails = await getUserDetails(user.id);
  console.log("userDetails", userDetails);
  return (
    <Card className="">
      <CardContent>
        <div className="flex w-full justify-center items-center flex-col space-y-3">
          <Avatar className="w-16 h-16 shadow-md">
            <AvatarImage
              src={userDetails?.image}
              alt={userDetails?.name || "User"}
              className="object-cover"
            />
            <AvatarFallback className="bg-linear-to-r from-blue-500 to-purple-500 text-white font-bold">
              {userDetails?.name?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>

          <div className="text-center">
            <h3 className="text-lg font-bold text-gray-800 mb-1 dark:text-white">
              {userDetails?.name || "User"}
            </h3>
            <h5 className="text-sm text-gray-600 dark:text-gray-300">
              @{userDetails?.username}
            </h5>
          </div>

          <div className="py-4 flex justify-between items-center border-t border-b border-gray-200 dark:border-gray-700 w-full">
            <div className="flex flex-col items-center">
              <span className="font-bold text-lg">
                {userDetails?._count?.following || 0}
              </span>
              <span className="text-sm text-gray-500">Following</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-lg">
                {userDetails?._count?.followers || 0}
              </span>
              <span className="text-sm text-gray-500">Followers</span>
            </div>
          </div>

          <div className="flex flex-col space-y-2 w-full">
            <span className="w-full flex items-center text-sm gap-2 text-gray-800 dark:text-gray-200">
              <Map size={12} />
              Map
            </span>
            <span className="w-full flex items-center text-sm gap-2 text-gray-800 dark:text-gray-200">
              <MapPin size={12} />
              Location
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
