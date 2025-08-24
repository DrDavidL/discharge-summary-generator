import React, { useEffect } from 'react'
import { useSettings } from '../contexts/SettingsContext'
import { api } from '../services/api'

const Settings = () => {
  const { selectedModel, setSelectedModel, availableModels, setAvailableModels } = useSettings()

  useEffect(() => {
    const fetchModels = async () => {
      try {
        const response = await api.get('/models')
        setAvailableModels(response.data.models)
      } catch (error) {
        console.error('Error fetching models:', error)
      }
    }
    fetchModels()
  }, [setAvailableModels])

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Settings</h2>
          <p className="mt-1 text-sm text-gray-500">
            Configure your discharge summary generator preferences
          </p>
        </div>
        
        <div className="px-6 py-4">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                AI Model Selection
              </label>
              <div className="space-y-3">
                {availableModels.map((model) => (
                  <label key={model} className="flex items-center">
                    <input
                      type="radio"
                      name="model"
                      value={model}
                      checked={selectedModel === model}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-3 text-sm text-gray-900">
                      {model}
                      {model === 'gpt-4o-mini' && (
                        <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          Default
                        </span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Select the AI model to use for generating discharge summaries. 
                GPT-4o-mini is the default and most cost-effective option.
              </p>
            </div>
          </div>
        </div>
        
        <div className="px-6 py-4 bg-gray-50 rounded-b-lg">
          <p className="text-sm text-gray-600">
            Settings are automatically saved when changed.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Settings