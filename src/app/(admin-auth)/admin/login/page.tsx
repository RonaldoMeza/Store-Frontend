"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Lock, User, ArrowLeft, Loader2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/shared/ui/card";
import Link from "next/link";
import { authService } from "@/auth/authService";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const user = await authService.login(email, password);
      
      if (user.role !== 'ADMIN') {
        await authService.logout();
        toast.error("Access denied: You do not have administrator privileges.");
        setIsLoading(false);
        return;
      }

      router.push("/admin");
    } catch (err: unknown) {
      console.error(err);
      // Use the helper from authService if available or fallback
      const message = authService.formatAuthError ? authService.formatAuthError(err) : "Login failed";
      toast.error(message);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-zinc-950 p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="absolute top-4 left-4 md:top-8 md:left-8 z-10">
        <Link href="/" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Store
        </Link>
      </div>

      <Card className="w-full max-w-md border-none shadow-2xl dark:bg-zinc-900/80 dark:border dark:border-zinc-800 backdrop-blur-md z-10">
        <CardHeader className="space-y-1 flex flex-col items-center text-center pb-2">
          <div className="h-12 w-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-600/20 transform rotate-3 hover:rotate-0 transition-transform duration-300">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Admin Portal
          </CardTitle>
          <CardDescription className="text-gray-500 dark:text-gray-400">
            Enter your secure credentials to access the dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <div className="relative group">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                <Input 
                  type="email" 
                  placeholder="admin@dnkstore.com" 
                  className="pl-10 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 dark:bg-zinc-800/50 dark:border-zinc-700 dark:text-white dark:focus:border-blue-500 transition-all"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="relative group">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                <Input 
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••" 
                  className="pl-10 pr-10 bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-blue-500 dark:bg-zinc-800/50 dark:border-zinc-700 dark:text-white dark:focus:border-blue-500 transition-all"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center border-t border-gray-100 dark:border-zinc-800 pt-6">
          <p className="text-xs text-center text-gray-500 dark:text-gray-400 max-w-xs">
            Authorized personnel only. All activities are monitored and logged for security purposes.
            <br />
            <span className="opacity-50 mt-2 block">© 2026 DNK Store Systems</span>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
