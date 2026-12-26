import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AppointmentsTabs } from "@/components/appointments/AppointmentsTabs";
import { PageHeader } from "@/components/ui/shared";
import { t } from "@/i18n";

export const metadata: Metadata = pageMetadata("seo.appointmentsTitle", "seo.appointmentsDescription", "/appointments");

export default function AppointmentsPage() {
  return (
    <div className="animate-fade-up">
      <PageHeader title={t("appointments.title")} subtitle={t("appointments.subtitle")} />
      <div className="px-4 pt-4">
        <AppointmentsTabs />
      </div>
    </div>
  );
}
