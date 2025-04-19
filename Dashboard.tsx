import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Clipboard, FileText, Users, BarChart2, PlusCircle } from 'lucide-react';
import Layout from '../components/layout/Layout';
import Card from '../components/common/Card';
import PageHeader from '../components/common/PageHeader';
import { useAuth } from '../context/AuthContext';
import useDecisionStore from '../store/decisionStore';

const Dashboard: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const { decisions, criteria, alternatives } = useDecisionStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  // Get recent items (last 3)
  const recentDecisions = [...decisions].sort((a, b) => 
    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  ).slice(0, 3);
  
  return (
    <Layout>
      <PageHeader 
        title={`Welcome, ${user?.name}`} 
        description="Here's an overview of your decision support system"
      />
      
      <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-500 rounded-md p-3">
                <Clipboard className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Criteria</dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{criteria.length}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/criteria" className="font-medium text-blue-600 hover:text-blue-500">
                View all
              </Link>
            </div>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-teal-500 rounded-md p-3">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Alternatives</dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{alternatives.length}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/alternatives" className="font-medium text-blue-600 hover:text-blue-500">
                View all
              </Link>
            </div>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-500 rounded-md p-3">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Decisions</dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">{decisions.length}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/decisions" className="font-medium text-blue-600 hover:text-blue-500">
                View all
              </Link>
            </div>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-500 rounded-md p-3">
                <BarChart2 className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">New Decision</dt>
                  <dd>
                    <div className="text-lg font-medium text-gray-900">Create</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/decisions/new" className="font-medium text-blue-600 hover:text-blue-500">
                Get started
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card 
          title="Recent Decisions"
          actions={
            <Link 
              to="/decisions/new" 
              className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              <PlusCircle size={16} className="mr-1" /> New
            </Link>
          }
        >
          {recentDecisions.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {recentDecisions.map((decision) => (
                <li key={decision.id} className="py-4">
                  <div className="flex items-start">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {decision.title}
                      </p>
                      <p className="text-sm text-gray-500">
                        Method: {decision.method.toUpperCase()} · 
                        Criteria: {decision.criteria.length} · 
                        Alternatives: {decision.alternatives.length}
                      </p>
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      <Link
                        to={`/decisions/${decision.id}/detail`}
                        className="font-medium text-blue-600 hover:text-blue-500"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-4 text-center text-gray-500">
              <p>No decisions found. Create your first decision.</p>
            </div>
          )}
        </Card>
        
        <Card title="Quick Actions">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              to="/criteria/new"
              className="relative rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-gray-400 hover:bg-gray-50"
            >
              <div className="flex-shrink-0 bg-blue-100 rounded-md p-2">
                <Clipboard className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">
                  Add New Criterion
                </p>
                <p className="text-sm text-gray-500">
                  Define decision factors
                </p>
              </div>
            </Link>
            
            <Link
              to="/alternatives/new"
              className="relative rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-gray-400 hover:bg-gray-50"
            >
              <div className="flex-shrink-0 bg-teal-100 rounded-md p-2">
                <Users className="h-6 w-6 text-teal-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">
                  Add New Alternative
                </p>
                <p className="text-sm text-gray-500">
                  Add decision options
                </p>
              </div>
            </Link>
            
            <Link
              to="/decisions/new"
              className="relative rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-gray-400 hover:bg-gray-50"
            >
              <div className="flex-shrink-0 bg-purple-100 rounded-md p-2">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">
                  New Decision
                </p>
                <p className="text-sm text-gray-500">
                  Start a new decision process
                </p>
              </div>
            </Link>
            
            <Link
              to="/profile"
              className="relative rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-gray-400 hover:bg-gray-50"
            >
              <div className="flex-shrink-0 bg-green-100 rounded-md p-2">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">
                  Update Profile
                </p>
                <p className="text-sm text-gray-500">
                  Manage your account
                </p>
              </div>
            </Link>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;