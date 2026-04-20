import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { colors } from "../style/tokens";

const CATEGORIES = [
  { id: "community", label: "커뮤니티", icon: "💬" },
  { id: "school", label: "오늘의 학교", icon: "🏫" },
  { id: "notice", label: "학교소식", icon: "📢" },
];

const POSTS = Array.from({ length: 11 }, (_, i) => ({
  id: i + 1,
  title: i === 0 ? "집가고 싶다다 마나나" : `테스트입니다 [${i + 1}]`,
  author: "마늘빵",
  recommend: 1,
  views: 123,
  comments: 32,
  timestamp: "2023.04.10 07:10:35",
}));

/** PC 커뮤니티 게시판 페이지 */
const CommunityPage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("community");
  const [search, setSearch] = useState("");

  const filtered = POSTS.filter((p) =>
    p.title.includes(search) || p.author.includes(search)
  );

  return (
    <Page>
      {/* 좌측 사이드바 */}
      <Sidebar>
        <LogoBox />
        <CategoryBox>
          {CATEGORIES.map((cat) => (
            <CategoryItem
              key={cat.id}
              selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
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
          <TopRow>
            <BackLink onClick={() => navigate(-1)}>
              &lt; 게시판으로 돌아가기
            </BackLink>
          </TopRow>

          <SearchRow>
            <SearchBox>
              <SearchIcon>🔍</SearchIcon>
              <SearchInput
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="검색"
              />
            </SearchBox>
          </SearchRow>

          <HRLine />

          <PostList>
            {filtered.map((post) => (
              <PostItem
                key={post.id}
                onClick={() => navigate(`/post/${post.id}`)}
              >
                <PostTitle>
                  {post.title}{" "}
                  <PostAuthor>{post.author}</PostAuthor>
                </PostTitle>
                <PostMeta>
                  추천 {post.recommend} &nbsp; 조회 {post.views} &nbsp; 댓글{" "}
                  {post.comments}
                </PostMeta>
                <PostTime>{post.timestamp}</PostTime>
              </PostItem>
            ))}
          </PostList>
        </ContentBox>
      </Main>
    </Page>
  );
};

export default CommunityPage;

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
  transition: background 0.15s;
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
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 32px 40px;
`;

const ContentBox = styled.div`
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.07);
  padding: 32px 36px;
  width: 100%;
  max-width: 780px;
`;

const TopRow = styled.div`margin-bottom: 16px;`;

const BackLink = styled.span`
  font-size: 13px;
  color: ${colors.primary};
  cursor: pointer;
  &:hover { text-decoration: underline; }
`;

const SearchRow = styled.div`margin-bottom: 16px;`;

const SearchBox = styled.div`
  display: flex;
  align-items: center;
  background: ${colors.lightGray};
  border-radius: 14px;
  padding: 10px 16px;
  gap: 8px;
  max-width: 320px;
`;

const SearchIcon = styled.span`font-size: 14px;`;

const SearchInput = styled.input`
  border: none;
  background: transparent;
  outline: none;
  font-size: 14px;
  color: ${colors.dark};
  font-family: "Pretendard";
  flex: 1;
`;

const HRLine = styled.hr`
  border: none;
  border-top: 1px solid ${colors.border};
  margin: 16px 0;
`;

const PostList = styled.div`
  display: flex;
  flex-direction: column;
`;

const PostItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 0;
  border-bottom: 1px solid ${colors.border};
  cursor: pointer;
  &:hover { background: #fafafa; }
  &:last-child { border-bottom: none; }
`;

const PostTitle = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: ${colors.dark};
  display: flex;
  align-items: center;
  gap: 8px;
`;

const PostAuthor = styled.span`
  font-size: 12px;
  color: ${colors.gray};
  font-weight: 400;
`;

const PostMeta = styled.div`
  font-size: 12px;
  color: ${colors.gray};
`;

const PostTime = styled.div`
  font-size: 11px;
  color: ${colors.gray};
`;
