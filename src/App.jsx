import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";

const Aptitude = lazy(() => import("./pages/Aptitude"));
const Coding = lazy(() => import("./pages/Coding"));
const CodingDetails = lazy(() => import("./pages/CodingDetails"));
const TechnicalInterviewPage = lazy(() => import("./pages/TechnicalInterview"));
const Companies = lazy(() => import("./pages/Companies"));
const CompanyDetailsPage = lazy(() => import("./pages/CompanyDetails"));
const MockTests = lazy(() => import("./pages/MockTests"));
const MockTestDetails = lazy(() => import("./pages/MockTestDetails"));
const InterviewPrepPage = lazy(() => import("./pages/InterviewPrep"));
const Profile = lazy(() => import("./pages/Profile"));
const Progress = lazy(() => import("./pages/Progress"));
const BonusQuiz = lazy(() => import("./pages/BonusQuiz"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />} path="/">
        <Route index element={<Home />} />
        <Route element={<Aptitude />} path="aptitude" />
        <Route element={<Coding />} path="coding" />
        <Route element={<CodingDetails />} path="coding/:questionId" />
        <Route element={<TechnicalInterviewPage />} path="technical-interview" />
        <Route element={<Companies />} path="companies" />
        <Route element={<CompanyDetailsPage />} path="companies/:companyId" />
        <Route element={<MockTests />} path="mock-tests" />
        <Route element={<MockTestDetails />} path="mock-tests/:testId" />
        <Route element={<InterviewPrepPage />} path="interview-prep" />
        <Route element={<Profile />} path="profile" />
        <Route element={<Progress />} path="progress" />
        <Route path="bonus-quiz" element={<BonusQuiz />} />
        <Route element={<NotFound />} path="*" />
      </Route>
    </Routes>
  );
}

export default App;
