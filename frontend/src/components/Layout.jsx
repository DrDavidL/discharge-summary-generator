import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Settings, FileText } from 'lucide-react'

const Layout = ({ children }) => {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-xl font-semibold text-gray-900">
                Discharge Summary Generator
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  location.pathname === '/'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                Generator
              </Link>
              <Link
                to="/settings"
                className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${
                  location.pathname === '/settings'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Settings className="h-4 w-4 mr-1" />
                Settings
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Warning Banner */}
      <div className="bg-red-50 border-b border-red-200">
        <div className="max-w-7xl mx-auto py-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <p className="text-sm font-medium text-red-800">
                <strong>⚠️ SIMULATION USE ONLY</strong> - No PHI (Protected Health Information) should be submitted
              </p>
              <p className="text-xs text-red-700 mt-1">
                For use in approved classroom instruction only
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 flex-grow">
        {children}
      </main>
      
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-600">
            <p>
              Author: <span className="font-medium">David Liebovitz, MD</span>
            </p>
            <p>
              Built by <span className="font-medium">I.AIM</span> • <span className="font-medium">Northwestern University</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout