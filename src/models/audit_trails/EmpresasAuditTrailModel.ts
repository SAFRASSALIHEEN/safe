export interface DateTime {
    date_time: string;
  }
  

  export interface OSType {
    os: string;
  }
  
  export interface TrusterUsersSummary {
    last_activity: DateTime;
    os_type: OSType;
    registered_on: DateTime;
  }
  
  export interface PositiveVerificationResult {
    date: string;
    time: string;
    origin_number: string;
  }
  
  export interface PositiveManualVerification {
    results: PositiveVerificationResult[];
    count: number;
    num_pages: number;
    current_page: number;
    page_size: number;
  }
  
  export interface NegativeVerificationResult {
    date: string;
    time: string;
  }
  

  export interface NegativeManualVerification {
    results: NegativeVerificationResult[];
    count: number;
    num_pages: number;
    current_page: number;
    page_size: number;
  }
  
  
  export interface SignedCallDataResult {
    source_number: string;
    date_time: string;
  }
  
  
  export interface SignedCallData {
    results: SignedCallDataResult[];
    count: number;
    num_pages: number;
    current_page: number;
    page_size: number;
  }
  
  
  export interface ManualCheckDistributionPercentage {
    positive: string;
    negative: string;
  }
  
  
  export interface EmpresasAuditTrailModel {
    truster_users_summary: TrusterUsersSummary;
    positive_manual_verification: PositiveManualVerification;
    negative_manual_verification: NegativeManualVerification;
    signed_call_data: SignedCallData;
    manual_check_distribution_percentage: ManualCheckDistributionPercentage;
  }
  
  