
export interface VoisekSignedCallStatisticsSignedCallDayData {
    date: string; // e.g., "2025-05-25"
    SignedCallCount: number;
}
  
  export interface VoisekSignedCallStatisticsLast30DaysSignedCalls {
    last_30_days_total_signed_calls: number;
    bar_chart_data: VoisekSignedCallStatisticsSignedCallDayData[];
}
  

  export interface VoisekSignedCallStatisticsSignedCallByWeekDayData {
    day: string; // e.g., "Monday"
    SignedCallCount: number;
}
  
  
  export interface VoisekSignedCallStatisticsSignedCallByWeek {
    radar_chart_data: VoisekSignedCallStatisticsSignedCallByWeekDayData[];
}
  
  
  export interface VoisekSignedCallStatisticsTopSourceNumber {
    sourceNumber: string; // e.g., "+14155551011"
    count: number;
    latest_source_number_date: string; // e.g., "2025-06-10T11:15:11Z"
}
  
  
  export interface VoisekSignedCallStatisticsTop5SourceNumbers {
    top_5_source_numbers: VoisekSignedCallStatisticsTopSourceNumber[];
}
  
  
  export interface VoisekSignedCallStatisticsModel {
    last_30_days_signed_calls: VoisekSignedCallStatisticsLast30DaysSignedCalls;
    signed_call_by_week: VoisekSignedCallStatisticsSignedCallByWeek;
    top_5_source_numbers: VoisekSignedCallStatisticsTop5SourceNumbers;
}