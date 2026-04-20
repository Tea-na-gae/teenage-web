import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import AuthLayout from "../components/AuthLayout";

/** PC 첫 방문 페이지 - 디지텍고 학생 / 타학교 / 로그인 선택 */
const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <AuthLayout
      leftTitle={
        <>
          디지텍 생활을 보다
          <br />
          편하고 즐겁게
        </>
      }
      leftSubtitle={"익명을 보장하는 우리끼리의 커뮤니티\n급식과 시간표, 가정통신문을 한 곳에서!"}
    >
      <Welcome>첫 방문을 환영합니다! 🖐</Welcome>
      <SubText>
        회원가입 과정을 시작합니다
        <br />
        서울디지텍고등학교 학생이신가요?
      </SubText>

      <CardList>
        {/* 디지텍고 학생 */}
        <ChoiceCard primary onClick={() => navigate("/")}>
          <CardTitle>디지텍고 학생이에요!</CardTitle>
          <CardSub>디지텍고 학생 가입</CardSub>
        </ChoiceCard>

        {/* 타학교 학생 */}
        <ChoiceCard onClick={() => navigate("/other-school")}>
          <CardTitle>디지텍고 학생이 아니에요!</CardTitle>
          <CardSub>타학교 학생 가입</CardSub>
        </ChoiceCard>

        {/* 기존 회원 로그인 */}
        <ChoiceCard onClick={() => navigate("/login")}>
          <CardTitle>이미 계정이 있어요!</CardTitle>
          <CardSub>로그인 페이지</CardSub>
        </ChoiceCard>
      </CardList>
    </AuthLayout>
  );
};

export default LandingPage;

const Welcome = styled.h2`
  font-size: 22px;
  font-weight: 800;
  color: #5b58eb;
  margin: 0 0 8px;
`;

const SubText = styled.p`
  font-size: 14px;
  color: #555;
  line-height: 1.6;
  margin: 0 0 28px;
`;

const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const ChoiceCard = styled.button<{ primary?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 18px 20px;
  border-radius: 12px;
  cursor: pointer;
  text-align: left;
  transition: box-shadow 0.15s;

  background: #fff;
  border: ${({ primary }) =>
    primary ? "2.5px solid #5b58eb" : "0.5px solid #ccc"};

  &:hover {
    box-shadow: 0 4px 16px rgba(91, 88, 235, 0.12);
  }
`;

const CardTitle = styled.span`
  font-size: 15px;
  font-weight: 700;
  color: #111;
`;

const CardSub = styled.span`
  font-size: 13px;
  color: #888;
`;
