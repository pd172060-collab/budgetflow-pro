'use client';

import { useAppContext } from '@/app/providers/user-provider';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { UserRole } from '@/lib/types';
import { Header } from '@/components/header';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { budgetRequestFormSchema } from '@/components/budget-request-form';
import type { z } from 'zod';

export default function UserManagementPage() {
  const { user, availableUsers, budgetTypes, addRequest, updateUserRole } = useAppContext();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== UserRole.Admin) {
      router.push('/');
    }
  }, [user, router]);

  const onAddRequest = (data: z.infer<typeof budgetRequestFormSchema>) => {
    addRequest(data);
  };

  if (!user || user.role !== UserRole.Admin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Redirecting...</p>
      </div>
    );
  }

  const handleRoleChange = (userId: string, newRole: UserRole) => {
    if (updateUserRole) {
      updateUserRole(userId, newRole);
    }
  };
  
  const userBudgetTypes = budgetTypes;

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header budgetTypes={userBudgetTypes} onAddRequest={onAddRequest} />
      <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8">
        <h1 className="text-3xl font-headline font-bold">User Management</h1>
        <Card>
          <CardHeader>
            <CardTitle>All Users</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {availableUsers.map((u) => (
              <div key={u.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent transition-colors">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={u.avatarUrl} alt={u.name} />
                    <AvatarFallback>{u.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{u.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {u.role === UserRole.Requester && u.departmentId ? budgetTypes.find(b => b.id === u.departmentId)?.name : u.role}
                    </p>
                  </div>
                </div>
                <div className="w-48">
                  <Select
                    value={u.role}
                    onValueChange={(newRole) => handleRoleChange(u.id, newRole as UserRole)}
                    disabled={u.id === user.id}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(UserRole).map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
