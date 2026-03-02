"use client";

import { LayoutDashboard, ShoppingBag, Users, FolderTree, ShoppingCart, Ticket, MessageSquare, Settings, Bell, Search, ChevronDown, LogOut, Menu, Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { ThemeToggle } from "@/shared/ui/theme-toggle";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/shared/ui/sheet";
import { useAuthStore } from "@/auth/authStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { authService } from "@/auth/authService";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

function SidebarContent() {
  const router = useRouter();

  const handleLogout = async () => {
    await authService.logout();
    router.push("/admin/login");
  };

  return (
    <>
      <div className="flex h-20 items-center px-6 border-b border-gray-800 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
            D
          </div>
          <span className="text-xl font-bold text-white">DNK STORE</span>
        </div>
      </div>

      <nav className="mt-6 px-4 space-y-1 overflow-y-auto max-h-[calc(100vh-5rem)]">
        <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu</p>
        <Link href="/admin">
          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </div>
        </Link>
        <Link href="/admin/customers">
          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
            <Users className="h-5 w-5" />
            Customers
          </div>
        </Link>
        <Link href="/admin/categories">
          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
            <FolderTree className="h-5 w-5" />
            Category
          </div>
        </Link>
        <Link href="/admin/products">
          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
            <ShoppingBag className="h-5 w-5" />
            Products
          </div>
        </Link>
        <Link href="/admin/orders">
          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
            <ShoppingCart className="h-5 w-5" />
            Orders
          </div>
        </Link>
        <Link href="/admin/coupons">
          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
            <Ticket className="h-5 w-5" />
            Coupons
          </div>
        </Link>
        <Link href="/admin/messages">
          <div className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-5 w-5" />
              Message
            </div>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white">3</span>
          </div>
        </Link>
        <Link href="/admin/settings">
          <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
            <Settings className="h-5 w-5" />
            Settings
          </div>
        </Link>

        <div className="pt-4 mt-4 border-t border-gray-800 dark:border-gray-700">
          <div 
            onClick={handleLogout} 
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleLogout();
              }
            }}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </div>
        </div>
      </nav>
    </>
  )
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setIsAuthorized(false);
        setIsLoading(false);
        router.push("/admin/login");
        return;
      }
      try {
        if (!isAuthenticated || user?.email !== firebaseUser.email) {
          await authService.syncWithBackend(firebaseUser);
        }
        const currentUser = useAuthStore.getState().user;
        if (currentUser?.role !== "ADMIN") {
          await authService.logout();
          setIsAuthorized(false);
          setIsLoading(false);
          router.push("/admin/login");
          return;
        }
        setIsAuthorized(true);
      } catch {
        setIsAuthorized(false);
        router.push("/admin/login");
      } finally {
        setIsLoading(false);
      }
    });

    return () => unsubscribe();
  }, [isAuthenticated, router, user?.email]);

  if (isLoading || !isAuthorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-zinc-950">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-zinc-950">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed left-0 top-0 z-40 h-screen w-64 bg-zinc-900 dark:bg-black text-white border-r border-gray-800">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64 flex flex-1 flex-col w-full transition-all duration-300 ease-in-out">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between bg-white dark:bg-zinc-900 px-4 sm:px-8 shadow-sm border-b dark:border-zinc-800">
          <div className="flex items-center gap-4">
             {/* Mobile Sidebar Trigger */}
             <Sheet>
               <SheetTrigger asChild>
                 <Button variant="ghost" size="icon" className="lg:hidden">
                   <Menu className="h-6 w-6" />
                 </Button>
               </SheetTrigger>
               <SheetContent side="left" className="w-64 bg-zinc-900 p-0 text-white border-r-gray-800">
                 <SheetHeader>
                   <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                 </SheetHeader>
                 <SidebarContent />
               </SheetContent>
             </Sheet>

            <div className="hidden sm:block w-64 md:w-96">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input 
                  placeholder="Search anything..." 
                  className="h-10 w-full rounded-full border-gray-200 bg-gray-50 pl-10 focus-visible:ring-blue-500 dark:bg-zinc-800 dark:border-zinc-700 dark:text-white dark:placeholder:text-gray-500"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="relative text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-zinc-900" />
            </Button>
            
            <div className="flex items-center gap-3 rounded-full border border-gray-100 bg-white p-1 pr-4 shadow-sm hover:shadow-md transition-shadow dark:bg-zinc-800 dark:border-zinc-700">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user?.photoUrl || "https://github.com/shadcn.png"} />
                <AvatarFallback>{user?.name?.charAt(0) || "U"}</AvatarFallback>
              </Avatar>
              <div className="hidden md:flex flex-col">
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name || "User"}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{user?.role || "Role"}</span>
              </div>
              <ChevronDown className="hidden md:block h-4 w-4 text-gray-400" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
