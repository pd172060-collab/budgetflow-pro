"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/app/providers/user-provider";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { User } from "@/lib/types";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const { availableUsers, setUser } = useAppContext();
  const router = useRouter();
  const { toast } = useToast();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!selectedUser) return;

    // In a real app, you'd have more secure password handling.
    if (password === selectedUser.password) {
      setUser(selectedUser);
      router.push("/");
    } else {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Incorrect password. Please try again.",
      });
      setPassword("");
    }
  };

  const handleUserSelect = (user: User) => {
    setSelectedUser(user);
    setPassword("");
  };

  const handleBack = () => {
    setSelectedUser(null);
    setPassword("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="w-full max-w-md space-y-8 p-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold font-headline text-primary">
            BudgetFlow Pro
          </h1>
          <p className="text-muted-foreground pt-2">
            {selectedUser
              ? `Logging in as ${selectedUser.name.split(" ")[0]}`
              : "Please select a user to continue"}
          </p>
        </div>
        <Card>
          {!selectedUser ? (
            <>
              <CardHeader>
                <CardTitle>Select User Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {availableUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent hover:shadow-sm cursor-pointer transition-all"
                    onClick={() => handleUserSelect(user)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleUserSelect(user)
                    }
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
                        <p className="text-sm text-muted-foreground">
                          {user.role}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <span>Select</span>
                    </Button>
                  </div>
                ))}
              </CardContent>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin();
              }}
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleBack}
                    type="button"
                    className="h-8 w-8"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Back to user selection</span>
                  </Button>
                  <CardTitle>Enter Password</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage
                      src={selectedUser.avatarUrl}
                      alt={selectedUser.name}
                    />
                    <AvatarFallback>
                      {selectedUser.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-lg">{selectedUser.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {selectedUser.role}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    autoFocus
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full">
                  Log In
                </Button>
              </CardFooter>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
