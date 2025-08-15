export interface BlackNumber {
    black_number_id: number;
    phone_number: string;
    category: string;
  }
  
export interface blacklistModel {
    results: BlackNumber[];
    count: number;
    num_pages: number;
    current_page: number;
  }