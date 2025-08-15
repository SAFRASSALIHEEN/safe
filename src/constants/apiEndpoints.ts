export class ApiEndpoints {
     
    static  LOGIN = "voisek/api/v1/user/login"
    static  LOGOUT = "voisek/api/v1/user/logout"
    static  TWOFACTOR = "voisek/api/v1/user/verify_otp"
    static  RESEND = "voisek/api/v1/user/resend_otp"
    static  TOKENKEEPALIVE = "voisek/api/auth/token_keep_alive"


    static  CREATEBLACKLIST = "voisek/api/v1/blacklist/create"
    static  CREATEBULKBLACKLIST = "voisek/api/v1/blacklist/bulk_upload"
    static  CREATEWHITELIST = "voisek/api/v1/whitelist/create"
    static  CREATEEMPRESASBLACKLIST = "empresas/api/v1/blacklist/upload"
    static  CREATEEMPRESASBULKUPLOAD = "empresas/api/v1/blacklist/bulkupload"
    

    static  GETBLACKLIST = "voisek/api/v1/blacklist/get_by_tenant/"
    static  GETBULKBLACKLISTDOWNLOAD = "voisek/api/v1/blacklist/bulk_blacklist_csv_template"
    static  GETWHITELIST = "voisek/api/v1/whitelist/get_by_tenant/"
    static  GETEMPRESASBLACKLIST = "empresas/api/v1/blacklist/get_by_tenant/"
    static  GETDASHBOARD = "voisek/api/v1/dashboard?time_range="
    static  GETEMPRESASBULKBLACKLISTDOWNLOADCSV = "empresas/api/v1/blacklist/bulk-csv-template"
    static  GETEMPRESASSIGNEDCALLREPORT = "empresas/api/v1/reports/signed_call"
    static  GETEMPRESASDASHBOARD = "empresas/api/v1/dashboard?time_range="
    static  GETSIGNEDCALLREPORT = "voisek/api/v1/reports/signed_call"
    static  GETEMPRESASBLOCKEDCALLREPORT = "empresas/api/v1/reports/blocked_calls_truster"
    static  GETBLOCKEDCALLREPORT = "voisek/api/v1/reports/blocked_calls_sdk"
    static  GETEMPRESASSIGNEDCALLSTATISTIC = "empresas/api/v1/signed_call/stats"
    static  GETSIGNEDCALLSTATISTICSREPORT = "voisek/api/v1/signed_call/stats"
    static  GETEMPRESASUSERCALLSTATISTICS = "empresas/api/v1/truster_user/stats"
    static  GETJOHNDOESTATISTICSREPORT = "voisek/api/v1/john_doe/stats"
    static  GETJOHNDOEAUDITTRAIL = "voisek/api/v1/john_doe/audit_trail"
    static  GETBLOCKEDCALLSTATISTICS = "voisek/api/v1/blocked_call/stats"
    static  GETAUDITTRAILEMPRESAS = "empresas/api/v1/truster_user/audit_trail"
    static  GETEMPRESASBLOCKEDCALLSTATISTICS = "empresas/api/v1/blocked_call/stats"




    static  UPDATEBLACKLIST = "voisek/api/v1/blacklist/update/"
    static  UPDATEWHITELIST = "voisek/api/v1/whitelist/update/"


    static  DELETEBLACKLIST = "voisek/api/v1/blacklist/delete/"
    static  DELETEWHITELIST = "v/voisek/api/v1/whitelist/delete/"
    static  DELETEEMPRESASBLACKLIST = "empresas/api/v1/blacklist/delete"
    
}
