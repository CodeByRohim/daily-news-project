"use client";
import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useContext } from "react";
import { ThemeContext } from "@/context/themeContext";
import { MobileSidebar } from "./MobileSidebar";

const Navbar = () => {
  const isMobile = useIsMobile();
  const pathname = usePathname();

  const { isDarkMode, tooggleTheme }: any = useContext(ThemeContext);

  const services = [
    {
      title: "Web Development",
      description: "Build modern and responsive websites.",
      href: "/services/web",
      // icon: CircleIcon,
    },
    {
      title: "Mobile Development",
      description: "Create mobile applications for iOS and Android.",
      href: "/services/mobile",
      // icon: CircleHelpIcon,
    },
    {
      title: "Seo",
      description: "Improve your website's visibility on search engines.",
      href: "/services/seo",
    },
    {
      title: "Web / App Optimization",
      description:
        "Optimize your website or application for better performance.",
      href: "/services/optimization",
      // icon: CircleCheckIcon,
    },
    {
      title: "Business Consulting",
      // description: "Get expert advice to grow your business.",
      href: "/services/consulting",
      // icon: CircleCheckIcon,
    },
  ];

  return (
    <header className="bg-white dark:bg-gray-900 py-4 shadow-md">
      <nav className="navbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* logo */}
        <div className="logo text-xl font-bold">
          <Link
            href="/"
            className="text-gray-900 dark:text-white hover:text-blue-600"
          >
            Daily News
          </Link>
        </div>

        {/* navigation links */}
        <NavigationMenu viewport={isMobile} className="hidden md:block">
          <NavigationMenuList className="flex-wrap">
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={cn(
                  navigationMenuTriggerStyle(),
                  pathname === "/news" || pathname.startsWith("/news/")
                    ? "active"
                    : ""
                )}
              >
                <Link href="/news">News</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  navigationMenuTriggerStyle(),
                  (pathname === "/services" || pathname.startsWith("/services/"))
                    ? "active"
                    : ""
                )}
              >
                Service
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[300px] gap-4">
                  <li>
                    {services.map((service) => (
                      <NavigationMenuLink asChild key={service.title}>
                        <Link href={service.href}>
                          <div className="font-medium">{service.title}</div>
                          <div className="text-muted-foreground">
                            {service.description}
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={cn(
                  navigationMenuTriggerStyle(),
                  pathname === "/about" || pathname.startsWith("/about/")
                    ? "active"
                    : ""
                )}
              >
                <Link href="/about">About</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={cn(
                  navigationMenuTriggerStyle(),
                  (pathname === "/contact" || pathname.startsWith("/contact/"))
                    ? "active"
                    : ""
                )}
              >
                <Link href="/contact">Contact</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* colour switcher and login button */}
        <div className="hidden md:flex items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Label htmlFor="dark-mode">
              {isDarkMode ? "Light Mode" : " Dark Mode"}
            </Label>
            <Switch id="dark-mode"  onClick={tooggleTheme}/>
          </div>
          <div>
            <Button size="sm" asChild>
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>

        {/* mobile menu button */}
        <div className="md:hidden">       
            {/* <Menu /> */}
            <MobileSidebar isDarkMode={isDarkMode} tooggleTheme={tooggleTheme} />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
