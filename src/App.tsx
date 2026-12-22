import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { WorkspaceProvider, useWorkspace } from './context/WorkspaceContext';
import { AppLayout } from './components/layout/AppLayout';
import { LoginPage } from './pages/auth/LoginPage';
import {
  DashboardOverviewPage,
  RecentCalculationsPage,
  RecentClientsPage,
  RecentHoroscopesPage,
  RecentReportsPage,
} from './pages/dashboard/DashboardPages';
import {
  AddNewClientPage,
  AllClientsPage,
  BirthDetailsPage,
  ClientNotesPage,
  ClientProfilePage,
  ClientReportsPage,
  ConsultationHistoryPage,
  SavedHoroscopesPage,
} from './pages/clients/ClientPages';
import {
  AmatyakarakaPage,
  ArudhaLagnaPage,
  ArudhaPadasPage,
  AtmakarakaPage,
  CharaKarakaPage,
  JaiminiDashaPage,
  JaiminiOverviewPage,
  JaiminiPredictionsPage,
  JaiminiReportsPage,
  KarakamshaPage,
  RashiDrishtiPage,
  SwamshaPage,
  UpapadaLagnaPage,
} from './pages/jaimini/JaiminiPages';
import {
  PredictionDashboardPage,
  PredictionReportsPage,
  PredictiveTopicPage,
} from './pages/predictive/PredictivePages';
import {
  ExportPrintPage,
  ReportBuilderPage,
  SavedReportsPage,
} from './pages/reports/ReportsPages';
import {
  AyanamsaSettingsPage,
  BackupRestorePage,
  CalculationSettingsPage,
  ChartSettingsPage,
  ProfileSettingsPage,
  ReportTemplatesPage,
  UserManagementPage,
} from './pages/settings/SettingsPages';

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useWorkspace();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

export function App() {
  return (
    <WorkspaceProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            element={
              <RequireAuth>
                <AppLayout />
              </RequireAuth>
            }
          >
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Dashboard */}
            <Route path="/dashboard" element={<DashboardOverviewPage />} />
            <Route path="/dashboard/recent-clients" element={<RecentClientsPage />} />
            <Route path="/dashboard/recent-horoscopes" element={<RecentHoroscopesPage />} />
            <Route path="/dashboard/recent-calculations" element={<RecentCalculationsPage />} />
            <Route path="/dashboard/recent-reports" element={<RecentReportsPage />} />

            {/* Client Management */}
            <Route path="/clients" element={<AllClientsPage />} />
            <Route path="/clients/new" element={<AddNewClientPage />} />
            <Route path="/clients/profile" element={<ClientProfilePage />} />
            <Route path="/clients/birth-details" element={<BirthDetailsPage />} />
            <Route path="/clients/horoscopes" element={<SavedHoroscopesPage />} />
            <Route path="/clients/consultations" element={<ConsultationHistoryPage />} />
            <Route path="/clients/notes" element={<ClientNotesPage />} />
            <Route path="/clients/reports" element={<ClientReportsPage />} />
            <Route path="/clients/:id" element={<ClientProfilePage />} />

            {/* Jaimini Astrology */}
            <Route path="/jaimini" element={<JaiminiOverviewPage />} />
            <Route path="/jaimini/chara-karaka" element={<CharaKarakaPage />} />
            <Route path="/jaimini/atmakaraka" element={<AtmakarakaPage />} />
            <Route path="/jaimini/amatyakaraka" element={<AmatyakarakaPage />} />
            <Route path="/jaimini/karakamsha" element={<KarakamshaPage />} />
            <Route path="/jaimini/swamsha" element={<SwamshaPage />} />
            <Route path="/jaimini/arudha-lagna" element={<ArudhaLagnaPage />} />
            <Route path="/jaimini/arudha-padas" element={<ArudhaPadasPage />} />
            <Route path="/jaimini/upapada-lagna" element={<UpapadaLagnaPage />} />
            <Route path="/jaimini/rashi-drishti" element={<RashiDrishtiPage />} />
            <Route path="/jaimini/dasha" element={<JaiminiDashaPage defaultSystem="Chara Dasha" />} />
            <Route path="/jaimini/chara-dasha" element={<JaiminiDashaPage defaultSystem="Chara Dasha" />} />
            <Route path="/jaimini/sthira-dasha" element={<JaiminiDashaPage defaultSystem="Sthira Dasha" />} />
            <Route path="/jaimini/shoola-dasha" element={<JaiminiDashaPage defaultSystem="Shoola Dasha" />} />
            <Route path="/jaimini/predictions" element={<JaiminiPredictionsPage />} />
            <Route path="/jaimini/reports" element={<JaiminiReportsPage />} />

            {/* Predictive Astrology */}
            <Route path="/predictive" element={<PredictionDashboardPage />} />
            <Route path="/predictive/marriage" element={<PredictiveTopicPage topicKey="marriage" />} />
            <Route path="/predictive/career" element={<PredictiveTopicPage topicKey="career" />} />
            <Route path="/predictive/finance" element={<PredictiveTopicPage topicKey="finance" />} />
            <Route path="/predictive/business" element={<PredictiveTopicPage topicKey="business" />} />
            <Route path="/predictive/education" element={<PredictiveTopicPage topicKey="education" />} />
            <Route path="/predictive/foreign" element={<PredictiveTopicPage topicKey="foreign" />} />
            <Route path="/predictive/property" element={<PredictiveTopicPage topicKey="property" />} />
            <Route path="/predictive/health" element={<PredictiveTopicPage topicKey="health" />} />
            <Route path="/predictive/family" element={<PredictiveTopicPage topicKey="family" />} />
            <Route path="/predictive/dasha" element={<PredictiveTopicPage topicKey="dasha" />} />
            <Route path="/predictive/transit" element={<PredictiveTopicPage topicKey="transit" />} />
            <Route path="/predictive/event-timing" element={<PredictiveTopicPage topicKey="event-timing" />} />
            <Route path="/predictive/combined" element={<PredictiveTopicPage topicKey="combined" />} />
            <Route path="/predictive/reports" element={<PredictionReportsPage />} />

            {/* Reports & Documents */}
            <Route
              path="/reports/jaimini"
              element={
                <ReportBuilderPage
                  defaultType="Jaimini Report"
                  title="Jaimini Reports"
                  kicker="REPORTS & DOCUMENTS · JAIMINI"
                />
              }
            />
            <Route
              path="/reports/predictive"
              element={
                <ReportBuilderPage
                  defaultType="Predictive Report"
                  title="Predictive Reports"
                  kicker="REPORTS & DOCUMENTS · PREDICTIVE"
                />
              }
            />
            <Route
              path="/reports/complete"
              element={
                <ReportBuilderPage
                  defaultType="Complete Horoscope Report"
                  title="Complete Horoscope Report"
                  kicker="REPORTS & DOCUMENTS · COMPLETE DOSSIER"
                />
              }
            />
            <Route path="/reports/saved" element={<SavedReportsPage />} />
            <Route path="/reports/export" element={<ExportPrintPage mode="pdf" />} />
            <Route path="/reports/print" element={<ExportPrintPage mode="print" />} />

            {/* Settings */}
            <Route path="/settings/profile" element={<ProfileSettingsPage />} />
            <Route path="/settings/ayanamsa" element={<AyanamsaSettingsPage />} />
            <Route path="/settings/calculation" element={<CalculationSettingsPage />} />
            <Route path="/settings/chart" element={<ChartSettingsPage />} />
            <Route path="/settings/templates" element={<ReportTemplatesPage />} />
            <Route path="/settings/users" element={<UserManagementPage />} />
            <Route path="/settings/backup" element={<BackupRestorePage />} />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </WorkspaceProvider>
  );
}

export default App;
