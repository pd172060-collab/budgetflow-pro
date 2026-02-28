"use client";

import React, { createContext, useContext, useState, useMemo } from "react";
import { users } from "@/lib/data";
import type { User } from "@/lib/types";

interface UserContextType {
  user: User;
  setUser: (user: User) => void;
  availableUsers: User[];
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User>(users[0]);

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
