import { AuditFields } from "./common";

export interface User extends AuditFields {
  user_id: string;
  user_name: string;
  user_status: string;
  email: string;
  phone: string;
  internal: boolean;
  client_group_id?: string;
  client_group_name?: string;
  client_id?: string;
  client_name?: string;
  roles: Partial<Record<string, string>>;
}

export interface UserForm {
  user_name: string;
  user_status: string;
  email: string;
  phone: string;
  internal: boolean;
  client_group_id?: string;
  client_group_name?: string;
  client_id?: string;
  client_name?: string;
  roles: Partial<Record<string, string>>;
}
