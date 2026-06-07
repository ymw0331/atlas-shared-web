interface AuditFields {
    create_time: string;
    creater_id: string;
    creater_name: string;
    update_time: string;
    updater_id: string;
    updater_name: string;
}
interface ClientRef {
    client_id: string;
    client_name: string;
}
interface ClientGroupRef {
    client_group_id: string;
    client_group_name: string;
}
interface ActivityItem {
    id: string;
    username: string;
    activity: string;
    timestamp: string;
    status: string;
}
interface EntityStatusForm {
    status: string;
}

interface History extends AuditFields {
    history_id: string;
    entity_type: string;
    entity_id?: string;
    action: string;
    description: string;
    internal_only: boolean;
}
interface HistoryForm {
    entity_type: string;
    entity_id?: string;
    action: string;
    description: string;
    internal_only?: boolean;
}

export type { AuditFields as A, ClientRef as C, EntityStatusForm as E, History as H, ClientGroupRef as a, ActivityItem as b, HistoryForm as c };
