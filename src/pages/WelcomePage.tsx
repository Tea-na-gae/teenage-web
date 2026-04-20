import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import AuthLayout from "../components/AuthLayout";

type Category = "game" | "ai" | null;

const WelcomePage = () => {
  const [selected, setSelected] = useState<Category>(null);
  const navigate = useNavigate();

  const handleNext = () => {
    if (selected === "game" || selected === "ai") {
      navigate("/register", { state: { category: selected } });
    } else if (selected === null) {
      alert("계열을 선택해주세요.");
    }
  };

  return (
    <AuthLayout
      leftTitle={
        <>
          디지텍 생활을 보다
          <br />
          쉽고 편하게
        </>
      }
      leftSubtitle={"익명을 보장하는 우리끼리의 커뮤니티\n급식과 시간표, 가정통신문을 한 곳에서!"}
      illustration={
        <img
          src="https://undraw.co/api/illustrations/random"
          alt="illustration"
          style={{ width: "100%", maxWidth: 220, display: "block" }}
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      }
    >
      <Greeting>○○○에 오신걸 환영합니다 👋</Greeting>
      <Heading>
        회원가입 과정을 시작합니다
        <br />
        먼저 어느 계열에 속하고 계신지 알려주세요!
      </Heading>

      <OptionList>
        <OptionCard selected={selected === "game"} onClick={() => setSelected("game")}>
          <OptionIcon>🎮</OptionIcon>
          <OptionText>
            <OptionSub>게임과에 속한다면?</OptionSub>
            <OptionMain>게임개발계열 가입</OptionMain>
          </OptionText>
        </OptionCard>

        <OptionCard selected={selected === "ai"} onClick={() => setSelected("ai")}>
          <OptionIcon>🤖</OptionIcon>
          <OptionText>
            <OptionSub>인공과에 속한다면?</OptionSub>
            <OptionMain>인공지능계열 가입</OptionMain>
          </OptionText>
        </OptionCard>

        <OptionCard selected={false} onClick={() => navigate("/login")} muted>
          <OptionIcon>💡</OptionIcon>
          <OptionText>
            <OptionSub>이미 가입했다면?</OptionSub>
            <OptionMain>로그인 페이지로</OptionMain>
          </OptionText>
        </OptionCard>
      </OptionList>

      <NextButton onClick={handleNext}>
        다음 <span>›</span>
      </NextButton>
    </AuthLayout>
  );
};

export default WelcomePage;

const Greeting = styled.p`
  font-size: 14px;
  color: #666;
  margin: 0 0 8px;
`;

const Heading = styled.h2`
  font-size: 20px;
  font-weight: 800;
  color: #111;
  margin: 0 0 24px;
  line-height: 1.4;
`;

const OptionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
`;

const OptionCard = styled.div<{ selected: boolean; muted?: boolean }>`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  border-radius: 8px;
  border: 2px solid ${({ selected }) => (selected ? "#5B58EB" : "#e0e0e0")};
  background: ${({ selected }) => (selected ? "#f0efff" : "#fff")};
  cursor: pointer;
  opacity: ${({ muted }) => (muted ? 0.7 : 1)};
  transition: border-color 0.15s, background 0.15s;

  &:hover {
    border-color: #5b58eb;
  }
`;

const OptionIcon = styled.div`
  font-size: 26px;
  width: 36px;
  text-align: center;
`;

const OptionText = styled.div`
  display: flex;
  flex-direction: column;
`;

const OptionSub = styled.span`
  font-size: 12px;
  color: #888;
`;

const OptionMain = styled.span`
  font-size: 15px;
  font-weight: 700;
  color: #111;
`;

const NextButton = styled.button`
  width: 100%;
  padding: 16px;
  background: #5b58eb;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: "Pretendard";

  &:hover {
    background: #4845d4;
  }
`;
