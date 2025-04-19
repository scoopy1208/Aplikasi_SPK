import React from 'react';
import { Navigate } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import LoginForm from '../../components/auth/LoginForm';
import { useAuth } from '../../context/AuthContext';

const Login: React.FC = () => {
  const { isAuthenticated } = useAuth();
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
            <p className="mt-2 text-gray-600">
              Sign in to your account to access the Decision Support System
            </p>
          </div>
          
          <LoginForm />
          
          <div className="mt-6 text-center">
            <div className="text-sm">
              <p className="text-gray-500">
                Test credentials:
              </p>
              <p className="text-gray-700">
                Email: admin@example.com<br />
                Password: password123
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Login;