export type WorkspaceRole = "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";
export type ProjectStatus = "ACTIVE" | "PAUSED" | "COMPLETED" | "ARCHIVED";
export type TaskStatus = "BACKLOG" | "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "CANCELED";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
export type TicketStatus = "OPEN" | "IN_PROGRESS" | "WAITING_CUSTOMER" | "RESOLVED" | "CLOSED";
export type TicketPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: WorkspaceRole;
};

export type Workspace = {
  id: string;
  name: string;
  slug: string;
  description: string;
  logoUrl?: string;
  ownerId: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  color: string;
  icon: string;
  progress: number;
  tasks: number;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  project: string;
  assignee: UserProfile;
  dueDate: string;
  checklist: { title: string; completed: boolean }[];
};

export type DocumentItem = {
  id: string;
  title: string;
  excerpt: string;
  icon: string;
  isPinned: boolean;
  updatedAt: string;
  author: UserProfile;
};

export type Client = {
  id: string;
  name: string;
  companyName: string;
  email: string;
  phone: string;
  notes: string;
  healthScore: number;
};

export type Ticket = {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  client: Client;
  assignee: UserProfile;
  updatedAt: string;
};

export type Activity = {
  id: string;
  action: string;
  entityType: "TASK" | "TICKET" | "DOCUMENT" | "CLIENT" | "MEMBER" | "FILE" | "AUTOMATION";
  user: UserProfile;
  createdAt: string;
};

export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
};

export type FileItem = {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  relatedType: string;
  relatedItem: string;
  uploadedBy: UserProfile;
  createdAt: string;
};
