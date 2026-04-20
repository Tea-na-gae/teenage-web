import styled from "styled-components";
import { ReactNode } from "react";

interface AuthLayoutProps {
  leftTitle: ReactNode;
  leftSubtitle?: string;
  illustration?: ReactNode;
  children: ReactNode;
}

const AuthLayout = ({ leftTitle, leftSubtitle, illustration, children }: AuthLayoutProps) => {
  return (
    <Wrapper>
      <LeftPanel>
        <LogoBox />
        <LeftContent>
          <LeftTitle>{leftTitle}</LeftTitle>
          {leftSubtitle && <LeftSubtitle>{leftSubtitle}</LeftSubtitle>}
        </LeftContent>
        {illustration && <IllustrationArea>{illustration}</IllustrationArea>}
      </LeftPanel>
      <RightPanel>
        <Card>{children}</Card>
      </RightPanel>
    </Wrapper>
  );
};

export default AuthLayout;

const Wrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: #ebebeb;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
`;

const LeftPanel = styled.div`
  width: 420px;
  flex-shrink: 0;
  padding: 48px 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const LogoBox = styled.div`
  width: 80px;
  height: 60px;
  border: 2px dashed #aaa;
  border-radius: 4px;
`;

const LeftContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const LeftTitle = styled.h1`
  font-size: 34px;
  font-weight: 800;
  color: #111;
  margin: 0;
  line-height: 1.3;
`;

const LeftSubtitle = styled.p`
  font-size: 15px;
  color: #555;
  margin: 0;
  line-height: 1.7;
  white-space: pre-line;
`;

const IllustrationArea = styled.div`
  margin-top: 8px;
`;

const RightPanel = styled.div`
  width: 460px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 0 20px 20px;
`;

const Card = styled.div`
  background: #fff;
  border: 1.5px solid #e0e0e0;
  border-radius: 12px;
  padding: 40px 40px 36px;
  width: 100%;
  box-sizing: border-box;
`;
