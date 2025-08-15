export interface EmpresasCallReportItem {
  sourceNumber: string;
  callDate: string;
}

export interface EmpresasCallReportModel {
  results: EmpresasCallReportItem[];
  count: number;
  num_pages: number;
  current_page: number;
}
