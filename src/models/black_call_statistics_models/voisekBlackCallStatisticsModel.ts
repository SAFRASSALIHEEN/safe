
export interface VoisekBlockedCallStatisticsBlockCallDayData {
    date: string; // e.g., "2025-05-25"
    BlockedCallCount: number;
}
  
  export interface VoisekBlockedCallStatisticsLast30DaysBlockCalls {
    last_30_days_total_blocked_calls: number;
    bar_chart_data: VoisekBlockedCallStatisticsBlockCallDayData[];
}
  

  export interface VoisekBlockedCallStatisticsBlockCallByWeekDayData {
    day: string; // e.g., "Monday"
    BlockedCallCount: number;
}
  
  
  export interface VoisekBlockedCallStatisticsBlockCallByWeek {
    radar_chart_data: VoisekBlockedCallStatisticsBlockCallByWeekDayData[];
}
  
  
  export interface VoisekBlockedCallStatisticsTopBlockCallNumber {
    blocked_phone_number: string; // e.g., "+14155551011"
    count: number;
    latest_blocked_call_date: string; // e.g., "2025-06-10T11:15:11Z"
}
  
  
  export interface VoisekBlockedCallStatisticsTop5BlockedCalls {
    top_5_blocked_calls: VoisekBlockedCallStatisticsTopBlockCallNumber[];
}
  
  
  export interface VoisekBlockedCallStatisticsModel {
    last_30_days_blocked_calls: VoisekBlockedCallStatisticsLast30DaysBlockCalls;
    blocked_call_by_week: VoisekBlockedCallStatisticsBlockCallByWeek;
    top_5_blocked_calls: VoisekBlockedCallStatisticsTop5BlockedCalls;
}