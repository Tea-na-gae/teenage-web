import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { colors } from "../style/tokens";

interface ScreenCard {
  step: number;
  title: string;
  description: string;
  route: string;
  device: "mobile" | "pc";
  badge?: string;
}

const SCREENS: ScreenCard[] = [
  // PC 랜딩 플로우
  {
    step: 1, title: "첫 방문 (PC)", description: "디지텍고 / 타학교 / 로그인 선택",
    route: "/landing", device: "pc", badge: "PC 랜딩",
  },
  {
    step: 2, title: "타학교 안내 (PC)", description: "서비스 이용 불가 안내",
    route: "/other-school", device: "pc",
  },
  // 모바일 인증 플로우
  {
    step: 3, title: "계열 선택", description: "게임개발 / 인공지능 계열 선택",
    route: "/", device: "mobile", badge: "모바일 인증",
  },
  {
    step: 4, title: "회원가입", description: "이메일·아이디·비밀번호 입력",
    route: "/register", device: "mobile",
  },
  {
    step: 5, title: "학생증 스캔", description: "OCR 촬영 — 준비/처리중/에러 3단계",
    route: "/student-scan", device: "mobile",
  },
  {
    step: 6, title: "OCR 결과 확인", description: "이름·학번·학과·생년월일 확인 및 수정",
    route: "/ocr-confirm", device: "mobile",
  },
  {
    step: 7, title: "추가정보 입력", description: "닉네임·이메일 입력",
    route: "/extra-info", device: "mobile",
  },
  {
    step: 8, title: "이메일 인증", description: "6자리 인증번호 (테스트: 123456)",
    route: "/email-verify", device: "mobile",
  },
  {
    step: 9, title: "로그인", description: "아이디·비밀번호 로그인",
    route: "/login", device: "mobile",
  },
  // 커뮤니티 (PC)
  {
    step: 10, title: "커뮤니티 게시판", description: "게시글 목록, 검색, 카테고리",
    route: "/community", device: "pc", badge: "커뮤니티",
  },
  {
    step: 11, title: "게시글 상세", description: "본문·추천·비추천·댓글",
    route: "/post/1", device: "pc",
  },
];

/** 전체 화면 프리뷰 페이지 (/preview) */
const PreviewPage = () => {
  const navigate = useNavigate();

  return (
    <Page>
      <PageTitle>🖥️ 전체 화면 목록</PageTitle>
      <PageSub>클릭하면 해당 화면으로 이동합니다</PageSub>

      <Grid>
        {SCREENS.map((s) => (
          <Card key={s.step} onClick={() => navigate(s.route)}>
            <CardTop>
              <StepBadge>{s.step}</StepBadge>
              {s.badge && <TagBadge>{s.badge}</TagBadge>}
              <DeviceBadge device={s.device}>
                {s.device === "mobile" ? "📱 모바일" : "🖥️ PC"}
              </DeviceBadge>
            </CardTop>

            <MockScreen device={s.device}>
              <MockLabel>{s.title}</MockLabel>
            </MockScreen>

            <CardTitle>{s.title}</CardTitle>
            <CardDesc>{s.description}</CardDesc>
            <CardRoute>{s.route}</CardRoute>
          </Card>
        ))}
      </Grid>

      <FlowSection>
        <FlowTitle>인증 플로우 순서</FlowTitle>
        <FlowRow>
          {SCREENS.filter((s) => s.device === "mobile").map((s, i, arr) => (
            <>
              <FlowChip key={s.step} onClick={() => navigate(s.route)}>
                {s.step}. {s.title}
              </FlowChip>
              {i < arr.length - 1 && <FlowArrow key={`arrow-${s.step}`}>→</FlowArrow>}
            </>
          ))}
        </FlowRow>
      </FlowSection>
    </Page>
  );
};

export default PreviewPage;

const Page = styled.div`
  min-height: 100vh;
  background: #f0f0f5;
  padding: 48px 60px;
  font-family: "Pretendard", sans-serif;
`;

const PageTitle = styled.h1`
  font-size: 28px;
  font-weight: 800;
  color: ${colors.dark};
  margin: 0 0 8px;
`;

const PageSub = styled.p`
  font-size: 15px;
  color: ${colors.gray};
  margin: 0 0 40px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 60px;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(91,88,235,0.12);
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
`;

const StepBadge = styled.div`
  width: 24px;
  height: 24px;
  background: ${colors.primary};
  color: #fff;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const TagBadge = styled.div`
  font-size: 11px;
  padding: 2px 8px;
  background: #f0efff;
  color: ${colors.primary};
  border-radius: 20px;
  font-weight: 600;
`;

const DeviceBadge = styled.div<{ device: "mobile" | "pc" }>`
  font-size: 11px;
  padding: 2px 8px;
  background: ${({ device }) => (device === "mobile" ? "#fff0f0" : "#f0f8ff")};
  color: ${({ device }) => (device === "mobile" ? "#e55" : "#3a8")};
  border-radius: 20px;
  font-weight: 600;
  margin-left: auto;
`;

const MockScreen = styled.div<{ device: "mobile" | "pc" }>`
  width: 100%;
  height: ${({ device }) => (device === "mobile" ? "120px" : "80px")};
  background: ${colors.lightGray};
  border-radius: 10px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: ${({ device }) =>
    device === "mobile"
      ? "3px solid #ddd"
      : "2px solid #ddd"};
`;

const MockLabel = styled.span`
  font-size: 13px;
  color: ${colors.gray};
  font-weight: 500;
`;

const CardTitle = styled.div`
  font-size: 15px;
  font-weight: 700;
  color: ${colors.dark};
  margin-bottom: 4px;
`;

const CardDesc = styled.div`
  font-size: 12px;
  color: ${colors.gray};
  margin-bottom: 8px;
  line-height: 1.5;
`;

const CardRoute = styled.div`
  font-size: 11px;
  color: ${colors.primary};
  font-family: monospace;
`;

const FlowSection = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 28px 32px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
`;

const FlowTitle = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: ${colors.dark};
  margin: 0 0 16px;
`;

const FlowRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

const FlowChip = styled.div`
  padding: 6px 14px;
  background: #f0efff;
  color: ${colors.primary};
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  &:hover { background: ${colors.primary}; color: #fff; }
`;

const FlowArrow = styled.span`
  color: ${colors.gray};
  font-size: 16px;
`;
