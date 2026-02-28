"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { SpinnerGap, SignOut } from "@phosphor-icons/react";

export default function Home() {
  const user = useQuery(api.auth.getCurrentUser);
  const router = useRouter();

  // Loading
  if (user === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <SpinnerGap className="size-6 animate-spin text-muted-foreground" weight="bold" />
      </div>
    );
  }

  // Not signed in
  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-semibold tracking-tight">
          project-one for wraith hackathon
        </h1>
        <Button asChild>
          <Link href="/sign-in">Sign in</Link>
        </Button>
      </div>
    );
  }

  // Signed in
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-semibold tracking-tight">
        project-one for wraith hackathon
      </h1>
      <p className="text-muted-foreground">
        Signed in as {user.email}
      </p>
      <Button
        variant="outline"
        onClick={async () => {
          await authClient.signOut();
          router.push("/sign-in");
        }}
      >
        <SignOut weight="bold" />
        Sign out
      </Button>
    </div>
  );
}
