import type { User, BudgetType, BudgetRequest } from "./types";
import { UserRole, RequestStatus } from "./types";
import { PlaceHolderImages } from "./placeholder-images";

export const users: User[] = [
  {
    id: "user-1",
    name: "Sarah (Requester)",
    role: UserRole.Requester,
    avatarUrl: PlaceHolderImages.find((p) => p.id === "user-avatar-1")!.imageUrl,
    password: "password123",
  },
  {
    id: "user-2",
    name: "David (Approver)",
    role: UserRole.Approver,
    avatarUrl: PlaceHolderImages.find((p) => p.id === "user-avatar-2")!.imageUrl,
    password: "password123",
  },
];

export const budgetTypes: BudgetType[] = [
  { id: "bt-1", name: "Marketing" },
  { id: "bt-2", name: "R&D" },
  { id: "bt-3", name: "Operations" },
  { id: "bt-4", name: "HR" },
];

export const initialBudgetRequests: BudgetRequest[] = [
  {
    id: "req-1",
    userId: "user-1",
    amount: 1500,
    budgetTypeId: "bt-1",
    description: "New social media campaign for Q3",
    status: RequestStatus.Pending,
    createdAt: new Date("2023-10-26T10:00:00Z"),
    updatedAt: new Date("2023-10-26T10:00:00Z"),
  },
  {
    id: "req-2",
    userId: "user-1",
    amount: 4500,
    budgetTypeId: "bt-2",
    description: "License for new design software for the team.",
    status: RequestStatus.Approved,
    createdAt: new Date("2023-10-25T14:30:00Z"),
    updatedAt: new Date("2023-10-25T16:00:00Z"),
    comments: "Approved. Please proceed with the purchase.",
  },
  {
    id: "req-3",
    userId: "user-1",
    amount: 800,
    budgetTypeId: "bt-3",
    description: "Office supplies and stationery.",
    status: RequestStatus.Declined,
    createdAt: new Date("2023-10-24T09:00:00Z"),
    updatedAt: new Date("2023-10-24T11:00:00Z"),
    comments: "Declined. Please use the existing stock.",
  },
  {
    id: "req-4",
    userId: "user-1",
    amount: 3200,
    budgetTypeId: "bt-4",
    description: "Team building event for the engineering department.",
    status: RequestStatus.Pending,
    createdAt: new Date("2023-10-27T11:00:00Z"),
    updatedAt: new Date("2023-10-27T11:00:00Z"),
  },
];
