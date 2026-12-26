import { AppointmentsTabs } from "@/components/appointments/AppointmentsTabs";
import { PageHeader } from "@/components/ui/shared";

export default function AppointmentsPage() {
  return (
    <div className="animate-fade-up">
      <PageHeader title="My Treatments" subtitle="Your upcoming and past appointments & tests" />
      <div className="px-4 pt-4">
        <AppointmentsTabs />
      </div>
    </div>
  );
}
