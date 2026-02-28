"use client";

import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { users } from "@/lib/data";
import type { User } from "@/lib/types";

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  availableUsers: User[];
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!currentUser && pathname !== "/login") {
      router.push("/login");
    }
    if (currentUser && pathname === "/login") {
      router.push("/");
    }
  }, [currentUser, pathname, router]);

  const value = useMemo(
    () => ({
      user: currentUser,
      setUser: setCurrentUser,
      availableUsers: users,
    }),
    [currentUser]
  );

  return (
    <UserContext.Provider value={value}>{children}</UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
