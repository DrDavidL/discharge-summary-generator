import axios from 'axios'

export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const generateDischargeSummary = async (medicalInput, model = 'gpt-4o-mini') => {
  const response = await api.post('/generate-discharge-summary', {
    medical_input: medicalInput,
    model: model
  })
  return response.data
}