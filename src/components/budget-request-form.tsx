"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { BudgetType } from "@/lib/types";

export const budgetRequestFormSchema = z.object({
  amount: z.coerce.number().positive("Amount must be positive."),
  budgetTypeId: z.string().min(1, "Budget type is required."),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters.")
    .max(500, "Description must be less than 500 characters."),
});

type BudgetRequestFormProps = {
  budgetTypes: BudgetType[];
  onSubmit: (values: z.infer<typeof budgetRequestFormSchema>) => void;
};

export function BudgetRequestForm({
  budgetTypes,
  onSubmit,
}: BudgetRequestFormProps) {
  const form = useForm<z.infer<typeof budgetRequestFormSchema>>({
    resolver: zodResolver(budgetRequestFormSchema),
    defaultValues: {
      amount: undefined,
      budgetTypeId: "",
      description: "",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Amount (₹)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="e.g., 500.00"
                  {...field}
                  value={field.value ?? ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="budgetTypeId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Budget Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a budget category" />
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
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Provide a brief description for the budget request..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          Submit Request
        </Button>
      </form>
    </Form>
  );
}
