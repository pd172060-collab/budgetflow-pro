"use client";

import { useAppContext } from "@/app/providers/user-provider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BudgetRequestItem from "./budget-request-item";
import { RequestStatus } from "@/lib/types";
import type { BudgetRequest, User, BudgetType } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

type EnrichedBudgetRequest = BudgetRequest & { user: User; budgetType: BudgetType };

type BudgetRequestListProps = {
  requests: EnrichedBudgetRequest[];
  onUpdateRequestStatus: (
    requestId: string,
    status: RequestStatus,
    comments?: string
  ) => void;
};

export default function BudgetRequestList({
  requests,
  onUpdateRequestStatus,
}: BudgetRequestListProps) {
  const { user } = useAppContext();
  const tabs = [RequestStatus.Pending, RequestStatus.Approved, RequestStatus.Declined];

  if (!user) {
    return null;
  }

  const filteredRequests =
    user.role === "Requester"
      ? requests.filter((r) => r.userId === user.id)
      : requests;

  const requestsByStatus = (status: RequestStatus) =>
    filteredRequests.filter((req) => req.status === status);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Budget Requests</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={RequestStatus.Pending}>
          <TabsList className="grid w-full grid-cols-3">
            {tabs.map((tab) => (
              <TabsTrigger key={tab} value={tab}>
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((status) => (
            <TabsContent key={status} value={status}>
              <div className="space-y-4 pt-4">
                {requestsByStatus(status).length > 0 ? (
                  requestsByStatus(status).map((request) => (
                    <BudgetRequestItem
                      key={request.id}
                      request={request}
                      onUpdateRequestStatus={onUpdateRequestStatus}
                    />
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    No {status.toLowerCase()} requests.
                  </p>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
