// src/App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainNavbar from './components/MainNavbar';

import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import EmployeeListPage from './pages/EmployeeListPage';
import AddEmployeePage from './pages/AddEmployeePage';
import EditEmployeePage from './pages/EditEmployeePage';
import ViewEmployeePage from './pages/ViewEmployeePage';
import SearchEmployeePage from './pages/SearchEmployeePage';

function App() {
  return (
    <Router>
      <MainNavbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/employees" element={<EmployeeListPage />} />
          <Route path="/employees/add" element={<AddEmployeePage />} />
          <Route path="/employees/:id/edit" element={<EditEmployeePage />} />
          <Route path="/employees/:id" element={<ViewEmployeePage />} />
          <Route path="/employees/search" element={<SearchEmployeePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
