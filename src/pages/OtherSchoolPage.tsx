import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import AuthLayout from "../components/AuthLayout";

/** PC 타학교 학생 안내 페이지 */
const OtherSchoolPage = () => {
  const navigate = useNavigate();

  return (
    <AuthLayout
      leftTitle={
        <>
          10대 티나게
          <br />
          우리만의 느낌대로
        </>
      }
      leftSubtitle={"때로는 학교, 가끔은 학과, 자주 반끼리\n자유롭게 이야기하는 모두의 놀이터"}
    >
      <BackLink onClick={() => navigate("/landing")}>
        ← 이전 과정으로 돌아가기
      </BackLink>

      <Card>
        <Emoji>😢</Emoji>
        <CardTitle>나중에 다시 만나요</CardTitle>
        <CardDesc>
          타 학교 학생은 아직 티나게를 사용할 수 없어요
          <br />
          추후 서비스 예정이니 아쉽지만 다시 만날 그날을 기다릴게요!
        </CardDesc>
      </Card>
    </AuthLayout>
  );
};

export default OtherSchoolPage;

const BackLink = styled.button`
  background: none;
  border: none;
  color: #5b58eb;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  margin-bottom: 32px;
  text-align: left;

  &:hover {
    text-decoration: underline;
  }
`;

const Card = styled.div`
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
  padding: 40px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
`;

const Emoji = styled.div`
  font-size: 56px;
`;

const CardTitle = styled.h2`
  font-size: 22px;
  font-weight: 800;
  color: #111;
  margin: 0;
`;

const CardDesc = styled.p`
  font-size: 14px;
  color: #666;
  line-height: 1.7;
  margin: 0;
`;
