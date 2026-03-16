export enum UserRole {
  Requester = "Requester",
  Approver = "Approver",
  Admin = "Admin",
}

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  password?: string;
  departmentId?: string;
};

export enum RequestStatus {
  Pending = "Pending",
  Approved = "Approved",
  Declined = "Declined",
}

export type BudgetType = {
  id: string;
  name: string;
};

export type BudgetRequest = {
  id:string;
  userId: string;
  amount: number;
  budgetTypeId: string;
  description: string;
  status: RequestStatus;
  createdAt: Date;
  updatedAt: Date;
  comments?: string;
};
