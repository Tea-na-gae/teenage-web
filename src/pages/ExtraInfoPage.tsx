import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import MobileFrame from "../components/MobileFrame";
import { colors } from "../style/tokens";

/** 추가정보 입력 페이지 (UserDataInput) - 닉네임, 이메일 */
const ExtraInfoPage = () => {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState("이쁜놈");
  const [email, setEmail] = useState("sdh210311@sdh.hs.kr");

  return (
    <MobileFrame>
      <Header>
        <BackBtn onClick={() => navigate(-1)}>←</BackBtn>
        <HeaderTitle>추가정보 입력</HeaderTitle>
        <HelpBtn>?</HelpBtn>
      </Header>

      <Body>
        <MainTitle>
          원활한 이용을 위해{"\n"}
          추가 정보를 입력해주세요
        </MainTitle>

        <FieldList>
          <FieldItem>
            <FieldLabel>닉네임</FieldLabel>
            <FieldBox>
              <FieldInput
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="사용할 닉네임을 입력해주세요"
              />
            </FieldBox>
          </FieldItem>

          <FieldItem>
            <FieldLabel>이메일</FieldLabel>
            <FieldBox>
              <FieldInput
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="학교 이메일을 입력해주세요"
              />
            </FieldBox>
          </FieldItem>
        </FieldList>

        <Spacer />

        <PrimaryButton onClick={() => navigate("/email-verify")}>
          다음
        </PrimaryButton>
      </Body>
    </MobileFrame>
  );
};

export default ExtraInfoPage;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0 16px;
`;

const BackBtn = styled.button`
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: ${colors.dark};
`;

const HeaderTitle = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: ${colors.dark};
`;

const HelpBtn = styled.button`
  background: none;
  border: 1.5px solid ${colors.gray};
  border-radius: 50%;
  width: 24px;
  height: 24px;
  font-size: 12px;
  cursor: pointer;
  color: ${colors.gray};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Body = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const MainTitle = styled.h2`
  font-size: 22px;
  font-weight: 800;
  color: ${colors.dark};
  margin: 16px 0 32px;
  line-height: 1.4;
  white-space: pre-line;
`;

const FieldList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FieldItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FieldLabel = styled.label`
  font-size: 13px;
  color: ${colors.gray};
  font-weight: 500;
`;

const FieldBox = styled.div`
  background: ${colors.inputBg};
  border-radius: 10px;
  padding: 14px 16px;
`;

const FieldInput = styled.input`
  width: 100%;
  font-size: 15px;
  font-weight: 700;
  color: ${colors.dark};
  border: none;
  background: transparent;
  outline: none;
  font-family: "Pretendard";
  box-sizing: border-box;
`;

const Spacer = styled.div`flex: 1; min-height: 32px;`;

const PrimaryButton = styled.button`
  width: 100%;
  padding: 16px;
  background: ${colors.primary};
  color: ${colors.white};
  font-size: 16px;
  font-weight: 700;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-family: "Pretendard";
  &:hover { background: ${colors.primaryHover}; }
`;
