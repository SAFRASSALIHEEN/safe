export interface EmpresasBlackNumber {
    black_number_id: number;
    phone_number: string;
    category: string;
    description: string;
  }
  
export interface EmpresasBlacklistModel {
    results: EmpresasBlackNumber[];
    count: number;
    num_pages: number;
    current_page: number;
  }