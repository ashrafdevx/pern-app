import NavbarClient from "./NavbarClient";
import { syncUser } from "@/actions/user.actions";
export default async function Navbar() {
  const user = await syncUser();
  // console.log("user", user);
  return (
    <nav className="sticky top-0 z-50 w-full h-14 bg-white dark:bg-black border-b  border-neutral-300 dark:border-gray-700 px-6">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
        {/* Left: Logo */}
        <div className="dark:text-white font-semibold text-black  text-lg tracking-wide">
          Socially
        </div>

        <NavbarClient />
      </div>
    </nav>
  );
}
