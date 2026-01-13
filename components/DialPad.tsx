"use client";

import { useState } from "react";
import styled from "styled-components";
import { FiPhone, FiPhoneOff, FiX } from "react-icons/fi";

const DialPadContainer = styled.div`
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(148, 163, 184, 0.1);
  border-radius: 24px;
  padding: 2rem;
`;

const Tabs = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid rgba(148, 163, 184, 0.1);
`;

const Tab = styled.button<{ $active?: boolean }>`
  padding: 0.75rem 1.5rem;
  background: none;
  border: none;
  color: ${({ $active }) => ($active ? "#3b82f6" : "#94a3b8")};
  font-weight: ${({ $active }) => ($active ? "600" : "400")};
  cursor: pointer;
  border-bottom: 2px solid
    ${({ $active }) => ($active ? "#3b82f6" : "transparent")};
  transition: all 0.3s ease;

  &:hover {
    color: ${({ $active }) => ($active ? "#3b82f6" : "#cbd5e1")};
  }
`;

const CountrySelector = styled.select`
  width: 100%;
  padding: 0.875rem 1rem;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 12px;
  color: #f8fafc;
  font-size: 0.875rem;
  margin-bottom: 1rem;
  cursor: pointer;
  outline: none;

  &:focus {
    border-color: rgba(34, 197, 94, 0.5);
    box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
  }
`;

const NumberInput = styled.div`
  position: relative;
  margin-bottom: 1rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 12px;
  color: #f8fafc;
  font-size: 1.25rem;
  outline: none;

  &:focus {
    border-color: rgba(34, 197, 94, 0.5);
    box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
  }
`;

const ClearButton = styled.button`
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(239, 68, 68, 0.2);
  border: none;
  color: #ef4444;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;

  &:hover {
    background: rgba(239, 68, 68, 0.3);
  }
`;

const CallerIdSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding: 0.75rem;
  background: rgba(15, 23, 42, 0.5);
  border-radius: 8px;
`;

const CallerIdText = styled.span`
  font-size: 0.875rem;
  color: #94a3b8;
`;

const CallerIdButton = styled.button`
  padding: 0.375rem 0.875rem;
  background: rgba(59, 130, 246, 0.2);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 8px;
  color: #3b82f6;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(59, 130, 246, 0.3);
  }
`;

const RateInfo = styled.div`
  color: #22c55e;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  text-align: center;
`;

const KeypadGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  margin-bottom: 1.5rem;
`;

const KeypadButton = styled.button`
  aspect-ratio: 1;
  border-radius: 50%;
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(148, 163, 184, 0.2);
  color: #f8fafc;
  font-size: 1.25rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;

  &:hover {
    background: rgba(34, 197, 94, 0.2);
    border-color: rgba(34, 197, 94, 0.5);
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }

  .letters {
    font-size: 0.625rem;
    color: #94a3b8;
    font-weight: 400;
    margin-top: 0.125rem;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
`;

const ActionButton = styled.button<{ $variant: "call" | "hangup" }>`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
  transition: all 0.3s ease;
  background: ${({ $variant }) =>
    $variant === "call"
      ? "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)"
      : "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)"};
  box-shadow: 0 4px 12px
    ${({ $variant }) =>
      $variant === "call"
        ? "rgba(34, 197, 94, 0.4)"
        : "rgba(239, 68, 68, 0.4)"};

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 20px
      ${({ $variant }) =>
        $variant === "call"
          ? "rgba(34, 197, 94, 0.6)"
          : "rgba(239, 68, 68, 0.6)"};
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: scale(1);
  }
`;

interface DialPadProps {
  phoneNumber: string;
  onNumberChange: (number: string) => void;
  onCall: () => void;
  onHangup: () => void;
  isCalling: boolean;
  callerId: string;
  currentRate: string;
}

const keypadLayout = [
  { number: "1", letters: "" },
  { number: "2", letters: "ABC" },
  { number: "3", letters: "DEF" },
  { number: "4", letters: "GHI" },
  { number: "5", letters: "JKL" },
  { number: "6", letters: "MNO" },
  { number: "7", letters: "PQRS" },
  { number: "8", letters: "TUV" },
  { number: "9", letters: "WXYZ" },
  { number: "*", letters: "" },
  { number: "0", letters: "+" },
  { number: "#", letters: "" },
];

export default function DialPad({
  phoneNumber,
  onNumberChange,
  onCall,
  onHangup,
  isCalling,
  callerId,
  currentRate,
}: DialPadProps) {
  const [activeTab, setActiveTab] = useState<"keypad" | "history">("keypad");

  const handleKeypadClick = (value: string) => {
    onNumberChange(phoneNumber + value);
  };

  const clearNumber = () => {
    onNumberChange("");
  };

  return (
    <DialPadContainer>
      <Tabs>
        <Tab $active={activeTab === "keypad"} onClick={() => setActiveTab("keypad")}>
          Keypad
        </Tab>
        <Tab $active={activeTab === "history"} onClick={() => setActiveTab("history")}>
          History
        </Tab>
      </Tabs>

      {activeTab === "keypad" && (
        <>
          <CountrySelector defaultValue="us">
            <option value="us">United States of America (+1)</option>
            <option value="uk">United Kingdom (+44)</option>
            <option value="in">India (+91)</option>
            <option value="ca">Canada (+1)</option>
          </CountrySelector>

          <NumberInput>
            <Input
              type="tel"
              placeholder="Enter number"
              value={phoneNumber}
              onChange={(e) => onNumberChange(e.target.value)}
              disabled={isCalling}
            />
            {phoneNumber && (
              <ClearButton onClick={clearNumber}>
                <FiX />
              </ClearButton>
            )}
          </NumberInput>

          <CallerIdSection>
            <CallerIdText>From Caller id:</CallerIdText>
            <CallerIdButton>{callerId}</CallerIdButton>
          </CallerIdSection>

          <RateInfo>Current US rate: {currentRate}</RateInfo>

          <KeypadGrid>
            {keypadLayout.map((item) => (
              <KeypadButton
                key={item.number}
                onClick={() => handleKeypadClick(item.number)}
                disabled={isCalling}
              >
                {item.number}
                {item.letters && <span className="letters">{item.letters}</span>}
              </KeypadButton>
            ))}
          </KeypadGrid>

          <ActionButtons>
            <ActionButton
              $variant="hangup"
              onClick={onHangup}
              disabled={!isCalling}
            >
              <FiX />
            </ActionButton>
            <ActionButton
              $variant="call"
              onClick={onCall}
              disabled={!phoneNumber || isCalling}
            >
              <FiPhone />
            </ActionButton>
          </ActionButtons>
        </>
      )}

      {activeTab === "history" && (
        <div style={{ textAlign: "center", padding: "2rem", color: "#94a3b8" }}>
          Call history will appear here
        </div>
      )}
    </DialPadContainer>
  );
}

