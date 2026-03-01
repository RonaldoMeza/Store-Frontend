"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { useAuthStore } from "@/auth/authStore";
import { userService } from "@/services/userService";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Separator } from "@/shared/ui/separator";
import { toast } from "sonner";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  photoUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || "",
      photoUrl: user?.photoUrl || "",
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    try {
      await userService.updateProfile(data.name, data.photoUrl);
      toast.success("Perfil actualizado correctamente.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "No se pudo actualizar el perfil.";
      toast.error(message);
      setError("root", { message });
    }
  };

  if (!user) {
    return <div className="container py-20 text-center">Please login to view this page.</div>;
  }

  return (
    <div className="container max-w-2xl py-20">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="text-muted-foreground">Manage your personal information.</p>
        </div>
        <Separator />
        
        <div className="flex items-center gap-6">
          <Avatar className="h-24 w-24 border-2 border-border">
             <AvatarImage src={user.photoUrl || ""} alt={user.name} />
             <AvatarFallback className="text-2xl">{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <p className="mt-1 text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary w-fit font-medium">
                {user.role}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Display Name
            </label>
            <Input
              id="name"
              placeholder="Your name"
              {...register("name")}
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="photoUrl" className="text-sm font-medium">
              Avatar URL
            </label>
            <Input
              id="photoUrl"
              placeholder="https://example.com/avatar.jpg"
              {...register("photoUrl")}
              className={errors.photoUrl ? "border-red-500" : ""}
            />
            <p className="text-xs text-muted-foreground">
              Paste a direct link to an image (e.g. from Google Photos or Imgur).
            </p>
            {errors.photoUrl && (
              <p className="text-xs text-red-500">{errors.photoUrl.message}</p>
            )}
          </div>

          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
