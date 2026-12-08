"use client";

import { useState } from "react";
import { UserRound } from "lucide-react";
import { currentViewAs } from "@/lib/viewAs";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { roleLabelOf } from "@shared/admin/viewerSchema";
import PayoutAccountCard from "@/pages/gym/PayoutAccountCard";
import { Card, Row, RowGroup } from "@/pages/gym/portalCards";
import { AdminChecking } from "./AdminShell";
import { MachinesShell, NoAccess } from "./machines/MachinesShell";
import { MachinesHeader } from "./machines/MachinesUi";
import { useMachineGuard } from "./machines/viewer";

export default function AdminAccount() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <Account session={guard.session} />;
}

function Account({ session }: { session: MachineViewer }) {
  const [adding, setAdding] = useState(false);
  const own = session.role === "partner" && !currentViewAs();
  return (
    <MachinesShell session={session} section="account">
      <MachinesHeader title="Account details" subtitle="Who we have on file, and where your payout is sent." />
      {own ? (
        <div className="grid max-w-3xl gap-4">
          <Card icon={UserRound} label="Your details" testId="card-account-details">
            <RowGroup>
              <Row label="Name" value={session.partnerName ?? session.name} />
              <Row label="Type" value={roleLabelOf(session)} />
              {session.email && <Row label="Email" value={session.email} />}
              {session.partnerId && <Row label="Account ID" value={session.partnerId} />}
            </RowGroup>
            <p className="text-sm leading-relaxed text-muted-foreground">To change any of these, contact MuscleBoxPro.</p>
          </Card>
          <PayoutAccountCard formOpen={adding} onFormOpenChange={setAdding} />
        </div>
      ) : (
        <NoAccess />
      )}
    </MachinesShell>
  );
}
