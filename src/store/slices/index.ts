import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice';
import twoFactorReducer from './auth/twoFactor.Slice';
import logoutReducer from './auth/logoutSlice';
import whitelistReducer from './whitelist/whitelistSlice';
import blacklistReducer from './blacklist/blacklistSlice';
import empresasBlacklistReducer from './blacklist/empresasBlacklist';
import bulkBlacklistReducer from './blacklist/bulkBlacklistSlice';
import voisekSignedCallsReportReducer from './signed-calls-report/voisekSignedCallReportSlice';
import voisekDashboardReducer from './dashboard/voisekDashboardSlice';
import voisekBlockedCallsReportReducer from './blocked-call-report/voisekBlockedCallReportSlice';
import voisekSignedCallStaticsReducer from './signed-call-statistics/voisekSignedCallStatisticsSlice';
import voisekJohnDoeStatisticsReducer from './john-doe-statistics/voisekJohnDoeStaticsSlice';
import empresasDashboardReducer from './dashboard/empresasDashboardSlice';
import empresasSignedCallStatisticsReducer from './signed-call-statistics/empresasSignedCallStatisticsSlice';
import empresasUserCallStatisticsReducer from './user-call-statistics/empresasUserCallStatisticsSlice';
import empresasAuditTrail from './audit-trail/empresasAuditTrailSlice';
import voisekJohnDoeAuditTrailReducer from './audit-trail/voisekJohnDoeAuditTrailSlice';
import empresasBlockedCallStatisticsReducer from './blocked_call_statistics/empresasBlockedCallStatisticsSlice';
import voisekBlockedCallStatisticsReducer from './block-call-statistics/voisekBlockCallStatistics';





const rootReducer = combineReducers({
    auth: authReducer,
    twoFactor: twoFactorReducer,
    logout:logoutReducer,
    whitelist: whitelistReducer,
    blacklist:blacklistReducer,
    empresasblacklist:empresasBlacklistReducer,
    bulkBlacklist:bulkBlacklistReducer,
    voisekSignedCallsReport:voisekSignedCallsReportReducer,
    voisekDashboard:voisekDashboardReducer,
    voisekBlocedCallsReport:voisekBlockedCallsReportReducer,
    voisekSignedCallStatics:voisekSignedCallStaticsReducer,
    voisekJohnDoeStatics:voisekJohnDoeStatisticsReducer,
    empresasDashboard:empresasDashboardReducer,
    empresasSignedCallStatistics: empresasSignedCallStatisticsReducer,
    empresasUserCallStatistics:empresasUserCallStatisticsReducer,
    empresasAuditTrail:empresasAuditTrail,
    voisekJohnDoeAuditTrail:voisekJohnDoeAuditTrailReducer,
    empresasBlockedCallStatistics:empresasBlockedCallStatisticsReducer,
    voisekBlockedCallStatics:voisekBlockedCallStatisticsReducer,


  });
  
  export default rootReducer;
