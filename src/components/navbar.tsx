"use client";
import Link from "next/link";
import { Home, Bell, User, Menu } from "lucide-react";
import { useState } from "react";
import { ModeToggle } from "./ModeToggle";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full h-14 bg-white dark:bg-black border-b pb-2 border-neutral-300 dark:border-gray-700 px-6">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
        {/* Left: Logo */}
        <div className="dark:text-white font-semibold text-black  text-lg tracking-wide">
          Socially
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 text-neutral-400">
          <ModeToggle />

          <SignedOut>
            <SignInButton mode="modal">
              <Button
                variant="outline"
                className="rounded-full font-medium border border-black hover:text-gray-50 hover:bg-black text-black dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black text-sm sm:text-base h-10  px-4 sm:px-5"
              >
                Sign In
              </Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button className="bg-black text-white rounded-full font-medium text-sm sm:text-base h-10 px-4 sm:px-5">
                Sign Up
              </Button>
            </SignUpButton>
          </SignedOut>

          <SignedIn>
            <Link
              href="#"
              className="flex items-center gap-2 hover:text-white transition"
            >
              <Home size={18} />
              <span className="text-sm">Home</span>
            </Link>

            <Link
              href="#"
              className="flex items-center gap-2 hover:text-white transition"
            >
              <Bell size={18} />
              <span className="text-sm">Notifications</span>
            </Link>

            <UserButton />
          </SignedIn>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-4">
          <ModeToggle />

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-neutral-400">
                <Menu size={18} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <div className="flex flex-col gap-4 mt-10 p-4">
                <SignedOut>
                  <SignInButton mode="modal">
                    <Button variant="outline" className="w-full">
                      Sign In
                    </Button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <Button className="w-full">Sign Up</Button>
                  </SignUpButton>
                </SignedOut>

                <SignedIn>
                  <Link
                    href="#"
                    className="flex items-center gap-2 hover:text-white transition"
                    onClick={() => setIsOpen(false)}
                  >
                    <Home size={18} />
                    <span>Home</span>
                  </Link>

                  <Link
                    href="#"
                    className="flex items-center gap-2 hover:text-white transition"
                    onClick={() => setIsOpen(false)}
                  >
                    <Bell size={18} />
                    <span>Notifications</span>
                  </Link>

                  <div className="mt-4">
                    <UserButton />
                  </div>
                </SignedIn>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
