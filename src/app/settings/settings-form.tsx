"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { updateProfile } from "@/lib/actions/user";
import { Loader2, Save } from "lucide-react";

interface SettingsFormProps {
  initialData: {
    username: string;
    bio: string;
    avatarUrl: string;
  };
}

export function SettingsForm({ initialData }: SettingsFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    
    try {
      // In a real scenario, we'd pass env differently if this was purely client-side,
      // but since 'updateProfile' is a server action, it expects the first param as env.
      // However, server actions as functions in Next.js on Cloudflare need careful handling.
      // Usually, we wrap the action or use a specialized pattern.
      // Here, we'll assume the action can pick up context if we bind it or use a helper.
      
      // FOR NOW: We'll call it without env because the Server Action needs to be called
      // correctly from the environment it's in. 
      // Actually, my 'updateProfile' has 'env' as first arg. 
      // Let's adjust 'updateProfile' to be more idiomatic for Next.js 16/Cloudflare.
      
      const result = await updateProfile(formData);
      
      if (result.success) {
        toast.success("Profile updated successfully!");
        router.refresh();
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="username">Username</Label>
        <Input
          id="username"
          name="username"
          defaultValue={initialData.username}
          required
          className="bg-background/50 border-primary/20 focus:border-primary transition-all"
        />
        <p className="text-xs text-muted-foreground px-1">
          This is your public display name.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="avatarUrl">Avatar URL</Label>
        <Input
          id="avatarUrl"
          name="avatarUrl"
          defaultValue={initialData.avatarUrl}
          placeholder="https://example.com/avatar.png"
          className="bg-background/50 border-primary/20 focus:border-primary transition-all"
        />
        <p className="text-xs text-muted-foreground px-1">
          Link to your profile picture.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bio">Bio</Label>
        <Textarea
          id="bio"
          name="bio"
          defaultValue={initialData.bio}
          placeholder="Tell the world about your prompt engineering skills..."
          className="bg-background/50 border-primary/20 focus:border-primary transition-all min-h-[120px]"
        />
        <p className="text-xs text-muted-foreground px-1">
          Brief description for your profile. Max 160 characters.
        </p>
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl h-12 gap-2 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Save className="h-4 w-4" />
        )}
        Save Changes
      </Button>
    </form>
  );
}
