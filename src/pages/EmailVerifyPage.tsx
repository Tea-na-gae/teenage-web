import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import MobileFrame from "../components/MobileFrame";
import { colors } from "../style/tokens";

type Status = "default" | "typing" | "mismatch" | "empty";

/** 이메일 인증 페이지 (EmailCheck) - 4가지 상태 포함 */
const EmailVerifyPage = () => {
  const navigate = useNavigate();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [status, setStatus] = useState<Status>("default");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const email = "sdh210404@sdh.hs.kr";

  const handleDigitChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...digits];
    next[index] = value;
    setDigits(next);
    setStatus("typing");
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleConfirm = () => {
    const code = digits.join("");
    if (code.length < 6) {
      setStatus("empty");
      return;
    }
    // 테스트용: 임의 코드 "123456" 정답
    if (code !== "123456") {
      setStatus("mismatch");
      return;
    }
    navigate("/login");
  };

  const errorMessage =
    status === "empty"
      ? "인증번호가 입력되지 않았습니다."
      : status === "mismatch"
      ? "인증번호가 일치하지 않습니다."
      : null;

  return (
    <MobileFrame>
      <Header>
        <BackBtn onClick={() => navigate(-1)}>←</BackBtn>
        <HeaderTitle>이메일 인증</HeaderTitle>
        <HelpBtn>?</HelpBtn>
      </Header>

      <Body>
        <MainTitle>
          마지막 단계!{"\n"}
          이메일 인증을 진행합니다
        </MainTitle>
        <SubTitle>
          {email} 메일로{"\n"}발송된 인증번호를 입력해주세요
        </SubTitle>

        <DigitRow>
          {digits.map((d, i) => (
            <DigitWrapper key={i}>
              <DigitInput
                ref={(el) => { inputRefs.current[i] = el; }}
                value={d}
                maxLength={1}
                onChange={(e) => handleDigitChange(i, e.target.value)}
                onFocus={() => setStatus("typing")}
                hasError={status === "mismatch" || status === "empty"}
                isFilled={!!d}
              />
              <DigitLine
                hasError={status === "mismatch" || status === "empty"}
                isFilled={!!d}
                isFocused={status === "typing"}
              />
            </DigitWrapper>
          ))}
        </DigitRow>

        {errorMessage && <ErrorMsg>{errorMessage}</ErrorMsg>}

        <Spacer />

        <ButtonGroup>
          <PrimaryButton onClick={handleConfirm}>확인</PrimaryButton>
          <SecondaryButton onClick={() => navigate(-1)}>이전</SecondaryButton>
        </ButtonGroup>
      </Body>
    </MobileFrame>
  );
};

export default EmailVerifyPage;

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
  margin: 16px 0 10px;
  line-height: 1.4;
  white-space: pre-line;
`;

const SubTitle = styled.p`
  font-size: 14px;
  color: ${colors.gray};
  margin: 0 0 32px;
  line-height: 1.6;
  white-space: pre-line;
`;

const DigitRow = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
`;

const DigitWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
`;

const DigitInput = styled.input<{ hasError: boolean; isFilled: boolean }>`
  width: 40px;
  height: 48px;
  font-size: 22px;
  font-weight: 700;
  text-align: center;
  border: none;
  outline: none;
  background: transparent;
  color: ${({ hasError }) => (hasError ? colors.error : colors.dark)};
  font-family: "Pretendard";
`;

const DigitLine = styled.div<{ hasError: boolean; isFilled: boolean; isFocused: boolean }>`
  width: 40px;
  height: 2px;
  background: ${({ hasError, isFilled, isFocused }) =>
    hasError
      ? colors.error
      : isFilled || isFocused
      ? colors.activeLine
      : colors.inactiveLine};
`;

const ErrorMsg = styled.p`
  font-size: 13px;
  color: ${colors.error};
  margin: 14px 0 0;
  text-align: center;
`;

const Spacer = styled.div`flex: 1; min-height: 32px;`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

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

const SecondaryButton = styled.button`
  width: 100%;
  padding: 16px;
  background: ${colors.secondary};
  color: ${colors.dark};
  font-size: 16px;
  font-weight: 700;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-family: "Pretendard";
  &:hover { background: #dddde8; }
`;
