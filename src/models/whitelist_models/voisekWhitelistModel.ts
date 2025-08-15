export interface VoisekWhiteNumber {
    white_number_id: number;
    phone_number: string;
    description: string;
  }
  
export interface VoisekWhitelistModel {
    results: VoisekWhiteNumber[];
    count: number;
    num_pages: number;
    current_page: number;
  }