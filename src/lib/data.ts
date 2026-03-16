import type { User, BudgetType, BudgetRequest } from "./types";
import { UserRole, RequestStatus } from "./types";
import { PlaceHolderImages } from "./placeholder-images";

export const initialUsers: User[] = [
  {
    id: "user-elec",
    name: "Elec",
    email: "elec@example.com",
    role: UserRole.Requester,
    departmentId: "bt-1",
    avatarUrl:
      PlaceHolderImages.find((p) => p.id === "user-avatar-elec")?.imageUrl ?? "",
    password: "password123",
  },
  {
    id: "user-mech",
    name: "Mech",
    email: "mech@example.com",
    role: UserRole.Requester,
    departmentId: "bt-2",
    avatarUrl:
      PlaceHolderImages.find((p) => p.id === "user-avatar-mech")?.imageUrl ?? "",
    password: "password123",
  },
  {
    id: "user-ups",
    name: "Online UPS",
    email: "ups@example.com",
    role: UserRole.Requester,
    departmentId: "bt-3",
    avatarUrl:
      PlaceHolderImages.find((p) => p.id === "user-avatar-ups")?.imageUrl ?? "",
    password: "password123",
  },
  {
    id: "user-tel",
    name: "Telephone",
    email: "telephone@example.com",
    role: UserRole.Requester,
    departmentId: "bt-4",
    avatarUrl:
      PlaceHolderImages.find((p) => p.id === "user-avatar-tel")?.imageUrl ?? "",
    password: "password123",
  },
  {
    id: "user-cctv",
    name: "CCTV",
    email: "cctv@example.com",
    role: UserRole.Requester,
    departmentId: "bt-5",
    avatarUrl:
      PlaceHolderImages.find((p) => p.id === "user-avatar-cctv")?.imageUrl ??
      "",
    password: "password123",
  },
  {
    id: "user-hw",
    name: "Hardware",
    email: "hardware@example.com",
    role: UserRole.Requester,
    departmentId: "bt-6",
    avatarUrl:
      PlaceHolderImages.find((p) => p.id === "user-avatar-hw")?.imageUrl ?? "",
    password: "password123",
  },
  {
    id: "user-civil",
    name: "Civil",
    email: "civil@example.com",
    role: UserRole.Requester,
    departmentId: "bt-7",
    avatarUrl:
      PlaceHolderImages.find((p) => p.id === "user-avatar-civil")?.imageUrl ??
      "",
    password: "password123",
  },
  {
    id: "user-approver",
    name: "David",
    email: "david@example.com",
    role: UserRole.Approver,
    avatarUrl:
      PlaceHolderImages.find((p) => p.id === "user-avatar-approver")
        ?.imageUrl ?? "",
    password: "password123",
  },
  {
    id: "user-admin",
    name: "Supreme Admin",
    email: "admin@example.com",
    role: UserRole.Admin,
    avatarUrl:
      PlaceHolderImages.find((p) => p.id === "user-avatar-admin")?.imageUrl ??
      "",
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
    userId: "user-elec",
    amount: 1500,
    budgetTypeId: "bt-1",
    description: "New wiring for the server room.",
    status: RequestStatus.Pending,
    createdAt: new Date("2023-10-26T10:00:00Z"),
    updatedAt: new Date("2023-10-26T10:00:00Z"),
  },
  {
    id: "req-2",
    userId: "user-hw",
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
    userId: "user-ups",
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
    userId: "user-civil",
    amount: 3200,
    budgetTypeId: "bt-7",
    description: "Minor office renovation for the new wing.",
    status: RequestStatus.Pending,
    createdAt: new Date("2023-10-27T11:00:00Z"),
    updatedAt: new Date("2023-10-27T11:00:00Z"),
  },
];
