import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import AuthLayout from "../components/AuthLayout";

const LoginPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: API 연동
    alert("로그인 완료!");
  };

  return (
    <AuthLayout
      leftTitle={
        <>
          거의 다 됐습니다!
          <br />
          <strong>몇 초 후 이용 가능!!</strong>
        </>
      }
      leftSubtitle={"정해진 절차를 거쳐가며,\n프로젝트를 진행 할 사람을 구할 수 있습니다."}
    >
      <BackLink onClick={() => navigate("/register")}>
        가입이 되어있지 않으신가요? ( 회원가입 )
      </BackLink>
      <Heading>
        만나 뵙게 되어 반가워요!
        <br />
        곧 있으면 만날 수 있어요 :D
      </Heading>

      <Form onSubmit={handleSubmit}>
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

        <SubmitButton type="submit">
          로그인 <span>›</span>
        </SubmitButton>
      </Form>
    </AuthLayout>
  );
};

export default LoginPage;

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
  margin: 0 0 28px;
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
  margin-top: 16px;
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
