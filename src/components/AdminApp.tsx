import React from "react"
import { Routes, Route, Navigate} from "react-router-dom"
import { CandidateManagement } from "./AdminPages/candidate-management"
import { AddCandidate } from "./AdminPages/add-candidate"
import { QuestionBank } from "./AdminPages/question-bank"
import { AddQuestion } from "./AdminPages/add-question"
import { AssessmentManagement } from "./AdminPages/assessment-management"
import { CreateAssessment } from "./AdminPages/create-assessment"
import { ResultsAnalytics } from "./AdminPages/results-analytics"
import { BulkUpload } from "./AdminPages/bulk-upload"
import { ImportCandidates } from "./AdminPages/import-candidates"
import { ImportQuestions } from "./AdminPages/import-questions"
import { CreateAIAssessment } from "./AdminPages/create-ai-assessment"
import { AssessmentDetails } from "./AdminPages/assessment-details"
import { AssignAssessment } from "./AdminPages/assign-assessment"
import { AssessmentResults } from "./AdminPages/assessment-results"
import { CandidateSubmission } from "./AdminPages/candidate-submission"
import { CandidateResultsProfile } from "./AdminPages/candidate-results-profile"
import { AdminLayout } from "./AdminPages/admin-layout"
import { AdminDashboard } from "./AdminPages/admin-dashboard"

export function AdminApp() {
  return (
    <Routes>
      <Route
        path="/my-admin/dashboard"
        element={
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/candidates"
        element={
          <AdminLayout>
            <CandidateManagement />
          </AdminLayout>
        }
      />
      <Route
        path="/my-admin/candidates/add"
        element={
          <AdminLayout>
            <AddCandidate />
          </AdminLayout>
        }
      />
      <Route
        path="/my-admin/candidates/import"
        element={
          <AdminLayout>
            <ImportCandidates />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/questions"
        element={
          <AdminLayout>
            <QuestionBank />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/question/add"
        element={
          <AdminLayout>
            <AddQuestion />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/question/:id/edit"
        element={
          <AdminLayout>
            <AddQuestion />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/questions/import"
        element={
          <AdminLayout>
            <ImportQuestions />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/assessments"
        element={
          <AdminLayout>
            <AssessmentManagement />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/assessment/:id"
        element={
          <AdminLayout>
            <AssessmentDetails />
          </AdminLayout>
        }
      />
      <Route
        path="/my-admin/assessment/:id/candidate/:id"
        element={
          <AdminLayout>
            <CandidateSubmission />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/assessment/:id/assign"
        element={
          <AdminLayout>
            <AssignAssessment />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/assessment/:id/edit"
        element={
          <AdminLayout>
            <CreateAssessment />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/assessment/create"
        element={
          <AdminLayout>
            <CreateAssessment />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/ai-assessments/create"
        element={
          <AdminLayout>
            <CreateAIAssessment />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/results"
        element={
          <AdminLayout>
            <ResultsAnalytics />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/results/candidate/:id"
        element={
          <AdminLayout>
            <CandidateResultsProfile />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/results/assessment/:id"
        element={
          <AdminLayout>
            <AssessmentResults />
          </AdminLayout>
        }
      />

      <Route
        path="/my-admin/bulk-upload"
        element={
          <AdminLayout>
            <BulkUpload />
          </AdminLayout>
        }
      />

      <Route path="*" element={<Navigate to="/my-admin/dashboard" replace />} />
    </Routes>
  )
}
