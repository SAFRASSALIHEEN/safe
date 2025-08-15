
export interface EmpresasSignedCallStatisticsSignedCallDayData {
    date: string; // e.g., "2025-05-25"
    SignedCallCount: number;
}
  
  export interface EmpresasSignedCallStatisticsLast30DaysSignedCalls {
    last_30_days_total_signed_calls: number;
    bar_chart_data: EmpresasSignedCallStatisticsSignedCallDayData[];
}
  

  export interface EmpresasSignedCallStatisticsSignedCallByWeekDayData {
    day: string; // e.g., "Monday"
    SignedCallCount: number;
}
  
  
  export interface EmpresasSignedCallStatisticsSignedCallByWeek {
    radar_chart_data: EmpresasSignedCallStatisticsSignedCallByWeekDayData[];
}
  
  
  export interface EmpresasSignedCallStatisticsTopSourceNumber {
    sourceNumber: string; // e.g., "+14155551011"
    count: number;
    latest_source_number_date: string; // e.g., "2025-06-10T11:15:11Z"
}
  
  
  export interface EmpresasSignedCallStatisticsTop5SourceNumbers {
    top_5_source_numbers: EmpresasSignedCallStatisticsTopSourceNumber[];
}
  
  
  export interface EmpresasSignedCallStatisticsModel {
    last_30_days_signed_calls: EmpresasSignedCallStatisticsLast30DaysSignedCalls;
    signed_call_by_week: EmpresasSignedCallStatisticsSignedCallByWeek;
    top_5_source_numbers: EmpresasSignedCallStatisticsTop5SourceNumbers;
}