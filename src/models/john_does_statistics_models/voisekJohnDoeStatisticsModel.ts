

export interface voisekJohnDoeStatisticsModel {
    johndoes_summary: voisekJohnDoeStatisticsJohndoesSummary;
    created_johndoes: voisekJohnDoeStatisticsCreatedJohndoes;
    active_registered_johndoes: voisekJohnDoeStatisticsActiveRegisteredJohndoes;
    os_distribution_percentage: voisekJohnDoeStatisticsOSDistributionPercentage;
}


export interface CountSummary {
    count: number;
}


export interface voisekJohnDoeStatisticsJohndoesSummary {
    android_johndoes: CountSummary;
    ios_johndoes: CountSummary;
    registered_johndoes_in_period: CountSummary;
    active_johndoes_in_period: CountSummary;
}


export interface voisekJohnDoeStatisticsChartDataPoint {
    date: string;
    android: number;
    ios: number;
}


export interface voisekJohnDoeStatisticsCreatedJohndoes {
    bar_chart: voisekJohnDoeStatisticsChartDataPoint[];
}


export interface voisekJohnDoeStatisticsActiveRegisteredJohndoes {
    line_chart: voisekJohnDoeStatisticsChartDataPoint[];
}


export interface voisekJohnDoeStatisticsOSDistributionPercentage {
    android: string;
    ios: string;
}



