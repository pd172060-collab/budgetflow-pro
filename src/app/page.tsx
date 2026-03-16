"use client";

import { useMemo } from "react";
import { RequestStatus, UserRole } from "@/lib/types";
import type { BudgetRequest, User, BudgetType } from "@/lib/types";
import { useAppContext } from "@/app/providers/user-provider";
import { Header } from "@/components/header";
import { SummaryCard } from "@/components/summary-card";
import BudgetRequestList from "@/components/budget-request-list";
import { Hourglass, CheckCircle2, XCircle, Tag } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type EnrichedBudgetRequest = BudgetRequest & { user: User; budgetType: BudgetType };

export default function DashboardPage() {
  const {
    user,
    requests,
    budgetTypes,
    addRequest,
    updateRequestStatus,
    availableUsers,
  } = useAppContext();

  const summary = useMemo(() => {
    const relevantRequests =
      user?.role === UserRole.Requester
        ? requests.filter((req) => req.userId === user.id)
        : requests;

    return relevantRequests.reduce(
      (acc, req) => {
        if (req.status === RequestStatus.Pending) acc.pending++;
        if (req.status === RequestStatus.Approved) acc.approved++;
        if (req.status === RequestStatus.Declined) acc.declined++;
        return acc;
      },
      { pending: 0, approved: 0, declined: 0 }
    );
  }, [requests, user]);

  const breakdownByType = useMemo(() => {
    const typesToDisplay =
      user?.role === UserRole.Requester && user.departmentId
        ? budgetTypes.filter((bt) => bt.id === user.departmentId)
        : budgetTypes;

    return typesToDisplay.map((type) => {
      const requestsForType = requests.filter(
        (req) => req.budgetTypeId === type.id
      );
      const approvedAmount = requestsForType
        .filter((req) => req.status === RequestStatus.Approved)
        .reduce((sum, req) => sum + req.amount, 0);
      const pendingAmount = requestsForType
        .filter((req) => req.status === RequestStatus.Pending)
        .reduce((sum, req) => sum + req.amount, 0);
      return {
        ...type,
        approvedAmount,
        pendingAmount,
      };
    });
  }, [requests, budgetTypes, user]);

  const enrichedRequests = useMemo(() => {
    return requests
      .map((req) => {
        const user = availableUsers.find((u) => u.id === req.userId);
        const budgetType = budgetTypes.find(
          (bt) => bt.id === req.budgetTypeId
        );
        if (!user || !budgetType) {
          return null;
        }
        return {
          ...req,
          user,
          budgetType,
        };
      })
      .filter((req): req is EnrichedBudgetRequest => req !== null)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }, [requests, budgetTypes, availableUsers]);

  const userBudgetTypes = useMemo(() => {
    if (user?.role === UserRole.Requester && user.departmentId) {
      return budgetTypes.filter((bt) => bt.id === user.departmentId);
    }
    // Approvers and Admins can create requests for any department
    return budgetTypes;
  }, [user, budgetTypes]);

  if (!user) {
    return (
      <div className="flex flex-col h-screen bg-background">
        <header className="bg-card border-b p-4 flex justify-between items-center sticky top-0 z-10">
          <Skeleton className="h-8 w-40" />
          <div className="flex items-center gap-4">
            <Skeleton className="h-10 w-28" />
            <Skeleton className="h-10 w-10 rounded-full" />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8">
          <section>
            <Skeleton className="h-10 w-64 mb-4" />
            <div className="grid gap-4 md:grid-cols-3">
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
            </div>
          </section>
          <section>
            <Skeleton className="h-8 w-56 mb-4" />
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
            </div>
          </section>
          <section>
            <Skeleton className="h-96" />
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header budgetTypes={userBudgetTypes} onAddRequest={addRequest} />
      <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8">
        <section>
          <h2 className="text-3xl font-headline font-bold mb-4">Dashboard</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <SummaryCard
              title="Pending Requests"
              value={summary.pending}
              icon={Hourglass}
              className="text-chart-4"
            />
            <SummaryCard
              title="Approved Requests"
              value={summary.approved}
              icon={CheckCircle2}
              className="text-chart-2"
            />
            <SummaryCard
              title="Declined Requests"
              value={summary.declined}
              icon={XCircle}
              className="text-destructive"
            />
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-headline font-bold mb-4">
            Breakdown by Category
          </h3>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {breakdownByType.map((item) => (
              <Card key={item.id}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {item.name}
                  </CardTitle>
                  <Tag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 mr-2 text-chart-2" />
                    <span className="text-sm">Approved: </span>
                    <span className="font-semibold ml-auto">
                      ₹{item.approvedAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Hourglass className="h-4 w-4 mr-2 text-chart-4" />
                    <span className="text-sm">Pending: </span>
                    <span className="font-semibold ml-auto">
                      ₹{item.pendingAmount.toLocaleString()}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <BudgetRequestList
            requests={enrichedRequests}
            onUpdateRequestStatus={updateRequestStatus}
          />
        </section>
      </main>
    </div>
  );
}
