'use client';

import { useAppContext } from '@/app/providers/user-provider';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { type User, UserRole } from '@/lib/types';
import { Header } from '@/components/header';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { budgetRequestFormSchema } from '@/components/budget-request-form';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { PlusCircle, Trash2 } from 'lucide-react';

const addUserFormSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters.'),
    email: z
      .string()
      .email('Invalid email address.')
      .refine((val) => val.endsWith('@gmail.com'), {
        message: 'Email must be a Gmail address.',
      }),
    role: z.nativeEnum(UserRole),
    departmentId: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.role === UserRole.Requester) {
        return !!data.departmentId && data.departmentId.length > 0;
      }
      return true;
    },
    {
      message: 'Department is required for Requesters.',
      path: ['departmentId'],
    }
  );

export default function UserManagementPage() {
  const {
    user,
    availableUsers,
    budgetTypes,
    addRequest,
    updateUserRole,
    addUser,
    removeUser,
  } = useAppContext();
  const router = useRouter();
  const [isAddUserOpen, setAddUserOpen] = useState(false);
  const [userToRemove, setUserToRemove] = useState<User | null>(null);

  const form = useForm<z.infer<typeof addUserFormSchema>>({
    resolver: zodResolver(addUserFormSchema),
    defaultValues: {
      name: '',
      email: '',
      role: UserRole.Requester,
      departmentId: '',
    },
  });
  const watchRole = form.watch('role');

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

  const handleRemoveUser = () => {
    if (userToRemove) {
      removeUser(userToRemove.id);
      setUserToRemove(null);
    }
  };

  const handleAddUser = (values: z.infer<typeof addUserFormSchema>) => {
    addUser(values);
    setAddUserOpen(false);
    form.reset();
  };

  const userBudgetTypes = budgetTypes;

  return (
    <>
      <div className="flex flex-col h-screen bg-background">
        <Header budgetTypes={userBudgetTypes} onAddRequest={onAddRequest} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-headline font-bold">
              User Management
            </h1>
            <Dialog open={isAddUserOpen} onOpenChange={setAddUserOpen}>
              <DialogTrigger asChild>
                <Button>
                  <PlusCircle className="mr-2 h-4 w-4" /> Add User
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New User</DialogTitle>
                  <DialogDescription>
                    Invite a new user via their Gmail. The password will be set
                    to a default value.
                  </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(handleAddUser)}
                    className="space-y-4"
                  >
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Jane Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gmail Address</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., jane.doe@gmail.com"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="role"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Role</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a role" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {Object.values(UserRole).map((role) => (
                                <SelectItem key={role} value={role}>
                                  {role}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {watchRole === UserRole.Requester && (
                      <FormField
                        control={form.control}
                        name="departmentId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Department</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a department" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {budgetTypes.map((type) => (
                                  <SelectItem key={type.id} value={type.id}>
                                    {type.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                    <Button type="submit" className="w-full">
                      Add User
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>All Users</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {availableUsers.map((u) => (
                <div
                  key={u.id}
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={u.avatarUrl} alt={u.name} />
                      <AvatarFallback>{u.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{u.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {u.role === UserRole.Requester && u.departmentId
                          ? budgetTypes.find((b) => b.id === u.departmentId)
                              ?.name
                          : u.role}
                      </p>
                      <p className="text-xs text-muted-foreground">{u.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-48">
                      <Select
                        value={u.role}
                        onValueChange={(newRole) =>
                          handleRoleChange(u.id, newRole as UserRole)
                        }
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
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setUserToRemove(u)}
                      disabled={u.id === user.id}
                      title={
                        u.id === user.id
                          ? 'You cannot remove yourself'
                          : `Remove ${u.name}`
                      }
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </main>
      </div>
      <AlertDialog
        open={!!userToRemove}
        onOpenChange={() => setUserToRemove(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              user account for {userToRemove?.name}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive hover:bg-destructive/90"
              onClick={handleRemoveUser}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
