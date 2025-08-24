import React, { createContext, useContext, useState, useEffect } from 'react'

const SettingsContext = createContext()

export const useSettings = () => {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider')
  }
  return context
}

export const SettingsProvider = ({ children }) => {
  const [selectedModel, setSelectedModel] = useState('gpt-4o-mini')
  const [availableModels, setAvailableModels] = useState(['gpt-4o-mini', 'gpt-4o', 'gpt-4o-mini'])

  useEffect(() => {
    const saved = localStorage.getItem('selectedModel')
    if (saved) {
      setSelectedModel(saved)
    }
  }, [])

  const updateSelectedModel = (model) => {
    setSelectedModel(model)
    localStorage.setItem('selectedModel', model)
  }

  return (
    <SettingsContext.Provider value={{
      selectedModel,
      setSelectedModel: updateSelectedModel,
      availableModels,
      setAvailableModels
    }}>
      {children}
    </SettingsContext.Provider>
  )
}