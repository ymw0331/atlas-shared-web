import { AuditFields } from "./common";

// Config interfaces
export interface AtlasConfig extends AuditFields {
  entity_type: string;
  field_name: string;
  options: Record<string, string>;
}

export interface AtlasConfigForm {
  entity_type: string;
  field_name: string;
  options: Record<string, string>;
}
