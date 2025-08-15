

export interface empresasUserCallStatisticsModel {
    truster_users_summary: empresasUserCallStatisticsTrusterUsersSummary;
    created_truster_users: empresasUserCallStatisticsCreatedTrusterUsers;
    active_registered_truster_users: empresasUserCallStatisticsActiveRegisteredTrusterUsers;
    os_distribution_percentage: empresasUserCallStatisticsOSDistributionPercentage;
}


export interface CountSummary {
    count: number;
}


export interface empresasUserCallStatisticsTrusterUsersSummary{
    android_truster_users: CountSummary;
    ios_truster_users: CountSummary;
    registered_truster_users_in_period: CountSummary;
    active_truster_users_in_period: CountSummary;
}


export interface empresasUserCallStatisticsChartDataPoint {
    date: string;
    android: number;
    ios: number;
}


export interface empresasUserCallStatisticsCreatedTrusterUsers{
    bar_chart: empresasUserCallStatisticsChartDataPoint[];
}


export interface empresasUserCallStatisticsActiveRegisteredTrusterUsers {
    line_chart: empresasUserCallStatisticsChartDataPoint[];
}


export interface empresasUserCallStatisticsOSDistributionPercentage {
    android: string;
    ios: string;
}



