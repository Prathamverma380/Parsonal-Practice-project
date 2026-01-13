"use client";

import { useAuth } from "@/contexts/AuthContext";
import { FiPhone, FiDollarSign, FiLogIn } from "react-icons/fi";
import styled from "styled-components";

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background: rgba(15, 23, 42, 0.5);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(148, 163, 184, 0.1);
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: #f8fafc;

  svg {
    font-size: 1.75rem;
    color: #22c55e;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const Button = styled.button<{ $variant?: "primary" | "secondary" }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  background: ${({ $variant }) =>
    $variant === "primary"
      ? "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)"
      : "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"};
  color: white;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px
      ${({ $variant }) =>
        $variant === "primary"
          ? "rgba(34, 197, 94, 0.4)"
          : "rgba(59, 130, 246, 0.4)"};
  }

  &:active {
    transform: translateY(0);
  }

  svg {
    font-size: 1rem;
  }
`;

export default function Header() {
  const { user, signInWithGoogle, signOut } = useAuth();

  return (
    <HeaderContainer>
      <Logo>
        <FiPhone />
        <span>WebbCall</span>
      </Logo>
      <ButtonGroup>
        <Button $variant="primary">
          <FiDollarSign />
          $ Buy
        </Button>
        <Button $variant="primary">
          <FiDollarSign />
          $ Rates
        </Button>
        {user ? (
          <Button onClick={signOut}>
            <FiLogIn />
            Sign Out
          </Button>
        ) : (
          <Button onClick={signInWithGoogle}>
            <FiLogIn />
            Sign In
          </Button>
        )}
      </ButtonGroup>
    </HeaderContainer>
  );
}

