import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import MobileFrame from "../components/MobileFrame";
import { colors } from "../style/tokens";

type ScanState = "ready" | "processing" | "error";

/** OCR 학생증 스캔 페이지 (처리전 / 처리중 / 에러 3단계) */
const StudentScanPage = () => {
  const navigate = useNavigate();
  const [state, setState] = useState<ScanState>("ready");

  const handleScan = () => {
    if (state === "ready") {
      setState("processing");
      // 1.5초 후 OCR 완료 (데모)
      setTimeout(() => navigate("/ocr-confirm"), 1500);
    }
  };

  const handleError = () => setState("error");

  return (
    <MobileFrame>
      <Body>
        <Title>
          {state === "error"
            ? <>처리 중 문제가 발생하였습니다<br />정보를 확인해주세요</>        
            : <>안전한 커뮤니티 이용을 위해<br />학생증 인증을 시작합니다</>}
        </Title>

        <Viewfinder error={state === "error"}>
          {state === "ready" && <ViewfinderHint>조금 더 가까이 보여주세요</ViewfinderHint>}
          {state === "processing" && <SpinnerText>인식 중...</SpinnerText>}
          {state === "error" && (
            <ErrorContent>
              <ErrorIcon>⚠️</ErrorIcon>
              <ErrorMsg>
                학과 불일치
                <br />
                선택한 학과가 정확한지 확인해주세요
              </ErrorMsg>
            </ErrorContent>
          )}
        </Viewfinder>

        <Spacer />

        {state === "ready" && (
          <>
            <PrimaryButton onClick={handleScan}>학생증을 확인중이에요</PrimaryButton>
            {/* 데모용 — 에러 상태 확인 */}
            <GhostButton onClick={handleError}>에러 상태 보기 (데모)</GhostButton>
          </>
        )}

        {state === "processing" && (
          <DisabledButton disabled>처리중...</DisabledButton>
        )}

        {state === "error" && (
          <PrimaryButton onClick={() => { setState("ready"); }}>
            처음으로 돌아가기
          </PrimaryButton>
        )}
      </Body>
    </MobileFrame>
  );
};

export default StudentScanPage;

const Body = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-top: 8px;
`;

const Title = styled.h2`
  font-size: 18px;
  font-weight: 800;
  color: ${colors.dark};
  line-height: 1.5;
  margin: 0 0 20px;
`;

const Viewfinder = styled.div<{ error?: boolean }>`
  width: 100%;
  aspect-ratio: 3 / 4;
  border-radius: 16px;
  background: ${({ error }) => (error ? "#fff3f3" : "#f0f0f0")};
  border: 2px solid ${({ error }) => (error ? "#ff3b30" : "#ddd")};
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`;

const ViewfinderHint = styled.span`
  font-size: 13px;
  color: ${colors.gray};
`;

const SpinnerText = styled.span`
  font-size: 14px;
  color: ${colors.primary};
  font-weight: 700;
`;

const ErrorContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
`;

const ErrorIcon = styled.div`font-size: 40px;`;

const ErrorMsg = styled.p`
  font-size: 13px;
  color: #ff3b30;
  line-height: 1.6;
  margin: 0;
  font-weight: 600;
`;

const Spacer = styled.div`flex: 1;`;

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
  margin-top: 16px;
  &:hover { background: ${colors.primaryHover}; }
`;

const DisabledButton = styled.button`
  width: 100%;
  padding: 16px;
  background: #bbb;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  border: none;
  border-radius: 10px;
  cursor: not-allowed;
  font-family: "Pretendard";
  margin-top: 16px;
`;

const GhostButton = styled.button`
  width: 100%;
  padding: 12px;
  background: none;
  color: ${colors.gray};
  font-size: 13px;
  border: 1px solid ${colors.border};
  border-radius: 10px;
  cursor: pointer;
  font-family: "Pretendard";
  margin-top: 8px;
`;
