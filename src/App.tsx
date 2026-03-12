import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { PublicOnlyRoute } from './components/auth/PublicOnlyRoute'
import { AppShell } from './components/layout/AppShell'
import { workspacePages } from './data/workspaces'
import LoginPage from './modules/auth/pages/LoginPage'
import ClientDetailPage from './modules/clients/pages/ClientDetailPage'
import ClientFormPage from './modules/clients/pages/ClientFormPage'
import ClientsListPage from './modules/clients/pages/ClientsListPage'
import ContractDetailPage from './modules/contracts/pages/ContractDetailPage'
import ContractFormPage from './modules/contracts/pages/ContractFormPage'
import ContractsListPage from './modules/contracts/pages/ContractsListPage'
import InvoiceDetailPage from './modules/invoices/pages/InvoiceDetailPage'
import InvoiceFormPage from './modules/invoices/pages/InvoiceFormPage'
import InvoicesListPage from './modules/invoices/pages/InvoicesListPage'
import DashboardPage from './pages/DashboardPage'
import ModuleWorkspacePage from './pages/ModuleWorkspacePage'
import Helloworld from './pages/Helloworld'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="clients" element={<ClientsListPage />} />
            <Route path="clients/new" element={<ClientFormPage mode="create" />} />
            <Route path="clients/:clientId" element={<ClientDetailPage />} />
            <Route path="clients/:clientId/edit" element={<ClientFormPage mode="edit" />} />
            <Route path="contracts" element={<ContractsListPage />} />
            <Route path="contracts/new" element={<ContractFormPage mode="create" />} />
            <Route path="contracts/:contractId" element={<ContractDetailPage />} />
            <Route path="contracts/:contractId/edit" element={<ContractFormPage mode="edit" />} />
            <Route path="invoices" element={<InvoicesListPage />} />
            <Route path="invoices/new" element={<InvoiceFormPage mode="create" />} />
            <Route path="invoices/:invoiceId" element={<InvoiceDetailPage />} />
            <Route path="invoices/:invoiceId/edit" element={<InvoiceFormPage mode="edit" />} />
            {workspacePages
              .filter((workspace) => !['clients', 'contracts', 'invoices'].includes(workspace.path))
              .map((workspace) => (
                <Route
                  key={workspace.path}
                  path={workspace.path}
                  element={<ModuleWorkspacePage config={workspace} />}
                />
              ))}
            <Route path="*" element={<Navigate replace to="/" />} />
          </Route>
        </Route>
              <Route path='/hello-world' element={<Helloworld/>} />
        <Route path="*" element={<Navigate replace to="/login" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
