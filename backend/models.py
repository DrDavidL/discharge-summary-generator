from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime

class PatientDemo(BaseModel):
    name: Optional[str] = ""
    MRN: Optional[str] = ""
    DOB: Optional[str] = ""
    sex: Optional[str] = ""
    language: Optional[str] = ""
    interpreter_used: Optional[str] = ""

class Encounter(BaseModel):
    admit_dt: Optional[str] = ""
    discharge_dt: Optional[str] = ""
    attending: Optional[str] = ""
    service: Optional[str] = ""
    admit_from: Optional[str] = ""
    disposition: Optional[str] = ""

class Diagnoses(BaseModel):
    principal: Optional[str] = ""
    secondary: List[dict] = []

class Procedure(BaseModel):
    name: Optional[str] = ""
    date: Optional[str] = ""
    findings: Optional[str] = ""

class Consult(BaseModel):
    service: Optional[str] = ""
    key_recs: Optional[str] = ""

class ImagingResult(BaseModel):
    study: Optional[str] = ""
    date: Optional[str] = ""
    impression: Optional[str] = ""

class LabResult(BaseModel):
    test: Optional[str] = ""
    date: Optional[str] = ""
    value: Optional[str] = ""
    trend: Optional[str] = ""

class MicroPathResult(BaseModel):
    specimen: Optional[str] = ""
    result: Optional[str] = ""
    date: Optional[str] = ""

class KeyResults(BaseModel):
    imaging: List[ImagingResult] = []
    labs: List[LabResult] = []
    micro_path: List[MicroPathResult] = []

class Allergy(BaseModel):
    agent: Optional[str] = ""
    reaction: Optional[str] = ""

class Medication(BaseModel):
    drug: Optional[str] = ""
    dose: Optional[str] = ""
    route: Optional[str] = ""
    freq: Optional[str] = ""
    indication: Optional[str] = ""

class DischargeMedication(Medication):
    start_stop_change_reason: Optional[str] = ""

class PendingItem(BaseModel):
    test: Optional[str] = ""
    expected_date: Optional[str] = ""
    followup_responsible: Optional[str] = ""

class Appointment(BaseModel):
    service: Optional[str] = ""
    date_time: Optional[str] = ""
    location: Optional[str] = ""
    contact: Optional[str] = ""

class Followup(BaseModel):
    appointments: List[Appointment] = []
    PCP_name: Optional[str] = ""
    PCP_contact: Optional[str] = ""

class CarePlan(BaseModel):
    diet: Optional[str] = ""
    activity: Optional[str] = ""
    wound_care: Optional[str] = ""
    oxygen_DME: Optional[str] = ""
    home_services: List[str] = []
    return_precautions: List[str] = []
    goals_of_care_code_status: Optional[str] = ""

class SocialNeeds(BaseModel):
    housing: Optional[str] = ""
    transport: Optional[str] = ""
    caregiver: Optional[str] = ""
    financial_pharmacy: Optional[str] = ""

class MedicalInput(BaseModel):
    patient_demo: PatientDemo = PatientDemo()
    encounter: Encounter = Encounter()
    physician_free_text: Optional[str] = ""
    diagnoses: Diagnoses = Diagnoses()
    hospital_course_highlights: List[dict] = []
    procedures: List[Procedure] = []
    consults: List[Consult] = []
    key_results: KeyResults = KeyResults()
    comorbidities: List[str] = []
    complications: List[str] = []
    allergies: List[Allergy] = []
    meds_prior_to_admission: List[Medication] = []
    meds_at_discharge: List[DischargeMedication] = []
    pending_items: List[PendingItem] = []
    followup: Followup = Followup()
    care_plan: CarePlan = CarePlan()
    social_needs: SocialNeeds = SocialNeeds()

class MedReconciliation(BaseModel):
    started: List[dict] = []
    stopped: List[dict] = []
    changed: List[dict] = []
    continued: List[dict] = []

class QualityChecks(BaseModel):
    contains_required_elements: bool
    meds_reconciled: bool
    pending_results_listed: bool
    followup_with_dates_present: bool
    return_precautions_present: bool

class CodingSuggestions(BaseModel):
    principal_icd10: Optional[str] = ""
    secondary_icd10: List[str] = []

class DischargeSummaryResponse(BaseModel):
    clinician_summary_md: str
    patient_instructions_md: str
    clinician_summary_html: Optional[str] = ""
    patient_instructions_html: Optional[str] = ""
    med_reconciliation: MedReconciliation
    pending_items: List[dict] = []
    followup_tasks_for_outpatient_team: List[str] = []
    quality_checks: QualityChecks
    coding_suggestions: CodingSuggestions

class GenerateRequest(BaseModel):
    medical_input: MedicalInput
    model: Optional[str] = "gpt-4o-mini"