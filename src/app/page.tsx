import { Suspense } from "react";
import { AuditFunnel } from "@/components/audit-funnel";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <AuditFunnel />
    </Suspense>
  );
}
