
export interface DateTime {
    date_time: string;
  }
  

  export interface OSType {
    os: string;
  }
  
  export interface voisekJohnDoeAuditTrailJohndoeDetailSummary {
    last_activity: DateTime;
    os_type: OSType;
    registered_on: DateTime;
  }
  
  export interface PositiveVerificationResult {
    date: string;
    time: string;
    origin_number: string;
  }
  
  export interface voisekJohnDoeAuditTrailPositiveManualVerification {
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
  

  export interface voisekJohnDoeAuditTrailNegativeManualVerification {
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
  
  
  export interface voisekJohnDoeAuditTrailSignedCallData {
    results: SignedCallDataResult[];
    count: number;
    num_pages: number;
    current_page: number;
    page_size: number;
  }
  
  
  export interface voisekJohnDoeAuditTrailManualCheckDistributionPercentage {
    positive: string;
    negative: string;
  }
  
  
  export interface voisekJohnDoeAuditTrailModel {
    johndoes_summary: voisekJohnDoeAuditTrailJohndoeDetailSummary;
    positive_manual_verification: voisekJohnDoeAuditTrailPositiveManualVerification;
    negative_manual_verification: voisekJohnDoeAuditTrailNegativeManualVerification;
    signed_call_data: voisekJohnDoeAuditTrailSignedCallData;
    manual_check_distribution_percentage: voisekJohnDoeAuditTrailManualCheckDistributionPercentage;
  }
  