// types.ts

export interface SuccessResponse {
    total: number;
    inserted: number;
    errors: []; // When no errors, it's an empty array
  }
  
  export interface ErrorDetail {
    line: number;
    error: string;
  }
  
  export interface PartialSuccessResponse {
    total: number;
    inserted: number;
    errors: ErrorDetail[]; // When there are errors
  }
  
  // A union type for the API response
  export type ApiResponse = SuccessResponse | PartialSuccessResponse;
  
  // Input type for the new upload function
  export interface UploadData {
    id: string; // The ID will be a string
    numberListFile: File; // The file containing the number list
  }
  
  // Assuming you have AppDispatch from your Redux setup
  export type AppDispatch = any; // Replace with your actual AppDispatch type if it's more specific