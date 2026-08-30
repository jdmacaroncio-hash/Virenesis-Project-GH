import re
from typing import Dict, List, Any, Tuple
from app.config import JOB_REQUIREMENTS, COMPANY_NAME
from app.agent.calendar_tools import (
    create_google_meet_payload,
    generate_qualification_email,
    generate_rejection_email
)

class TalentFlowScreeningAgent:
    """
    Autonomous Senior HR Screening & Recruitment Agent for Virenesis.
    Evaluates candidate profile & resume across the 4 weighted pillars.
    """

    def __init__(self):
        pass

    def evaluate_candidate(
        self,
        candidate_name: str,
        candidate_email: str,
        contact_number: str,
        birthday: str,
        years_of_experience: float,
        position_applied: str,
        resume_text: str
    ) -> Dict[str, Any]:
        """
        Executes Phase 1 & Phase 2 of TalentFlow AI Screening.
        Returns the exact structured JSON output.
        """
        job_info = JOB_REQUIREMENTS.get(position_applied)
        if not job_info:
            # Fallback to general data role if title mismatch
            position_applied = "Data Engineer"
            job_info = JOB_REQUIREMENTS["Data Engineer"]

        normalized_resume = resume_text.lower()
        strengths: List[str] = []
        red_flags_or_gaps: List[str] = []

        # =========================================================
        # Pillar 1: Hard Skills & Technical Alignment (35% weight)
        # =========================================================
        target_skills = job_info.get("hard_skills", [])
        matched_skills = []
        missing_mandatory_skills = []

        for skill in target_skills:
            # Check for skill occurrence in resume text
            pattern = r'\b' + re.escape(skill.lower()) + r'\b'
            if re.search(pattern, normalized_resume):
                matched_skills.append(skill)

        # Base skill match ratio (0 to 100)
        skill_ratio = min(1.0, len(matched_skills) / max(4, len(target_skills) * 0.5))
        hard_skills_raw = int(skill_ratio * 100)

        # Check mandatory requirements specifically
        mandatory_reqs = job_info.get("mandatory_requirements", [])
        mandatory_met_count = 0

        for req in mandatory_reqs:
            req_lower = req.lower()
            keywords = [w for w in re.findall(r'\b[a-zA-Z]{3,}\b', req_lower) if w not in ['experience', 'with', 'and', 'for', 'the', 'skills', 'hands', 'strong']]
            matched_kws = [kw for kw in keywords if kw in normalized_resume]
            if len(matched_kws) >= max(1, len(keywords) // 2):
                mandatory_met_count += 1
            else:
                missing_mandatory_skills.append(req)

        if matched_skills:
            strengths.append(f"Demonstrates hands-on proficiency in key core tools: {', '.join(matched_skills[:5])}")
        
        if len(matched_skills) < 3:
            red_flags_or_gaps.append(f"Low coverage of core technical stack for {position_applied}")

        # Scale raw score to 35% weight
        hard_skills_weighted = round((hard_skills_raw / 100.0) * 35.0, 1)

        # =========================================================
        # Pillar 2: Relevant Work Experience & Impact (35% weight)
        # =========================================================
        min_years = job_info.get("min_years_experience", 2)
        exp_score_raw = 0

        # Years evaluation
        if years_of_experience >= min_years + 2:
            exp_score_raw = 95
            strengths.append(f"Strong industry tenure with {years_of_experience} years of experience (exceeds {min_years}+ years benchmark)")
        elif years_of_experience >= min_years:
            exp_score_raw = 80
            strengths.append(f"Meets seniority benchmark with {years_of_experience} years of relevant industry experience")
        elif years_of_experience >= min_years - 1:
            exp_score_raw = 55
            red_flags_or_gaps.append(f"Tenure is slightly below required threshold ({years_of_experience} years vs {min_years} years mandatory)")
        else:
            exp_score_raw = 30
            red_flags_or_gaps.append(f"Insufficient relevant work experience ({years_of_experience} years vs {min_years}+ years required)")

        # Check for impact action verbs and metrics (% increase, $ saved, latency reduction, pipelines built)
        impact_patterns = [r'\d+%', r'\$\d+', r'reduced', r'optimized', r'scaled', r'automated', r'architected', r'improved', r'delivered', r'deployed']
        impact_hits = [p for p in impact_patterns if re.search(r'\b' + p + r'\b', normalized_resume)]
        if len(impact_hits) >= 3:
            exp_score_raw = min(100, exp_score_raw + 10)
            strengths.append("Resume highlights clear, quantifiable business impact and measurable achievements")
        elif len(impact_hits) == 0 and exp_score_raw > 40:
            exp_score_raw -= 10
            red_flags_or_gaps.append("Lacks quantifiable metrics and measurable project outcomes in employment history")

        experience_weighted = round((exp_score_raw / 100.0) * 35.0, 1)

        # =========================================================
        # Pillar 3: Education & Certifications (15% weight)
        # =========================================================
        edu_keywords = job_info.get("preferred_education", [])
        edu_matched = [e for e in edu_keywords if e.lower() in normalized_resume]
        degree_patterns = ["bachelor", "master", "phd", "b.s", "m.s", "degree", "university", "college", "institute"]
        has_degree = any(d in normalized_resume for d in degree_patterns)
        
        cert_patterns = ["certified", "certification", "aws certified", "google cloud certified", "azure", "coursera", "deeplearning.ai", "databricks"]
        has_certs = any(c in normalized_resume for c in cert_patterns)

        edu_raw = 50  # baseline
        if has_degree and edu_matched:
            edu_raw = 95
            strengths.append(f"Formal educational background in {', '.join(edu_matched[:2])}")
        elif has_degree:
            edu_raw = 80
            strengths.append("Holds a verified relevant university degree")
        elif has_certs:
            edu_raw = 70
            strengths.append("Demonstrates continuous self-learning through verified industry certifications")
        else:
            edu_raw = 45
            red_flags_or_gaps.append("No explicit university degree or specialized certifications identified")

        if has_certs and edu_raw < 95:
            edu_raw = min(100, edu_raw + 10)

        education_weighted = round((edu_raw / 100.0) * 15.0, 1)

        # =========================================================
        # Pillar 4: Application Form & Culture/Values Alignment (15% weight)
        # =========================================================
        culture_kws = job_info.get("culture_alignment_keywords", [])
        culture_matched = [k for k in culture_kws if k.lower() in normalized_resume]

        # Form completeness check
        form_complete = bool(candidate_name and candidate_email and contact_number and birthday and years_of_experience is not None)
        
        form_raw = 70
        if form_complete and len(culture_matched) >= 2:
            form_raw = 95
            strengths.append(f"High cultural alignment with emphasis on {', '.join(culture_matched[:2])}")
        elif form_complete:
            form_raw = 80
        else:
            form_raw = 40
            red_flags_or_gaps.append("Incomplete candidate application submission metadata")

        form_alignment_weighted = round((form_raw / 100.0) * 15.0, 1)

        # =========================================================
        # Total Qualification Score & Decision
        # =========================================================
        total_score = round(hard_skills_weighted + experience_weighted + education_weighted + form_alignment_weighted, 1)
        # Convert total to int or 1-decimal
        total_score_int = int(round(total_score))

        # Check all mandatory criteria
        all_mandatory_met = (len(missing_mandatory_skills) <= 1) and (years_of_experience >= (min_years - 0.5)) and (hard_skills_raw >= 60)

        is_qualified = (total_score_int >= 75) and all_mandatory_met

        if not is_qualified:
            decision = "DISQUALIFIED"
            status_updated = "SCREENING_REJECTED"
            google_meet_requested = False
            
            # If rejected, specify clear reason
            rejection_reasons = []
            if years_of_experience < min_years:
                rejection_reasons.append(f"Minimum required experience is {min_years} years for {position_applied} (submitted {years_of_experience} years).")
            if hard_skills_raw < 60:
                rejection_reasons.append(f"Required technical skill competency for {position_applied} was not sufficiently demonstrated.")
            if missing_mandatory_skills:
                rejection_reasons.append(f"Missing core competencies: {', '.join(missing_mandatory_skills[:2])}.")
            if not rejection_reasons:
                rejection_reasons.append(f"Overall composite screening score ({total_score_int}/100) falls below our threshold bar of 75/100.")

            email_draft = generate_rejection_email(
                candidate_name=candidate_name,
                candidate_email=candidate_email,
                position_applied=position_applied,
                reasons=rejection_reasons
            )
            meet_payload = None
        else:
            decision = "QUALIFIED"
            status_updated = "INTERVIEW_SCHEDULED"
            google_meet_requested = True
            
            meet_payload = create_google_meet_payload(
                candidate_name=candidate_name,
                candidate_email=candidate_email,
                position_applied=position_applied
            )
            email_draft = generate_qualification_email(
                candidate_name=candidate_name,
                candidate_email=candidate_email,
                position_applied=position_applied,
                meet_payload=meet_payload
            )

        # Ensure strengths and gaps are clean
        if not strengths:
            strengths.append("Submitted a complete application for review")
        if not red_flags_or_gaps and not is_qualified:
            red_flags_or_gaps.append("Candidate did not meet composite threshold of 75 points")
        elif not red_flags_or_gaps:
            red_flags_or_gaps.append("No critical red flags observed during screening")

        # Assemble exact structured JSON specification
        output = {
            "candidate_name": candidate_name,
            "candidate_email": candidate_email,
            "position_applied": position_applied,
            "evaluation": {
                "hard_skills_score": int(hard_skills_weighted),
                "experience_score": int(experience_weighted),
                "education_score": int(education_weighted),
                "form_alignment_score": int(form_alignment_weighted),
                "total_score": total_score_int,
                "decision": decision,
                "strengths": strengths,
                "red_flags_or_gaps": red_flags_or_gaps
            },
            "action_taken": {
                "status_updated": status_updated,
                "google_meet_requested": google_meet_requested,
                "google_meet_details": meet_payload,
                "email_draft": email_draft
            }
        }

        return output

# Singleton instance
screening_agent = TalentFlowScreeningAgent()
