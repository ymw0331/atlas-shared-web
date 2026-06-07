import { A as AuditFields } from '../history-BSLUbLc4.cjs';
export { b as ActivityItem, a as ClientGroupRef, C as ClientRef, E as EntityStatusForm, H as History, c as HistoryForm } from '../history-BSLUbLc4.cjs';

interface Document extends AuditFields {
    document_id: string;
    document_name: string;
    entity_type: string;
    entity_id?: string;
    bucket: string;
    fullpath: string;
    internal_only: boolean;
    deleted: boolean;
}
interface DocumentForm {
    document_name: string;
    entity_type: string;
    entity_id?: string;
}

interface Remark extends AuditFields {
    remark_id: string;
    entity_type: string;
    entity_id?: string;
    remark: string;
    internal_only: boolean;
}
interface RemarkForm {
    entity_type: string;
    entity_id?: string;
    remark: string;
    internal_only?: boolean;
}

interface AtlasConfig extends AuditFields {
    entity_type: string;
    field_name: string;
    options: Record<string, string>;
}
interface AtlasConfigForm {
    entity_type: string;
    field_name: string;
    options: Record<string, string>;
}

interface User extends AuditFields {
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
interface UserForm {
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

export { AuditFields, type Document, type DocumentForm, type AtlasConfig, type AtlasConfigForm, type Remark, type RemarkForm, type User, type UserForm };
