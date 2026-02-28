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
  { id: "bt-1", name: "Elec" },
  { id: "bt-2", name: "Mech" },
  { id: "bt-3", name: "Online UPS" },
  { id: "bt-4", name: "Telephone" },
  { id: "bt-5", name: "CCTV" },
  { id: "bt-6", name: "Hardware" },
  { id: "bt-7", name: "Civil" },
];

export const initialBudgetRequests: BudgetRequest[] = [
  {
    id: "req-1",
    userId: "user-1",
    amount: 1500,
    budgetTypeId: "bt-1",
    description: "New wiring for the server room.",
    status: RequestStatus.Pending,
    createdAt: new Date("2023-10-26T10:00:00Z"),
    updatedAt: new Date("2023-10-26T10:00:00Z"),
  },
  {
    id: "req-2",
    userId: "user-1",
    amount: 4500,
    budgetTypeId: "bt-6",
    description: "New laptops for the design team.",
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
    description: "Replacement batteries for the main UPS.",
    status: RequestStatus.Declined,
    createdAt: new Date("2023-10-24T09:00:00Z"),
    updatedAt: new Date("2023-10-24T11:00:00Z"),
    comments: "Declined. The current batteries are still under warranty.",
  },
  {
    id: "req-4",
    userId: "user-1",
    amount: 3200,
    budgetTypeId: "bt-7",
    description: "Minor office renovation for the new wing.",
    status: RequestStatus.Pending,
    createdAt: new Date("2023-10-27T11:00:00Z"),
    updatedAt: new Date("2023-10-27T11:00:00Z"),
  },
];
