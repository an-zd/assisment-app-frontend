import { Routes, Route, Navigate } from "react-router-dom"
import { CandidateDashboard } from "./CandidatePages/candidate-dashboard"
import { CandidateLayout } from "./CandidatePages/candidate-layout"
import CompletedAssessments from "./CandidatePages/completed-assessments"
import AssessmentResults from "./CandidatePages/assessment-results"
import MyAssessments from "./CandidatePages/my-assessments"
import UpcomingAssessments from "./CandidatePages/upcoming-assessments"
import AssessmentPermissionModal from "./CandidatePages/handle-check-permissions"
import { AssessmentTestInterface } from "./CandidatePages/assessment-test-Interface"

export function CandidateApp() {
  return (
    <Routes>
      <Route
        path="/candidate/dashboard"
        element={
          <CandidateLayout>
            <CandidateDashboard />
          </CandidateLayout>
        }
      />
      
       <Route
        path="/candidate/my-assessments"
        element={
          <CandidateLayout>
            <MyAssessments />
          </CandidateLayout>
        }
      />

       <Route
        path="/candidate/completed"
        element={
          <CandidateLayout>
            <CompletedAssessments />
          </CandidateLayout>
        }
      />

       <Route
        path="/candidate/upcoming"
        element={
          <CandidateLayout>
            <UpcomingAssessments />
          </CandidateLayout>
        }
      />

      <Route
        path="/assessment/:id/result"
        element={
          <CandidateLayout>
            <AssessmentResults/>
          </CandidateLayout>
        }
      />   

       <Route
        path="/assessment/:id/running"
        element={
          <CandidateLayout>
            <AssessmentTestInterface/>
          </CandidateLayout>
        }
      />    
      <Route path="*" element={<Navigate to="/candidate/dashboard" replace />} />
    </Routes>
  )
}
