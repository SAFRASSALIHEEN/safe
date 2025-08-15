
export interface EmpresasDashboardModel {
    calls: CallsData;
    anti_vishing: AntiVishingData;
    truster_users: TrusterUsersData;
    blacklist: BlacklistData;
    top_5_reported_number: Top5ReportedNumberData;
}


export interface CallsData {
    total_calls: number;
    manual_verifications: ManualVerifications;
}

export interface ManualVerifications {
    total: number;
    positive_verifications: number;
    negative_verifications: number;
}

export interface AntiVishingData {
    blocked_calls: number;
    numbers_reported: number;
    total_active_blacklist: number;
}


export interface CountAndChange {
    count: number;
    change_percent: string; // e.g., "+100.00%" or "N/A"
}

export interface TrusterUsersData {
    registered_truster_user: CountAndChange;
    deleted_truster_user: CountAndChange;
    active_truster_user: CountAndChange;
    disabled_truster_user: CountAndChange;
}

export interface BlacklistData {
    blacklist_by_month: BlacklistByMonth[];
}


export interface BlacklistByMonth {
    month: string;
    blacklistCount: number;
}

export interface Top5ReportedNumberData {
    top_5_reported_numbers: TopReportedNumber[];
}

export interface TopReportedNumber {
    number: string;
    count: number;
    latest_reported_date: string
}