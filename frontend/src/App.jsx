import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from './components/Auth/Login.jsx';
import Register from './components/Auth/Register.jsx';
import Dashboard from './components/Dashboard/Dashboard.jsx';
import DocumentUpload from './components/Upload/DocumentUpload.jsx';
import DocumentViewer from './components/DocumentViewer/DocumentViewer.jsx';
import ChatInterface from './components/ChatInterface/ChatInterface.jsx';
import Reports from './components/Reports/Reports.jsx';
import AdminPanel from './components/Admin/AdminPanel.jsx';
import Layout from './components/Layout/Layout.jsx';

const ProtectedRoute = ({ children }) => {
  const { token } = useSelector((state) => state.auth);
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="upload" element={<DocumentUpload />} />
        <Route path="document/:id" element={<DocumentViewer />} />
        <Route path="chat/:id" element={<ChatInterface />} />
        <Route path="reports" element={<Reports />} />
        <Route path="admin" element={<AdminPanel />} />
      </Route>
    </Routes>
  );
}

export default App;

