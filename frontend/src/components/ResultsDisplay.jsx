import React, { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { Copy, Download, FileText, User } from 'lucide-react'

const ResultsDisplay = ({ results }) => {
  const [activeTab, setActiveTab] = useState('clinician')
  const [viewFormat, setViewFormat] = useState('markdown')
  const [copied, setCopied] = useState('')

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(type)
      setTimeout(() => setCopied(''), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const downloadFile = (content, filename, type = 'text/markdown') => {
    const element = document.createElement('a')
    const file = new Blob([content], { type })
    element.href = URL.createObjectURL(file)
    element.download = filename
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const tabs = [
    { id: 'clinician', name: 'Clinician Summary', icon: FileText },
    { id: 'patient', name: 'Patient Instructions', icon: User },
    { id: 'details', name: 'Details & Quality', icon: FileText }
  ]

  return (
    <div className="h-full">
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 text-sm font-medium border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4 mr-2" />
                {tab.name}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="p-4">
        {activeTab === 'clinician' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-4">
                <h3 className="text-lg font-medium text-gray-900">Clinician Summary</h3>
                <div className="flex space-x-1">
                  <button
                    onClick={() => setViewFormat('markdown')}
                    className={`px-2 py-1 text-xs rounded ${
                      viewFormat === 'markdown' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Markdown
                  </button>
                  <button
                    onClick={() => setViewFormat('html')}
                    className={`px-2 py-1 text-xs rounded ${
                      viewFormat === 'html' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    HTML
                  </button>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => copyToClipboard(
                    viewFormat === 'html' && results.clinician_summary_html 
                      ? results.clinician_summary_html 
                      : results.clinician_summary_md, 
                    'clinician'
                  )}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Copy className="h-3 w-3 mr-1" />
                  {copied === 'clinician' ? 'Copied!' : 'Copy'}
                </button>
                <button
                  onClick={() => downloadFile(
                    results.clinician_summary_md, 
                    'discharge_summary_clinician.md',
                    'text/markdown'
                  )}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Download className="h-3 w-3 mr-1" />
                  MD
                </button>
                {results.clinician_summary_html && (
                  <button
                    onClick={() => downloadFile(
                      results.clinician_summary_html, 
                      'discharge_summary_clinician.html',
                      'text/html'
                    )}
                    className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                  >
                    <Download className="h-3 w-3 mr-1" />
                    HTML
                  </button>
                )}
              </div>
            </div>
            <div className="prose prose-sm max-w-none bg-gray-50 rounded-lg p-4 max-h-80 overflow-y-auto">
              {viewFormat === 'html' && results.clinician_summary_html ? (
                <div dangerouslySetInnerHTML={{ __html: results.clinician_summary_html }} />
              ) : (
                <ReactMarkdown>{results.clinician_summary_md}</ReactMarkdown>
              )}
            </div>
          </div>
        )}

        {activeTab === 'patient' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-4">
                <h3 className="text-lg font-medium text-gray-900">Patient Instructions</h3>
                <div className="flex space-x-1">
                  <button
                    onClick={() => setViewFormat('markdown')}
                    className={`px-2 py-1 text-xs rounded ${
                      viewFormat === 'markdown' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Markdown
                  </button>
                  <button
                    onClick={() => setViewFormat('html')}
                    className={`px-2 py-1 text-xs rounded ${
                      viewFormat === 'html' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    HTML
                  </button>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => copyToClipboard(
                    viewFormat === 'html' && results.patient_instructions_html 
                      ? results.patient_instructions_html 
                      : results.patient_instructions_md, 
                    'patient'
                  )}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Copy className="h-3 w-3 mr-1" />
                  {copied === 'patient' ? 'Copied!' : 'Copy'}
                </button>
                <button
                  onClick={() => downloadFile(
                    results.patient_instructions_md, 
                    'patient_instructions.md',
                    'text/markdown'
                  )}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Download className="h-3 w-3 mr-1" />
                  MD
                </button>
                {results.patient_instructions_html && (
                  <button
                    onClick={() => downloadFile(
                      results.patient_instructions_html, 
                      'patient_instructions.html',
                      'text/html'
                    )}
                    className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                  >
                    <Download className="h-3 w-3 mr-1" />
                    HTML
                  </button>
                )}
              </div>
            </div>
            <div className="prose prose-sm max-w-none bg-gray-50 rounded-lg p-4 max-h-80 overflow-y-auto">
              {viewFormat === 'html' && results.patient_instructions_html ? (
                <div dangerouslySetInnerHTML={{ __html: results.patient_instructions_html }} />
              ) : (
                <ReactMarkdown>{results.patient_instructions_md}</ReactMarkdown>
              )}
            </div>
          </div>
        )}

        {activeTab === 'details' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-md font-medium text-gray-900 mb-3">Medication Reconciliation</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(results.med_reconciliation).map(([category, items]) => (
                  <div key={category} className="bg-gray-50 rounded-lg p-3">
                    <h5 className="text-sm font-medium text-gray-800 mb-2 capitalize">
                      {category.replace('_', ' ')} ({items.length})
                    </h5>
                    {items.length > 0 ? (
                      <ul className="text-xs text-gray-600 space-y-1">
                        {items.map((item, index) => (
                          <li key={index}>
                            {item.drug || item.item || 'No details'}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-gray-500">None</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-3">Quality Checks</h4>
              <div className="bg-gray-50 rounded-lg p-4">
                {Object.entries(results.quality_checks).map(([check, passed]) => (
                  <div key={check} className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-700 capitalize">
                      {check.replace(/_/g, ' ')}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      passed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {passed ? '✓ Pass' : '✗ Fail'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {results.coding_suggestions && (
              <div>
                <h4 className="text-md font-medium text-gray-900 mb-3">ICD-10 Coding Suggestions</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  {results.coding_suggestions.principal_icd10 && (
                    <div className="mb-2">
                      <span className="text-sm font-medium text-gray-700">Principal: </span>
                      <span className="text-sm text-gray-600">{results.coding_suggestions.principal_icd10}</span>
                    </div>
                  )}
                  {results.coding_suggestions.secondary_icd10?.length > 0 && (
                    <div>
                      <span className="text-sm font-medium text-gray-700">Secondary: </span>
                      <span className="text-sm text-gray-600">
                        {results.coding_suggestions.secondary_icd10.join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ResultsDisplay