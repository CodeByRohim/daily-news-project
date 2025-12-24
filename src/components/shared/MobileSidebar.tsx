"use client";

import Link from "next/link";
import { MoreHorizontalIcon, Newspaper } from "lucide-react";

import { CiHome } from "react-icons/ci";
import { FaServicestack } from "react-icons/fa";
import { usePathname } from "next/navigation";
import {
  MdRoundaboutRight,
  MdOutlineContactless,
  MdOutlinePrivacyTip,
} from "react-icons/md";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";

export function MobileSidebar({ isDarkMode, tooggleTheme }: any) {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `block w-full px-2 py-1.5 rounded-md ${
      pathname === path || pathname.startsWith(path + "/")
        ? "bg-muted font-medium"
        : "hover:bg-muted"
    }`;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon-sm" aria-label="Open menu">
          <MoreHorizontalIcon className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel className="font-extrabold">
          Go To Menu
        </DropdownMenuLabel>

        <DropdownMenuItem asChild>
          <div>
            <CiHome className="h-4 w-4" />
            <Link href="/" className={linkClass("/")}>
              Home
            </Link>
          </div>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <div>
            <Newspaper />
            <Link href="/news" className={linkClass("/news")}>
              News
            </Link>
          </div>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <div>
            <FaServicestack />
            <Link href="/services" className={linkClass("/services")}>
              Services
            </Link>
          </div>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <div>
            <MdRoundaboutRight />
            <Link href="/about" className={linkClass("/about")}>
              About
            </Link>
          </div>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <div>
            <MdOutlineContactless />
            <Link href="/contact" className={linkClass("/contact")}>
              Contact
            </Link>
          </div>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <div>
            <MdOutlinePrivacyTip />
            <Link href="/privacy" className={linkClass("/privacy-policy")}>
              Privacy Policy
            </Link>
          </div>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          {/* colour switcher and login button */}       
            <div className="flex justify-center">
              <div className="flex items-center space-x-3 ">
                <Label htmlFor="dark-mode">
                  {isDarkMode ? "Light Mode" : " Dark Mode"}
                </Label>
                <Switch id="dark-mode" onClick={tooggleTheme} />
              </div>
            </div>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <div className="flex justify-center">
            <Button size="sm" asChild>
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
