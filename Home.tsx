import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, BarChart2, Users, Award } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { useAuth } from '../context/AuthContext';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();
  
  return (
    <Layout>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl shadow-xl overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:flex lg:gap-x-10">
          <div className="lg:w-1/2">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
              Empower your decisions with data
            </h1>
            <p className="mt-6 text-xl text-blue-100 max-w-3xl">
              Our comprehensive Decision Support System helps you make better choices by analyzing alternatives across multiple criteria with proven decision methods.
            </p>
            <div className="mt-10 flex space-x-4">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="inline-block bg-white py-3 px-6 border border-transparent rounded-md text-base font-medium text-blue-700 hover:bg-blue-50 transition duration-150 ease-in-out"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="inline-block bg-white py-3 px-6 border border-transparent rounded-md text-base font-medium text-blue-700 hover:bg-blue-50 transition duration-150 ease-in-out"
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/login"
                    className="inline-block bg-transparent py-3 px-6 border border-white rounded-md text-base font-medium text-white hover:bg-blue-700 transition duration-150 ease-in-out"
                  >
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="mt-12 lg:mt-0 lg:w-1/2 flex justify-center">
            <img
              src="https://images.pexels.com/photos/7689834/pexels-photo-7689834.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Decision making process"
              className="rounded-lg shadow-2xl"
              width="500"
            />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white rounded-xl shadow-sm mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Key Features
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Everything you need to make better, data-driven decisions
            </p>
          </div>

          <div className="mt-12 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 transition duration-300 hover:shadow-md">
              <div className="text-blue-600 mb-4">
                <CheckCircle size={40} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Multiple Decision Methods</h3>
              <p className="text-gray-600">
                Choose from SAW, TOPSIS, WP, and AHP methods to match your decision complexity.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 transition duration-300 hover:shadow-md">
              <div className="text-blue-600 mb-4">
                <BarChart2 size={40} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Visual Results</h3>
              <p className="text-gray-600">
                Intuitive charts and graphs help you understand complex comparisons at a glance.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 transition duration-300 hover:shadow-md">
              <div className="text-blue-600 mb-4">
                <Users size={40} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Team Collaboration</h3>
              <p className="text-gray-600">
                Share decision matrices with your team for collaborative decision making.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 transition duration-300 hover:shadow-md">
              <div className="text-blue-600 mb-4">
                <Award size={40} />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Weighted Criteria</h3>
              <p className="text-gray-600">
                Assign importance to different criteria for more accurate decision metrics.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-16 bg-gray-50 rounded-xl shadow-sm mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Our decision support process is simple and effective
            </p>
          </div>

          <div className="mt-12 max-w-lg mx-auto grid gap-8 grid-cols-1 lg:max-w-none lg:grid-cols-3">
            <div className="flex flex-col rounded-lg shadow-sm overflow-hidden">
              <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <div className="text-center">
                    <span className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-md text-blue-700 text-xl font-medium mb-4">
                      1
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900">Define Criteria</h3>
                    <p className="mt-3 text-base text-gray-600">
                      Set up your decision criteria and assign weights based on importance.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col rounded-lg shadow-sm overflow-hidden">
              <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <div className="text-center">
                    <span className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-md text-blue-700 text-xl font-medium mb-4">
                      2
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900">Add Alternatives</h3>
                    <p className="mt-3 text-base text-gray-600">
                      Input your decision alternatives and rate them against each criterion.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col rounded-lg shadow-sm overflow-hidden">
              <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <div className="text-center">
                    <span className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-md text-blue-700 text-xl font-medium mb-4">
                      3
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900">Get Results</h3>
                    <p className="mt-3 text-base text-gray-600">
                      Review the calculated results, rankings, and visualized data to make your decision.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-700 rounded-xl shadow-xl overflow-hidden mt-12">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="block">Ready to make better decisions?</span>
            <span className="block text-blue-200 text-xl mt-2">Start using our Decision Support System today.</span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-blue-600 bg-white hover:bg-blue-50"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link
                to="/register"
                className="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-blue-600 bg-white hover:bg-blue-50"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;