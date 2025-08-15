export interface VoisekBlockedCallItem {
    blocked_number: string;
    date_time: string;
  }
  
  export interface VoisekBlockedCallReportModel {
    results: VoisekBlockedCallItem[];
    count: number;
    num_pages: number;
    current_page: number;
  }
  