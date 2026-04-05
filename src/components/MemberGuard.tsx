"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface MemberGuardProps {
  children: React.ReactNode;
}

export default function MemberGuard({ children }: MemberGuardProps) {
  const router = useRouter();
  const [isMember, setIsMember] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkMembership = () => {
      const memberStatus = sessionStorage.getItem("membro");
      if (memberStatus === "true") {
        setIsMember(true);
      } else {
        router.push("/login");
      }
      setIsChecking(false);
    };

    checkMembership();
  }, [router]);

  if (isChecking) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!isMember) {
    return null;
  }

  return <>{children}</>;
}
