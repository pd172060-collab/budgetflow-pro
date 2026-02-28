"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { RequestStatus, UserRole } from "@/lib/types";
import type { BudgetRequest, User, BudgetType } from "@/lib/types";
import { useAppContext } from "@/app/providers/user-provider";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

type EnrichedBudgetRequest = BudgetRequest & { user: User; budgetType: BudgetType };

type BudgetRequestItemProps = {
  request: EnrichedBudgetRequest;
  onUpdateRequestStatus: (
    requestId: string,
    status: RequestStatus,
    comments?: string
  ) => void;
};

export default function BudgetRequestItem({
  request,
  onUpdateRequestStatus,
}: BudgetRequestItemProps) {
  const { user } = useAppContext();
  const [comments, setComments] = useState("");
  const [isCommenting, setIsCommenting] = useState<RequestStatus | null>(null);

  if (!user) {
    return null;
  }

  const canApprove =
    user.role === UserRole.Approver && request.status === RequestStatus.Pending;

  const handleStatusUpdate = (status: RequestStatus) => {
    onUpdateRequestStatus(request.id, status, comments);
    setIsCommenting(null);
    setComments("");
  };

  const handleActionClick = (status: RequestStatus) => {
    if (isCommenting === status) {
      handleStatusUpdate(status);
    } else {
      setIsCommenting(status);
    }
  };

  return (
    <Card className="transition-all hover:shadow-md">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">
              ₹{request.amount.toLocaleString()}
            </CardTitle>
            <CardDescription>For {request.budgetType.name}</CardDescription>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "capitalize transition-colors duration-300",
              request.status === RequestStatus.Pending &&
                "border-chart-4/50 text-chart-4",
              request.status === RequestStatus.Approved &&
                "border-chart-2/50 text-chart-2",
              request.status === RequestStatus.Declined &&
                "border-destructive/50 text-destructive"
            )}
          >
            {request.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Avatar className="h-6 w-6">
            <AvatarImage src={request.user.avatarUrl} alt={request.user.name} />
            <AvatarFallback>{request.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span>{request.user.name}</span>
          <span>&middot;</span>
          <span>{format(request.createdAt, "MMM d, yyyy")}</span>
        </div>
        <p className="text-sm">{request.description}</p>
        {request.comments && (
          <p className="text-sm text-muted-foreground border-l-2 pl-2 italic">
            "{request.comments}"
          </p>
        )}
      </CardContent>
      {canApprove && (
        <CardFooter className="flex flex-col items-stretch gap-2 pt-4">
          {isCommenting && (
            <div className="space-y-2 animate-accordion-down">
              <Textarea
                placeholder={`Add optional comments for ${
                  isCommenting === RequestStatus.Approved ? "approval" : "rejection"
                }...`}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
              />
            </div>
          )}
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleActionClick(RequestStatus.Declined)}
            >
              <X className="mr-1 h-4 w-4" />{" "}
              {isCommenting === RequestStatus.Declined
                ? "Confirm Decline"
                : "Decline"}
            </Button>
            <Button
              size="sm"
              onClick={() => handleActionClick(RequestStatus.Approved)}
            >
              <Check className="mr-1 h-4 w-4" />{" "}
              {isCommenting === RequestStatus.Approved
                ? "Confirm Approve"
                : "Approve"}
            </Button>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
