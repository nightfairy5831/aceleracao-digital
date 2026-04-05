import MemberGuard from "@/components/MemberGuard";

export default function MembrosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MemberGuard>{children}</MemberGuard>;
}
