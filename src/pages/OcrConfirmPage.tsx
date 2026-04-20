import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import MobileFrame from "../components/MobileFrame";
import { colors } from "../style/tokens";

type Field = { label: string; key: string; value: string };

const defaultData: Field[] = [
  { label: "이름", key: "name", value: "김땡땡" },
  { label: "학번", key: "studentNumber", value: "30417" },
  { label: "학과", key: "department", value: "인공지능융합계열" },
  { label: "생년월일", key: "birthDate", value: "2005.03.25" },
];

/** OCR 결과 확인 / 수정 페이지 (OCRDataLoad) */
const OcrConfirmPage = () => {
  const navigate = useNavigate();
  const [fields, setFields] = useState<Field[]>(defaultData);
  const [editing, setEditing] = useState<string | null>(null);

  const handleEdit = (key: string, value: string) => {
    setFields((prev) => prev.map((f) => (f.key === key ? { ...f, value } : f)));
  };

  return (
    <MobileFrame>
      <Header>
        <BackBtn onClick={() => navigate(-1)}>←</BackBtn>
        <HeaderTitle>학생증 확인</HeaderTitle>
        <HelpBtn>?</HelpBtn>
      </Header>

      <Body>
        <MainTitle>
          학생증을 확인하였습니다{"\n"}
          아래 정보가 정확한지 확인해주세요
        </MainTitle>

        <FieldList>
          {fields.map((field) => (
            <FieldItem key={field.key}>
              <FieldLabel>{field.label}</FieldLabel>
              <FieldValueRow>
                {editing === field.key ? (
                  <FieldInput
                    value={field.value}
                    onChange={(e) => handleEdit(field.key, e.target.value)}
                    onBlur={() => setEditing(null)}
                    autoFocus
                  />
                ) : (
                  <FieldValue>{field.value}</FieldValue>
                )}
                <EditBtn onClick={() => setEditing(field.key)}>✏️</EditBtn>
              </FieldValueRow>
            </FieldItem>
          ))}
        </FieldList>

        <Spacer />

        <PrimaryButton onClick={() => navigate("/extra-info")}>
          다음
        </PrimaryButton>
      </Body>
    </MobileFrame>
  );
};

export default OcrConfirmPage;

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
  padding: 4px 8px 4px 0;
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
  margin: 16px 0 28px;
  line-height: 1.4;
  white-space: pre-line;
`;

const FieldList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FieldItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FieldLabel = styled.span`
  font-size: 13px;
  color: ${colors.gray};
  font-weight: 500;
`;

const FieldValueRow = styled.div`
  display: flex;
  align-items: center;
  background: ${colors.inputBg};
  border-radius: 10px;
  padding: 12px 14px;
  gap: 8px;
`;

const FieldValue = styled.span`
  flex: 1;
  font-size: 15px;
  font-weight: 700;
  color: ${colors.dark};
`;

const FieldInput = styled.input`
  flex: 1;
  font-size: 15px;
  font-weight: 700;
  color: ${colors.dark};
  border: none;
  background: transparent;
  outline: none;
  font-family: "Pretendard";
`;

const EditBtn = styled.button`
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  padding: 0;
`;

const Spacer = styled.div`
  flex: 1;
  min-height: 24px;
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
