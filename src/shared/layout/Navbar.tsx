"use client";

import Link from "next/link";
import { Heart, User, ShoppingCart, Menu, LogOut, BookOpen, ShoppingBag, ChevronDown, LayoutDashboard } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { useCartStore } from "@/cart/cartStore";
import { Badge } from "@/shared/ui/badge";
import { ThemeToggle } from "@/shared/ui/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/ui/sheet";
import { useState } from "react";
import { useAuthStore } from "@/auth/authStore";
import { authService } from "@/auth/authService";
import { usePathname, useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";

export function Navbar() {
  const items = useCartStore((state) => state.items);
  const [isOpen, setIsOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const router = useRouter();
  const pathname = usePathname();
  const isFavoritesActive = pathname.startsWith("/favorites");
  const isCartActive = pathname.startsWith("/cart");

  const firstName = user?.name ? user.name.split(" ")[0] : null;

  const handleLogout = async () => {
    try {
      await authService.logout();
      router.push("/");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Courses", href: "/courses" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container flex h-20 items-center justify-between">
        {/* Mobile/Tablet Menu Trigger */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle className="text-left font-bold">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-4">
                {navLinks.map((item) => {
                  const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-lg font-medium transition-colors ${isActive ? "text-primary dark:text-primary" : "text-muted-foreground hover:text-primary"}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tighter">
            DNK<span className="text-primary/60">STORE</span>
          </span>
        </Link>

        {/* Desktop Nav (large screens) */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
            <Link
              key={item.name}
              href={item.href}
              className={`relative text-sm font-medium uppercase tracking-wide transition-colors ${isActive ? "text-primary dark:text-primary after:scale-x-100" : "text-muted-foreground hover:after:scale-x-100"} after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-indigo-500 after:transition-transform after:duration-300`}
            >
              {item.name}
            </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <ThemeToggle />

          <Link href="/favorites" className="hidden sm:flex">
            <Button
              variant="ghost"
              size="icon"
              className={`relative rounded-full transition-all ease-in-out hover:bg-store-primary hover:text-white active:scale-90 ${isFavoritesActive ? "bg-store-primary text-white" : ""}`}
            >
              <Heart className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="/cart">
            <Button
              variant="ghost"
              size="icon"
              className={`relative rounded-full transition-all ease-in-out hover:bg-store-primary hover:text-white active:scale-90 ${isCartActive ? "bg-store-primary text-white" : ""}`}
            >
              <ShoppingCart className="h-5 w-5" />
              {items.length > 0 && (
                <Badge
                  className="absolute -right-1 -top-1 h-5 w-5 justify-center rounded-full p-0"
                  variant="default"
                >
                  {items.length}
                </Badge>
              )}
            </Button>
          </Link>
          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 rounded-full border border-2 border-store-primary bg-white px-1 md:px-3 py-1 shadow-sm hover:shadow-md transition-all dark:bg-zinc-800 dark:border-store-primary h-auto hover:bg-white dark:hover:bg-zinc-800"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoUrl || ""} alt={user.name || "User"} />
                    <AvatarFallback>{user.name?.charAt(0).toUpperCase() || "U"}</AvatarFallback>
                  </Avatar>
                  <div className="hidden md:flex flex-col items-start">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {firstName || user.email}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">Customer</span>
                  </div>
                  <ChevronDown className="hidden md:block h-4 w-4 text-gray-400" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {user.role === 'ADMIN' && (
                  <>
                    <DropdownMenuItem onClick={() => router.push('/admin')} className="cursor-pointer">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      <span>Admin Dashboard</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                  </>
                )}
                <DropdownMenuItem onClick={() => router.push('/me/profile')} className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/me/courses')} className="cursor-pointer">
                  <BookOpen className="mr-2 h-4 w-4" />
                  <span>My Courses</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/me/orders')} className="cursor-pointer">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  <span>My Purchases</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600 focus:text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login">
              <Button variant="default" className="transition-all ease-in-out hover:bg-store-primary hover:text-white active:scale-90 hover:scale-110">
                Login
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
