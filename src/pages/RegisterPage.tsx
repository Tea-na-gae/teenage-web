import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import styled from "styled-components";
import AuthLayout from "../components/AuthLayout";

const categoryLabel: Record<string, string> = {
  game: "게임개발",
  ai: "인공지능",
};

const RegisterPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const category = (location.state as { category?: string })?.category ?? "game";
  const label = categoryLabel[category] ?? "게임개발";

  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
    passwordConfirm: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.passwordConfirm) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }
    // TODO: API 연동
    alert("가입이 완료되었습니다!");
    navigate("/login");
  };

  return (
    <AuthLayout
      leftTitle={
        <>
          프로젝트는
          <br />
          누구와 함께하지?
        </>
      }
      leftSubtitle={"정해진 절차를 거쳐가며,\n프로젝트를 진행 할 사람을 구할 수 있습니다."}
    >
      <BackLink onClick={() => navigate("/")}>계열 선택에 문제가 있나요? ( 가입 전으로 )</BackLink>
      <Heading>
        {label} 계열에 속하시는군요!
        <br />
        회원정보를 등록해주세요 :D
      </Heading>

      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label>이메일</Label>
          <Input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </FormGroup>
        <FormGroup>
          <Label>아이디</Label>
          <Input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
          />
        </FormGroup>
        <FormGroup>
          <Label>비밀번호</Label>
          <Input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </FormGroup>
        <FormGroup>
          <Label>비밀번호 확인</Label>
          <Input
            type="password"
            name="passwordConfirm"
            value={form.passwordConfirm}
            onChange={handleChange}
            required
          />
        </FormGroup>

        <SubmitButton type="submit">
          가입 <span>›</span>
        </SubmitButton>
      </Form>
    </AuthLayout>
  );
};

export default RegisterPage;

const BackLink = styled.p`
  font-size: 13px;
  color: #888;
  margin: 0 0 10px;
  cursor: pointer;
  &:hover { text-decoration: underline; }
`;

const Heading = styled.h2`
  font-size: 20px;
  font-weight: 800;
  color: #111;
  margin: 0 0 24px;
  line-height: 1.4;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 14px;
  color: #333;
  font-weight: 500;
`;

const Input = styled.input`
  padding: 10px 12px;
  border: 1.5px solid #d0d0d0;
  border-radius: 6px;
  font-size: 14px;
  font-family: "Pretendard";
  outline: none;

  &:focus {
    border-color: #5b58eb;
  }
`;

const SubmitButton = styled.button`
  margin-top: 8px;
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
