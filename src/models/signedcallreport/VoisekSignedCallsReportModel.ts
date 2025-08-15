export interface VoisekSignedCalls {
    sourceNumber: number;
    callDate: string;
    
  }
  
export interface VoisekSignedCallsReportModel {
    results: VoisekSignedCalls[];
    count: number;
    num_pages: number;
    current_page: number;
  }