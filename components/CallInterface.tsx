"use client";

import { useEffect, useState, useRef } from "react";
import styled from "styled-components";
import { Device } from "@twilio/voice-sdk";
import { useAuth } from "@/contexts/AuthContext";
import Header from "./Header";
import FeatureCard from "./FeatureCard";
import DialPad from "./DialPad";
import {
  FiGlobe,
  FiUser,
  FiGift,
  FiDollarSign,
  FiPhone,
  FiClock,
} from "react-icons/fi";

const Container = styled.div`
  min-h-screen;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 2rem;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
`;

const StatusBadge = styled.div<{ $status: string }>`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  background: ${({ $status }) => {
    switch ($status) {
      case "ready":
        return "rgba(34, 197, 94, 0.15)";
      case "calling":
        return "rgba(59, 130, 246, 0.15)";
      case "error":
        return "rgba(239, 68, 68, 0.15)";
      default:
        return "rgba(148, 163, 184, 0.15)";
    }
  }};
  color: ${({ $status }) => {
    switch ($status) {
      case "ready":
        return "#22c55e";
      case "calling":
        return "#3b82f6";
      case "error":
        return "#ef4444";
      default:
        return "#94a3b8";
    }
  }};
  border: 1px solid
    ${({ $status }) => {
      switch ($status) {
        case "ready":
          return "rgba(34, 197, 94, 0.3)";
        case "calling":
          return "rgba(59, 130, 246, 0.3)";
        case "error":
          return "rgba(239, 68, 68, 0.3)";
        default:
          return "rgba(148, 163, 184, 0.3)";
      }
    }};
`;

const StatusDot = styled.div<{ $status: string }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ $status }) => {
    switch ($status) {
      case "ready":
        return "#22c55e";
      case "calling":
        return "#3b82f6";
      case "error":
        return "#ef4444";
      default:
        return "#94a3b8";
    }
  }};
`;

export default function CallInterface() {
  const { user } = useAuth();
  const [device, setDevice] = useState<Device | null>(null);
  const [status, setStatus] = useState<string>("disconnected");
  const [isCalling, setIsCalling] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [connection, setConnection] = useState<any>(null);
  const [callerId, setCallerId] = useState("Anonymous");
  const deviceRef = useRef<Device | null>(null);

  useEffect(() => {
    async function setupDevice() {
      try {
        const res = await fetch("/api/twilio/token", { method: "POST" });
        const data = await res.json();

        if (!data.token) {
          throw new Error("No token received");
        }

        const dev = new (Device as any)(data.token, {
          codecPreferences: ["opus", "pcmu"],
          fakeLocalDTMF: true,
        });

        dev.on("ready", () => {
          setStatus("ready");
          console.log("Twilio Device ready");
        });

        dev.on("offline", () => {
          setStatus("offline");
        });

        dev.on("error", (err: any) => {
          console.error("Twilio Device error", err);
          setStatus("error");
        });

        dev.on("incoming", (conn: any) => {
          console.log("Incoming call", conn);
          setStatus("incoming");
        });

        deviceRef.current = dev;
        setDevice(dev);
      } catch (e) {
        console.error("Setup error", e);
        setStatus("error");
      }
    }

    setupDevice();

    return () => {
      if (deviceRef.current) {
        (deviceRef.current as any).destroy();
      }
    };
  }, []);

  const handleCall = async () => {
    if (!device || !phoneNumber) return;

    setIsCalling(true);
    setStatus("calling");

    try {
      // Format phone number with country code if not already included
      let formattedNumber = phoneNumber;
      if (!formattedNumber.startsWith("+")) {
        formattedNumber = `+1${formattedNumber.replace(/\D/g, "")}`;
      }

      const conn = (device as any).connect({ To: formattedNumber });

      conn.on("accept", () => {
        setStatus("connected");
      });

      conn.on("disconnect", () => {
        setIsCalling(false);
        setStatus("ready");
        setConnection(null);

        // Log call to Supabase
        fetch("/api/calls/log", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to_number: formattedNumber,
            status: "completed",
            duration: 0,
            user_id: user?.id || null,
          }),
        }).catch(console.error);
      });

      conn.on("cancel", () => {
        setIsCalling(false);
        setStatus("ready");
        setConnection(null);
      });

      setConnection(conn);
    } catch (error) {
      console.error("Call error", error);
      setIsCalling(false);
      setStatus("error");
    }
  };

  const handleHangup = () => {
    if (connection) {
      (connection as any).disconnect();
    }
    if (device) {
      (device as any).disconnectAll();
    }
    setIsCalling(false);
    setStatus("ready");
    setConnection(null);
  };

  return (
    <Container>
      <Header />
      <MainContent>
        {/* Left Column - Features */}
        <Column>
          <StatusBadge $status={status}>
            <StatusDot $status={status} />
            <span className="capitalize">
              {status === "disconnected" && "Connecting..."}
              {status === "ready" && "Ready"}
              {status === "calling" && "Calling..."}
              {status === "connected" && "Connected"}
              {status === "error" && "Error"}
              {status === "offline" && "Offline"}
            </span>
          </StatusBadge>

          <FeatureCard
            icon={<FiGlobe />}
            title="International Calls"
            description="Make crystal-clear calls to any country directly from your browser. No downloads needed."
          />
          <FeatureCard
            icon={<FiUser />}
            title="Personal ID"
            description="Set your own caller ID for a professional and personal touch."
          />
          <FeatureCard
            icon={<FiGift />}
            title="FREE CREDITS"
            description="Get Started with free credit for your first call."
          />
        </Column>

        {/* Middle Column - Call Interface */}
        <Column>
          <DialPad
            phoneNumber={phoneNumber}
            onNumberChange={setPhoneNumber}
            onCall={handleCall}
            onHangup={handleHangup}
            isCalling={isCalling}
            callerId={callerId}
            currentRate="0.03$/min"
          />
        </Column>

        {/* Right Column - Benefits */}
        <Column>
          <FeatureCard
            icon={<FiDollarSign />}
            title="Low Rates"
            description="Competitive international rates starting from just $0.01/minute. Pay only for what you use."
          />
          <FeatureCard
            icon={<FiPhone />}
            title="High Quality CALLS"
            description="Crystal clear HD voice quality for all your international calls."
          />
          <FeatureCard
            icon={<FiClock />}
            title="No Expiration on Credits"
            description="Credits never expire."
          />
        </Column>
      </MainContent>
    </Container>
  );
}
