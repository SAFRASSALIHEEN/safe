
export interface EmpresasBlockedCallStatisticsBlockCallDayData {
    date: string; // e.g., "2025-05-25"
    BlockedCallCount: number;
}
  
  export interface EmpresasBlockedCallStatisticsLast30DaysBlockCalls {
    last_30_days_total_blocked_calls: number;
    bar_chart_data: EmpresasBlockedCallStatisticsBlockCallDayData[];
}
  

  export interface EmpresasBlockedCallStatisticsBlockCallByWeekDayData {
    day: string; // e.g., "Monday"
    BlockedCallCount: number;
}
  
  
  export interface EmpresasBlockedCallStatisticsBlockCallByWeek {
    radar_chart_data: EmpresasBlockedCallStatisticsBlockCallByWeekDayData[];
}
  
  
  export interface EmpresasBlockedCallStatisticsTopBlockCallNumber {
    blocked_phone_number: string; // e.g., "+14155551011"
    count: number;
    latest_blocked_call_date: string; // e.g., "2025-06-10T11:15:11Z"
}
  
  
  export interface EmpresasBlockedCallStatisticsTop5BlockedCalls {
    top_5_blocked_calls: EmpresasBlockedCallStatisticsTopBlockCallNumber[];
}
  
  
  export interface EmpresasBlockedCallStatisticsModel {
    last_30_days_blocked_calls: EmpresasBlockedCallStatisticsLast30DaysBlockCalls;
    blocked_call_by_week: EmpresasBlockedCallStatisticsBlockCallByWeek;
    top_5_blocked_calls: EmpresasBlockedCallStatisticsTop5BlockedCalls;
}