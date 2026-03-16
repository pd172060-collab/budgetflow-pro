"use client";

import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { initialUsers, initialBudgetRequests, budgetTypes } from "@/lib/data";
import type { User, BudgetRequest, BudgetType } from "@/lib/types";
import { RequestStatus, UserRole } from "@/lib/types";
import type { z } from "zod";
import type { budgetRequestFormSchema } from "@/components/budget-request-form";
import { useToast } from "@/hooks/use-toast";

interface AddUserData {
  name: string;
  email: string;
  role: UserRole;
  departmentId?: string;
}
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
  addUser: (data: AddUserData) => void;
  removeUser: (userId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [requests, setRequests] =
    useState<BudgetRequest[]>(initialBudgetRequests);
  const [availableUsers, setAvailableUsers] = useState<User[]>(initialUsers);
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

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

  const addUser = useCallback(
    (data: AddUserData) => {
      if (!currentUser || currentUser.role !== UserRole.Admin) return;

      const newUser: User = {
        id: `user-${Date.now()}`,
        name: data.name,
        email: data.email,
        role: data.role,
        departmentId:
          data.role === UserRole.Requester ? data.departmentId : undefined,
        avatarUrl: `https://picsum.photos/seed/${data.name.replace(
          /\s/g,
          ""
        )}/200/200`,
        password: "password123",
      };
      setAvailableUsers((prev) => [...prev, newUser]);
    },
    [currentUser]
  );

  const removeUser = useCallback(
    (userId: string) => {
      if (!currentUser || currentUser.role !== UserRole.Admin) return;
      if (userId === currentUser.id) {
        toast({
          variant: "destructive",
          title: "Action Forbidden",
          description: "You cannot remove yourself.",
        });
        return;
      }
      setAvailableUsers((prev) => prev.filter((user) => user.id !== userId));
      toast({
        title: "User Removed",
        description: "The user has been successfully removed.",
      });
    },
    [currentUser, toast]
  );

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
      addUser,
      removeUser,
    }),
    [currentUser, requests, availableUsers, addUser, removeUser]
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
