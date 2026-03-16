"use client";

import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { initialUsers, initialBudgetRequests, budgetTypes } from "@/lib/data";
import type { User, BudgetRequest, BudgetType } from "@/lib/types";
import { RequestStatus, UserRole } from "@/lib/types";
import type { z } from "zod";
import type { budgetRequestFormSchema } from "@/components/budget-request-form";

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  availableUsers: User[];
  requests: BudgetRequest[];
  budgetTypes: BudgetType[];
  addRequest: (data: z.infer<typeof budgetRequestFormSchema>) => void;
  updateRequestStatus: (
    requestId: string,
    status: RequestStatus,
    comments?: string
  ) => void;
  updateUserRole: (userId: string, role: UserRole) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [requests, setRequests] =
    useState<BudgetRequest[]>(initialBudgetRequests);
  const [availableUsers, setAvailableUsers] = useState<User[]>(initialUsers);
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

  const addRequest = (data: z.infer<typeof budgetRequestFormSchema>) => {
    if (!currentUser) return;
    const newRequest: BudgetRequest = {
      id: `req-${Date.now()}`,
      userId: currentUser.id,
      ...data,
      status: RequestStatus.Pending,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setRequests((prev) => [newRequest, ...prev]);
  };

  const updateRequestStatus = (
    requestId: string,
    status: RequestStatus,
    comments?: string
  ) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId
          ? { ...req, status, comments, updatedAt: new Date() }
          : req
      )
    );
  };

  const updateUserRole = (userId: string, role: UserRole) => {
    setAvailableUsers((prev) =>
      prev.map((user) => (user.id === userId ? { ...user, role } : user))
    );
  };

  const value = useMemo(
    () => ({
      user: currentUser,
      setUser: setCurrentUser,
      availableUsers,
      requests,
      budgetTypes,
      addRequest,
      updateRequestStatus,
      updateUserRole,
    }),
    [currentUser, requests, availableUsers]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
