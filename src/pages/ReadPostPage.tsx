import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { colors } from "../style/tokens";

const COMMENTS = [
  { id: 3, author: "마늘빵", content: "ㄹㅇㅋㅋㅋ", time: "2023.04.11 17:03:56", isReply: false },
  { id: 4, author: "마늘빵", content: "ㄹㅇㅋㅋㅋ", time: "2023.04.11 17:03:56", isReply: true },
  { id: 5, author: "마늘빵", content: "이미지 댓글", time: "2023.04.11 17:03:56", isReply: false, isImage: true },
];

const CATEGORIES = [
  { id: "community", label: "커뮤니티", icon: "💬" },
  { id: "school", label: "오늘의 학교", icon: "🏫" },
  { id: "notice", label: "학교소식", icon: "📢" },
];

/** PC 게시글 상세 페이지 (ReadPost) */
const ReadPostPage = () => {
  const navigate = useNavigate();
  const [comment, setComment] = useState("");
  const [recommended, setRecommended] = useState(false);

  return (
    <Page>
      {/* 좌측 사이드바 */}
      <Sidebar>
        <LogoBox />
        <CategoryBox>
          {CATEGORIES.map((cat) => (
            <CategoryItem
              key={cat.id}
              selected={cat.id === "community"}
              onClick={() => navigate("/community")}
            >
              <CategoryIcon>{cat.icon}</CategoryIcon>
              <CategoryLabel>{cat.label}</CategoryLabel>
            </CategoryItem>
          ))}
        </CategoryBox>
        <ProfileBox>
          <ProfileImg />
          <ProfileName>김땡땡</ProfileName>
        </ProfileBox>
      </Sidebar>

      {/* 메인 컨텐츠 */}
      <Main>
        <ContentBox>
          <BackLink onClick={() => navigate("/community")}>
            &lt; 게시판으로 돌아가기
          </BackLink>

          <PostHeader>
            <SearchRow>
              <SearchBox>
                <SearchIcon>🔍</SearchIcon>
                <SearchInput placeholder="검색" />
              </SearchBox>
            </SearchRow>
            <PostTitle>집가고 싶다다 마나나</PostTitle>
            <PostMeta>
              추천 1 &nbsp;|&nbsp; 조회 123 &nbsp;|&nbsp; 댓글 32
            </PostMeta>
            <PostTime>2023.04.10 07:10:35</PostTime>
          </PostHeader>

          <HRLine />

          {/* 본문 */}
          <PostBody>
            <PostText>ㅇㄱㄹㅇ 집 가고 싶다 우짜냐냐</PostText>
            <PostImage />
            <PostText>
              {`ㅇㄱㄹㅇ 집 가고 싶다 우짜냐냐\nㅇㄱㄹㅇ 집 가고 싶다 우짜냐냐\nㅇㄱㄹㅇ 집 가고 싶다 우짜냐냐\nㅇㄱㄹㅇ 집 가고 싶다 우짜냐냐`}
            </PostText>
          </PostBody>

          {/* 추천/비추천 */}
          <ReactionRow>
            <RecommendBtn active={recommended} onClick={() => setRecommended(!recommended)}>
              👍 추천
            </RecommendBtn>
            <NotRecommendBtn>
              👎 비추천
            </NotRecommendBtn>
          </ReactionRow>

          <HRLine />

          {/* 댓글 수 */}
          <CommentCount>전체댓글 32개</CommentCount>

          <HRLine />

          {/* 댓글 목록 */}
          <CommentList>
            {COMMENTS.map((c) => (
              <CommentItem key={c.id} isReply={c.isReply}>
                {c.isReply && <ReplyLine />}
                <CommentAuthor>{c.author}</CommentAuthor>
                {c.isImage ? (
                  <CommentImage />
                ) : (
                  <CommentText>{c.content}</CommentText>
                )}
                <CommentTime>{c.time}</CommentTime>
              </CommentItem>
            ))}
          </CommentList>

          <HRLine />

          {/* 댓글 입력 */}
          <CommentInsert>
            <CommentInputBox
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="짧은 글일수록 신중하게"
            />
            <InsertActions>
              <EmojiBtn>이모티콘</EmojiBtn>
              <SubmitBtn onClick={() => setComment("")}>등록</SubmitBtn>
            </InsertActions>
          </CommentInsert>
        </ContentBox>
      </Main>
    </Page>
  );
};

export default ReadPostPage;

const Page = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f0f0f5;
`;

const Sidebar = styled.div`
  width: 220px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px 20px;
`;

const LogoBox = styled.div`
  width: 80px;
  height: 40px;
  background: #ddd;
  border-radius: 8px;
`;

const CategoryBox = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
`;

const CategoryItem = styled.div<{ selected: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 12px;
  cursor: pointer;
  background: ${({ selected }) => (selected ? colors.lightGray : "transparent")};
  font-weight: ${({ selected }) => (selected ? "700" : "400")};
  color: ${({ selected }) => (selected ? colors.dark : colors.gray)};
  &:hover { background: ${colors.lightGray}; }
`;

const CategoryIcon = styled.span`font-size: 18px;`;
const CategoryLabel = styled.span`font-size: 14px;`;

const ProfileBox = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  margin-top: auto;
`;

const ProfileImg = styled.div`
  width: 36px;
  height: 36px;
  background: ${colors.lightGray};
  border-radius: 50%;
`;

const ProfileName = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${colors.dark};
`;

const Main = styled.div`
  flex: 1;
  padding: 32px 40px;
`;

const ContentBox = styled.div`
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.07);
  padding: 32px 36px;
  max-width: 780px;
`;

const BackLink = styled.span`
  font-size: 13px;
  color: ${colors.primary};
  cursor: pointer;
  display: block;
  margin-bottom: 20px;
  &:hover { text-decoration: underline; }
`;

const PostHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const SearchRow = styled.div`margin-bottom: 12px;`;

const SearchBox = styled.div`
  display: flex;
  align-items: center;
  background: ${colors.lightGray};
  border-radius: 14px;
  padding: 8px 14px;
  gap: 8px;
  max-width: 280px;
`;

const SearchIcon = styled.span`font-size: 13px;`;

const SearchInput = styled.input`
  border: none;
  background: transparent;
  outline: none;
  font-size: 13px;
  font-family: "Pretendard";
`;

const PostTitle = styled.h2`
  font-size: 20px;
  font-weight: 800;
  color: ${colors.dark};
  margin: 0;
`;

const PostMeta = styled.div`
  font-size: 13px;
  color: ${colors.gray};
`;

const PostTime = styled.div`
  font-size: 12px;
  color: ${colors.gray};
`;

const HRLine = styled.hr`
  border: none;
  border-top: 1px solid ${colors.border};
  margin: 16px 0;
`;

const PostBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 8px 0;
`;

const PostText = styled.p`
  font-size: 15px;
  color: ${colors.dark};
  line-height: 1.7;
  margin: 0;
  white-space: pre-line;
`;

const PostImage = styled.div`
  width: 100%;
  height: 180px;
  background: ${colors.lightGray};
  border-radius: 10px;
`;

const ReactionRow = styled.div`
  display: flex;
  gap: 10px;
  margin: 8px 0;
`;

const RecommendBtn = styled.button<{ active: boolean }>`
  padding: 8px 20px;
  border-radius: 10px;
  border: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: "Pretendard";
  background: ${({ active }) => (active ? colors.primary : colors.primary)};
  color: ${colors.white};
`;

const NotRecommendBtn = styled.button`
  padding: 8px 20px;
  border-radius: 10px;
  border: 2px solid ${colors.primary};
  background: transparent;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  color: ${colors.primary};
  font-family: "Pretendard";
`;

const CommentCount = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${colors.dark};
`;

const CommentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const CommentItem = styled.div<{ isReply: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-left: ${({ isReply }) => (isReply ? "24px" : "0")};
  position: relative;
`;

const ReplyLine = styled.div`
  position: absolute;
  left: 4px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: ${colors.border};
`;

const CommentAuthor = styled.span`
  font-size: 13px;
  font-weight: 700;
  color: ${colors.dark};
`;

const CommentText = styled.p`
  font-size: 14px;
  color: ${colors.dark};
  margin: 0;
`;

const CommentImage = styled.div`
  width: 120px;
  height: 80px;
  background: ${colors.lightGray};
  border-radius: 8px;
`;

const CommentTime = styled.span`
  font-size: 11px;
  color: ${colors.gray};
`;

const CommentInsert = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const CommentInputBox = styled.input`
  width: 100%;
  padding: 14px 16px;
  background: ${colors.lightGray};
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-family: "Pretendard";
  outline: none;
  box-sizing: border-box;
  color: ${colors.gray};
`;

const InsertActions = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`;

const EmojiBtn = styled.button`
  padding: 8px 16px;
  background: ${colors.lightGray};
  border: none;
  border-radius: 10px;
  font-size: 13px;
  cursor: pointer;
  font-family: "Pretendard";
`;

const SubmitBtn = styled.button`
  padding: 8px 20px;
  background: ${colors.primary};
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  font-family: "Pretendard";
`;
