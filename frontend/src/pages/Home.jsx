import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSettings } from '../contexts/SettingsContext'
import { generateDischargeSummary } from '../services/api'
import { Loader2, Download, FileText } from 'lucide-react'
import MedicalInputForm from '../components/MedicalInputForm'
import ResultsDisplay from '../components/ResultsDisplay'

const Home = () => {
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)
  const { selectedModel } = useSettings()
  
  const form = useForm({
    defaultValues: {
      patient_demo: {
        name: '',
        MRN: '',
        DOB: '',
        sex: '',
        language: '',
        interpreter_used: ''
      },
      encounter: {
        admit_dt: '',
        discharge_dt: '',
        attending: '',
        service: '',
        admit_from: '',
        disposition: ''
      },
      physician_free_text: '',
      diagnoses: {
        principal: '',
        secondary: []
      },
      hospital_course_highlights: [],
      procedures: [],
      consults: [],
      key_results: {
        imaging: [],
        labs: [],
        micro_path: []
      },
      comorbidities: [],
      complications: [],
      allergies: [],
      meds_prior_to_admission: [],
      meds_at_discharge: [],
      pending_items: [],
      followup: {
        appointments: [],
        PCP_name: '',
        PCP_contact: ''
      },
      care_plan: {
        diet: '',
        activity: '',
        wound_care: '',
        oxygen_DME: '',
        home_services: [],
        return_precautions: [],
        goals_of_care_code_status: ''
      },
      social_needs: {
        housing: '',
        transport: '',
        caregiver: '',
        financial_pharmacy: ''
      }
    }
  })

  const onSubmit = async (data) => {
    setIsGenerating(true)
    setError(null)
    
    try {
      const result = await generateDischargeSummary(data, selectedModel)
      setResults(result)
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred while generating the discharge summary')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Generate Discharge Summary</h1>
        <p className="mt-2 text-gray-600">
          Fill in the medical information below to generate a comprehensive discharge summary.
          Fields are optional - leave blank if information is not available.
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error</h3>
              <div className="mt-2 text-sm text-red-700">
                {error}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Medical Information</h2>
            <div className="text-sm text-gray-500">
              Model: <span className="font-medium">{selectedModel}</span>
            </div>
          </div>
          
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <MedicalInputForm form={form} />
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full flex justify-center items-center px-4 py-3 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5" />
                    Generating Summary...
                  </>
                ) : (
                  <>
                    <FileText className="-ml-1 mr-3 h-5 w-5" />
                    Generate Discharge Summary
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Generated Summary</h2>
          
          {results ? (
            <ResultsDisplay results={results} />
          ) : (
            <div className="text-center py-12">
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-sm font-medium text-gray-900">No summary generated yet</h3>
              <p className="mt-2 text-sm text-gray-500">
                Fill out the form and click "Generate Discharge Summary" to see results here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Home