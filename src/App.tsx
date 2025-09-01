import React from 'react';
import { Database, AlertCircle } from 'lucide-react';
import { useAuth } from './hooks/useAuth';
import { AuthPage } from './components/Auth/AuthPage';
import { Dashboard } from './components/Dashboard/Dashboard';
import { Header } from './components/Dashboard/Header';
import { supabase } from './lib/supabase';

function App() {
  const { user, loading } = useAuth();

  // Show setup message if Supabase is not configured
  if (!supabase) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-emerald-50 flex items-center justify-center p-4">
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/20 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mx-auto mb-6 flex items-center justify-center">
            <Database className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Setup Required</h1>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-2 text-yellow-800">
              <AlertCircle className="w-5 h-5" />
              <span className="font-medium">Supabase Configuration Missing</span>
            </div>
            <p className="text-yellow-700 text-sm mt-2">
              Please click "Connect to Supabase" in the top right corner to set up your database.
            </p>
          </div>
          <div className="text-left space-y-3 text-sm text-gray-600">
            <p><strong>What you'll get:</strong></p>
            <ul className="space-y-1 ml-4">
              <li>• Secure user authentication</li>
              <li>• Real-time task synchronization</li>
              <li>• Data persistence and backup</li>
              <li>• Multi-device access</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading BTaskFlow...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Dashboard />
    </div>
  );
}

export default App;