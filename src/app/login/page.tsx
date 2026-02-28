"use client";

import { useRouter } from "next/navigation";
import { useUser } from "@/app/providers/user-provider";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { User } from "@/lib/types";

export default function LoginPage() {
  const { availableUsers, setUser } = useUser();
  const router = useRouter();

  const handleLogin = (user: User) => {
    setUser(user);
    router.push("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="w-full max-w-md space-y-8 p-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold font-headline text-primary">
            BudgetFlow Pro
          </h1>
          <p className="text-muted-foreground pt-2">
            Please select a user to continue
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Select User Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {availableUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent hover:shadow-sm cursor-pointer transition-all"
                onClick={() => handleLogin(user)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin(user)}
                tabIndex={0}
                role="button"
              >
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.role}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <span>Log In</span>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
