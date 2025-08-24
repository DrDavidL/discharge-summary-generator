import React from 'react'
import { useFieldArray } from 'react-hook-form'
import { Plus, Minus } from 'lucide-react'

const FormSection = ({ title, children }) => (
  <div className="mb-6">
    <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>
    <div className="space-y-4">{children}</div>
  </div>
)

const InputField = ({ label, register, name, type = 'text', placeholder = '', rows = 3 }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    {type === 'textarea' ? (
      <textarea
        {...register(name)}
        rows={rows}
        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
        placeholder={placeholder}
      />
    ) : (
      <input
        {...register(name)}
        type={type}
        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
        placeholder={placeholder}
      />
    )}
  </div>
)

const ArrayField = ({ title, fields, append, remove, register, prefix, structure }) => (
  <div>
    <div className="flex items-center justify-between mb-3">
      <h4 className="text-md font-medium text-gray-800">{title}</h4>
      <button
        type="button"
        onClick={() => append(structure)}
        className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded text-blue-600 bg-blue-100 hover:bg-blue-200"
      >
        <Plus className="h-4 w-4 mr-1" />
        Add
      </button>
    </div>
    {fields.map((field, index) => (
      <div key={field.id} className="border border-gray-200 rounded-lg p-4 mb-3">
        <div className="flex justify-between items-start mb-3">
          <span className="text-sm font-medium text-gray-600">#{index + 1}</span>
          <button
            type="button"
            onClick={() => remove(index)}
            className="text-red-600 hover:text-red-800"
          >
            <Minus className="h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Object.keys(structure).map((key) => (
            <InputField
              key={key}
              label={key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              register={register}
              name={`${prefix}.${index}.${key}`}
              placeholder={`Enter ${key.replace(/_/g, ' ')}`}
            />
          ))}
        </div>
      </div>
    ))}
  </div>
)

const MedicalInputForm = ({ form }) => {
  const { register, control } = form
  
  const {
    fields: secondaryFields,
    append: appendSecondary,
    remove: removeSecondary
  } = useFieldArray({
    control,
    name: 'diagnoses.secondary'
  })
  
  const {
    fields: highlightsFields,
    append: appendHighlight,
    remove: removeHighlight
  } = useFieldArray({
    control,
    name: 'hospital_course_highlights'
  })
  
  const {
    fields: proceduresFields,
    append: appendProcedure,
    remove: removeProcedure
  } = useFieldArray({
    control,
    name: 'procedures'
  })
  
  const {
    fields: consultsFields,
    append: appendConsult,
    remove: removeConsult
  } = useFieldArray({
    control,
    name: 'consults'
  })
  
  const {
    fields: imagingFields,
    append: appendImaging,
    remove: removeImaging
  } = useFieldArray({
    control,
    name: 'key_results.imaging'
  })
  
  const {
    fields: labsFields,
    append: appendLab,
    remove: removeLab
  } = useFieldArray({
    control,
    name: 'key_results.labs'
  })
  
  const {
    fields: allergiesFields,
    append: appendAllergy,
    remove: removeAllergy
  } = useFieldArray({
    control,
    name: 'allergies'
  })
  
  const {
    fields: priorMedsFields,
    append: appendPriorMed,
    remove: removePriorMed
  } = useFieldArray({
    control,
    name: 'meds_prior_to_admission'
  })
  
  const {
    fields: dischargeMedsFields,
    append: appendDischargeMed,
    remove: removeDischargeMed
  } = useFieldArray({
    control,
    name: 'meds_at_discharge'
  })

  const {
    fields: appointmentsFields,
    append: appendAppointment,
    remove: removeAppointment
  } = useFieldArray({
    control,
    name: 'followup.appointments'
  })

  return (
    <div className="space-y-6 max-h-96 overflow-y-auto">
      <FormSection title="Patient Demographics">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Patient Name" register={register} name="patient_demo.name" placeholder="John Doe" />
          <InputField label="MRN" register={register} name="patient_demo.MRN" placeholder="123456" />
          <InputField label="Date of Birth" register={register} name="patient_demo.DOB" placeholder="MM/DD/YYYY" />
          <InputField label="Sex" register={register} name="patient_demo.sex" placeholder="M/F" />
          <InputField label="Language" register={register} name="patient_demo.language" placeholder="English" />
          <InputField label="Interpreter Used" register={register} name="patient_demo.interpreter_used" />
        </div>
      </FormSection>

      <FormSection title="Encounter Information">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Admit Date" register={register} name="encounter.admit_dt" placeholder="MM/DD/YYYY" />
          <InputField label="Discharge Date" register={register} name="encounter.discharge_dt" placeholder="MM/DD/YYYY" />
          <InputField label="Attending Physician" register={register} name="encounter.attending" />
          <InputField label="Service" register={register} name="encounter.service" placeholder="Internal Medicine" />
          <InputField label="Admitted From" register={register} name="encounter.admit_from" placeholder="Emergency Department" />
          <InputField label="Disposition" register={register} name="encounter.disposition" placeholder="Home" />
        </div>
      </FormSection>

      <FormSection title="Clinical Information">
        <InputField
          label="Physician Free Text (Clinical Notes)"
          register={register}
          name="physician_free_text"
          type="textarea"
          rows={4}
          placeholder="Enter detailed clinical notes, assessment, and plan..."
        />
        
        <InputField label="Principal Diagnosis" register={register} name="diagnoses.principal" />
        
        <ArrayField
          title="Secondary Diagnoses"
          fields={secondaryFields}
          append={appendSecondary}
          remove={removeSecondary}
          register={register}
          prefix="diagnoses.secondary"
          structure={{ diagnosis: "" }}
        />
        
        <ArrayField
          title="Hospital Course Highlights"
          fields={highlightsFields}
          append={appendHighlight}
          remove={removeHighlight}
          register={register}
          prefix="hospital_course_highlights"
          structure={{ highlight: "" }}
        />
      </FormSection>

      <FormSection title="Procedures & Consults">
        <ArrayField
          title="Procedures"
          fields={proceduresFields}
          append={appendProcedure}
          remove={removeProcedure}
          register={register}
          prefix="procedures"
          structure={{ name: "", date: "", findings: "" }}
        />
        
        <ArrayField
          title="Consults"
          fields={consultsFields}
          append={appendConsult}
          remove={removeConsult}
          register={register}
          prefix="consults"
          structure={{ service: "", key_recs: "" }}
        />
      </FormSection>

      <FormSection title="Key Results">
        <ArrayField
          title="Imaging Studies"
          fields={imagingFields}
          append={appendImaging}
          remove={removeImaging}
          register={register}
          prefix="key_results.imaging"
          structure={{ study: "", date: "", impression: "" }}
        />
        
        <ArrayField
          title="Laboratory Results"
          fields={labsFields}
          append={appendLab}
          remove={removeLab}
          register={register}
          prefix="key_results.labs"
          structure={{ test: "", date: "", value: "", trend: "" }}
        />
      </FormSection>

      <FormSection title="Allergies">
        <ArrayField
          title="Allergies & Adverse Reactions"
          fields={allergiesFields}
          append={appendAllergy}
          remove={removeAllergy}
          register={register}
          prefix="allergies"
          structure={{ agent: "", reaction: "" }}
        />
      </FormSection>

      <FormSection title="Medications">
        <ArrayField
          title="Medications Prior to Admission"
          fields={priorMedsFields}
          append={appendPriorMed}
          remove={removePriorMed}
          register={register}
          prefix="meds_prior_to_admission"
          structure={{ drug: "", dose: "", route: "", freq: "", indication: "" }}
        />
        
        <ArrayField
          title="Discharge Medications"
          fields={dischargeMedsFields}
          append={appendDischargeMed}
          remove={removeDischargeMed}
          register={register}
          prefix="meds_at_discharge"
          structure={{ drug: "", dose: "", route: "", freq: "", indication: "", start_stop_change_reason: "" }}
        />
      </FormSection>

      <FormSection title="Follow-up Care">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <InputField label="PCP Name" register={register} name="followup.PCP_name" />
          <InputField label="PCP Contact" register={register} name="followup.PCP_contact" />
        </div>
        
        <ArrayField
          title="Follow-up Appointments"
          fields={appointmentsFields}
          append={appendAppointment}
          remove={removeAppointment}
          register={register}
          prefix="followup.appointments"
          structure={{ service: "", date_time: "", location: "", contact: "" }}
        />
      </FormSection>

      <FormSection title="Care Plan">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Diet" register={register} name="care_plan.diet" />
          <InputField label="Activity" register={register} name="care_plan.activity" />
          <InputField label="Wound Care" register={register} name="care_plan.wound_care" />
          <InputField label="Oxygen/DME" register={register} name="care_plan.oxygen_DME" />
        </div>
        <InputField
          label="Goals of Care/Code Status"
          register={register}
          name="care_plan.goals_of_care_code_status"
          type="textarea"
          rows={2}
        />
      </FormSection>
    </div>
  )
}

export default MedicalInputForm