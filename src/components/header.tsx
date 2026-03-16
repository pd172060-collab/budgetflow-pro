"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/app/providers/user-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BudgetRequestForm } from "./budget-request-form";
import type { budgetRequestFormSchema } from "./budget-request-form";
import type { BudgetType } from "@/lib/types";
import { UserRole } from "@/lib/types";
import { PlusCircle, LogOut, Users } from "lucide-react";
import type { z } from "zod";
import { ThemeToggle } from "./theme-toggle";

type HeaderProps = {
  budgetTypes: BudgetType[];
  onAddRequest: (data: z.infer<typeof budgetRequestFormSchema>) => void;
};

export function Header({ budgetTypes, onAddRequest }: HeaderProps) {
  const { user, setUser } = useAppContext();
  const [isFormOpen, setFormOpen] = useState(false);
  const router = useRouter();

  const handleFormSubmit = (data: z.infer<typeof budgetRequestFormSchema>) => {
    onAddRequest(data);
    setFormOpen(false);
  };

  if (!user) {
    return null;
  }

  return (
    <header className="bg-card border-b p-4 flex justify-between items-center sticky top-0 z-10">
      <h1 className="text-xl md:text-2xl font-headline font-bold text-primary">
        BudgetFlow Pro
      </h1>
      <div className="flex items-center gap-4">
        <Dialog open={isFormOpen} onOpenChange={setFormOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Request
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create Budget Request</DialogTitle>
              <DialogDescription>
                Fill out the form below to submit a new budget request.
              </DialogDescription>
            </DialogHeader>
            <BudgetRequestForm
              budgetTypes={budgetTypes}
              onSubmit={handleFormSubmit}
            />
          </DialogContent>
        </Dialog>

        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10 border-2 border-primary/50">
                <AvatarImage
                  src={user.avatarUrl}
                  alt={user.name}
                  data-ai-hint="person portrait"
                />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user.name}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user.role}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {user.role === UserRole.Admin && (
              <DropdownMenuItem onSelect={() => router.push("/admin/users")}>
                <Users className="mr-2 h-4 w-4" />
                <span>Manage Users</span>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onSelect={() => setUser(null)}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
