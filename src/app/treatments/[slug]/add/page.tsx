import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { getTreatment, treatments } from "@/data/mock";
import { AddToCartForm } from "@/components/ui/AddToCartSheet";
import { PageHeader } from "@/components/ui/shared";
import { t } from "@/i18n";

export function generateStaticParams() {
  return treatments.map((treatment) => ({ slug: treatment.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatment(slug);
  if (!treatment) return {};
  return pageMetadata("seo.addTitle", "seo.addDescription", `/treatments/${slug}/add`, {
    name: treatment.name,
  });
}

export default async function AddToCartPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatment(slug);
  if (!treatment) notFound();
  return (
    <div className="animate-fade-up">
      <PageHeader title={t("addToCart.title")} subtitle={t("addToCart.subtitle")} />
      <AddToCartForm treatment={treatment} />
    </div>
  );
}
