import { BrowserRouter, Route, Routes } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import StudentScanPage from "./pages/StudentScanPage";
import OcrConfirmPage from "./pages/OcrConfirmPage";
import ExtraInfoPage from "./pages/ExtraInfoPage";
import EmailVerifyPage from "./pages/EmailVerifyPage";
import CommunityPage from "./pages/CommunityPage";
import ReadPostPage from "./pages/ReadPostPage";
import PreviewPage from "./pages/PreviewPage";
import LandingPage from "./pages/LandingPage";
import OtherSchoolPage from "./pages/OtherSchoolPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 프리뷰 (전체 화면 목록) */}
        <Route path="/preview" element={<PreviewPage />} />

        {/* PC 첫 방문 랜딩 */}
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/other-school" element={<OtherSchoolPage />} />

        {/* 모바일 인증 플로우 */}
        <Route path="/" element={<WelcomePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/student-scan" element={<StudentScanPage />} />
        <Route path="/ocr-confirm" element={<OcrConfirmPage />} />
        <Route path="/extra-info" element={<ExtraInfoPage />} />
        <Route path="/email-verify" element={<EmailVerifyPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* 커뮤니티 */}
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/post/:id" element={<ReadPostPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
