export interface EmpresasBlockedCallItem {
    blocked_number: string;
    date_time: string;
  }
  
  export interface EmpresasBlockedCallReportModel {
    results: EmpresasBlockedCallItem[];
    count: number;
    num_pages: number;
    current_page: number;
  }
  