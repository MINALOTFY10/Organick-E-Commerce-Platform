export type UserRole = "CUSTOMER" | "ADMIN";

export interface Session {
  user: {
    id: string;
    email: string;
    name: string;
    role: UserRole;
  };
}
