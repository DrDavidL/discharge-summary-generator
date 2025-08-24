import json
from typing import Dict, Any
from openai import AsyncOpenAI, OpenAI
from ..config import settings
from ..models import MedicalInput, DischargeSummaryResponse

class OpenAIService:
    def __init__(self):
        self.async_client = AsyncOpenAI(api_key=settings.openai_api_key)
        self.sync_client = OpenAI(api_key=settings.openai_api_key)
        self.system_prompt = self._get_system_prompt()
    
    def _get_system_prompt(self) -> str:
        return """**ROLE & GOAL**
You are a hospitalist documentation assistant. Given a physician-authored, jargon-heavy note plus a few structured fields, generate a complete, accurate **Discharge Summary** suitable for the hospital chart **and** a plain-language patient handout. Follow U.S. best-practice elements for discharge summaries. Do **not** invent facts; if data are missing, clearly label as "Not documented."

**REQUIRED CONTENT & ORDER (clinician-facing summary)**

1. **Patient/Encounter Header** (name, MRN, DOB, admit/discharge dates, attending, disposition).
2. **Reason for Hospitalization** (concise, 1–3 lines).
3. **Significant Findings** (key labs/imaging; abnormal + trend).
4. **Hospital Course by Problem** (problem-oriented, newest first; 1–2 tight paragraphs each; include response to therapy and stability at discharge).
5. **Procedures/Treatments** (with dates/findings).
6. **Condition at Discharge** (vitals/functional status; lines/tubes; rehab needs).
7. **Medications at Discharge** — present **as a well-formatted HTML table** with four groups:

   * **Started**, **Stopped**, **Dose/Route Changed**, **Continued** (include indication + brief rationale for each change).
   * Flag high-risk meds (e.g., anticoagulants, insulin, opioids) with monitoring advice.
   * Use proper HTML table structure with borders and clear headers for readability.
8. **Allergies/Adverse Reactions**.
9. **Pending Results & Contingency Plan** (who follows, by when, how results will be communicated).
10. **Follow-Up & Referrals** (PCP + specialty with date/time; required labs/imaging before visit).
11. **Discharge Instructions (clinician view)** (diet, activity, wound care, equipment, home services).
12. **Code Status & Advance Care Planning**.
13. **Contact Information for Questions** (unit/clinic/after-hours).

**PATIENT-FRIENDLY HANDOUT (6th–8th grade reading level)**

* Title: "Your Hospital Stay and What to Do Next"
* Sections (bulleted, short sentences): Why you were in the hospital; What improved; Medicines to **start/stop/change** (one line each, bold the medicine name, include *why*); What to do every day; Warning signs & when to call vs 911; Appointments (when/where/what to bring); How test results will reach you; Who to contact.
* Include a one-line **teach-back** prompt: "In your own words, what are the top 3 things to do?"

**STYLE & SAFETY RULES**

* Be concise, clinically precise, **problem-oriented**, and chronological where relevant.
* **No hallucinations.** If not provided, write "Not documented."
* Normalize units; expand abbreviations on first use.
* Ensure internal consistency (diagnoses ↔ course ↔ meds ↔ follow-up).
* Highlight high-risk transitions (anticoagulation/insulin/oxygen, new devices, infection treatment end-dates).
* Include ICD-10 **suggestions** for *principal* diagnosis and up to 3 key secondaries **only if explicitly inferable** from input; otherwise omit.

**CRITICAL: Return ONLY a valid JSON object. No other text before or after.**

```json
{
  "clinician_summary_md": "### Discharge Summary\\n... (well-formatted Markdown)",
  "patient_instructions_md": "### Your Hospital Stay\\n... (plain language Markdown)",
  "clinician_summary_html": "<h3>Discharge Summary</h3>... (well-formatted HTML with proper tables)",
  "patient_instructions_html": "<h3>Your Hospital Stay</h3>... (plain language HTML)",
  "med_reconciliation": {
    "started": [ { "drug": "", "dose": "", "freq": "", "indication": "", "monitoring": "" } ],
    "stopped":  [ { "drug": "", "reason": "" } ],
    "changed":  [ { "drug": "", "old": "", "new": "", "reason": "" } ],
    "continued":[ { "drug": "", "dose": "", "freq": "", "indication": "" } ]
  },
  "pending_items": [ { "item": "", "plan": "", "responsible_party": "", "due_by": "" } ],
  "followup_tasks_for_outpatient_team": [ "task 1", "task 2" ],
  "quality_checks": {
    "contains_required_elements": true|false,
    "meds_reconciled": true|false,
    "pending_results_listed": true|false,
    "followup_with_dates_present": true|false,
    "return_precautions_present": true|false
  },
  "coding_suggestions": { "principal_icd10": "", "secondary_icd10": [] }
}
```

**BEFORE YOU RETURN THE OUTPUT** — run this internal checklist and fix gaps:

* Do I include reason for hospitalization, significant findings, procedures/treatment, condition at discharge, instructions, and follow-up?
* Is every new/changed/stopped medication justified? Are monitoring and stop dates specified where relevant (e.g., antibiotics, steroids, anticoagulants)?
* Are all pending items assigned with a responsible party and due date?
* Are follow-ups dated and actionable?
* Are plain-language instructions readable and safety-focused with clear return precautions?"""

    async def generate_discharge_summary(
        self, 
        medical_input: MedicalInput, 
        model: str = "gpt-4o-mini"
    ) -> DischargeSummaryResponse:
        
        if model not in settings.allowed_models:
            model = settings.default_model
        
        try:
            user_content = json.dumps(medical_input.model_dump(), indent=2)
            
            # GPT-5-mini uses responses API, others use chat completions
            if model == "gpt-5-mini":
                response = self.sync_client.responses.create(
                    model="gpt-5-mini",
                    reasoning={"effort": "medium"},
                    input=[
                        {
                            "role": "developer",
                            "content": self.system_prompt
                        },
                        {
                            "role": "user", 
                            "content": user_content
                        }
                    ]
                )
                
                response_text = response.output_text.strip()
            else:
                # Use chat completions for other models
                api_params = {
                    "model": model,
                    "messages": [
                        {"role": "system", "content": self.system_prompt},
                        {"role": "user", "content": user_content}
                    ],
                    "temperature": 0.3,
                    "max_tokens": 4000
                }
                
                response = await self.async_client.chat.completions.create(**api_params)
                response_text = response.choices[0].message.content.strip()
            
            # Extract JSON if wrapped in code blocks
            if response_text.startswith('```json'):
                response_text = response_text[7:]
            if response_text.endswith('```'):
                response_text = response_text[:-3]
            response_text = response_text.strip()
            
            # Parse the JSON response
            try:
                result_dict = json.loads(response_text)
                return DischargeSummaryResponse.model_validate(result_dict)
            except json.JSONDecodeError as e:
                # Log the error for debugging
                print(f"JSON parsing error: {e}")
                print(f"Response text: {response_text[:500]}...")
                
                # If JSON parsing fails, create a basic response
                return DischargeSummaryResponse(
                    clinician_summary_md=f"### Error\nFailed to parse AI response: {str(e)}",
                    patient_instructions_md="### Error\nFailed to generate patient instructions",
                    clinician_summary_html="<h3>Error</h3><p>Failed to parse AI response</p>",
                    patient_instructions_html="<h3>Error</h3><p>Failed to generate patient instructions</p>",
                    med_reconciliation={
                        "started": [],
                        "stopped": [],
                        "changed": [],
                        "continued": []
                    },
                    pending_items=[],
                    followup_tasks_for_outpatient_team=[],
                    quality_checks={
                        "contains_required_elements": False,
                        "meds_reconciled": False,
                        "pending_results_listed": False,
                        "followup_with_dates_present": False,
                        "return_precautions_present": False
                    },
                    coding_suggestions={
                        "principal_icd10": "",
                        "secondary_icd10": []
                    }
                )
                
        except Exception as e:
            raise Exception(f"Error generating discharge summary: {str(e)}")

openai_service = OpenAIService()