import styled from "styled-components";
import { ReactNode } from "react";

interface MobileFrameProps {
  children: ReactNode;
}

/** 모바일 화면 래퍼 - 375×812 폰 프레임 */
const MobileFrame = ({ children }: MobileFrameProps) => {
  return (
    <Screen>
      <StatusBar>
        <span>9:41</span>
        <StatusIcons>● ▲ ■</StatusIcons>
      </StatusBar>
      <Content>{children}</Content>
    </Screen>
  );
};

export default MobileFrame;

const Screen = styled.div`
  width: 375px;
  min-height: 812px;
  background: #fff;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
`;

const StatusBar = styled.div`
  width: 100%;
  height: 44px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-sizing: border-box;
  font-size: 12px;
  font-weight: 600;
  flex-shrink: 0;
`;

const StatusIcons = styled.div`
  font-size: 10px;
  letter-spacing: 2px;
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0 24px 32px;
  box-sizing: border-box;
`;
