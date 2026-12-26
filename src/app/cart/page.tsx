"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock, CheckCircle2, MapPin, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { branches, getTreatment, timeSlots } from "@/data/mock";
import { formatPkr, nextDays, uid } from "@/lib/format";
import { useMedTrackStore } from "@/store/useMedTrackStore";
import { EmptyState, PageHeader, inputClass, labelClass } from "@/components/ui/shared";
import { confirmButtonStyle } from "@/components/ui/AddToCartSheet";
import { t } from "@/i18n";

export default function CartPage() {
  const router = useRouter();
  const cart = useMedTrackStore((s) => s.cart);
  const setCartQty = useMedTrackStore((s) => s.setCartQty);
  const removeFromCart = useMedTrackStore((s) => s.removeFromCart);
  const clearCart = useMedTrackStore((s) => s.clearCart);
  const addBookings = useMedTrackStore((s) => s.addBookings);
  const profile = useMedTrackStore((s) => s.profile);

  const days = useMemo(() => nextDays(7), []);
  const [patientName, setPatientName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [branchSlug, setBranchSlug] = useState(branches[0].slug);
  const [dateLabel, setDateLabel] = useState(days[0].label);
  const [timeSlot, setTimeSlot] = useState(timeSlots[1]);
  const [collection, setCollection] = useState(t("common.visitLab"));
  const [error, setError] = useState("");

  const items = cart
    .map((i) => ({ ...i, treatment: getTreatment(i.treatmentId) }))
    .filter((i) => i.treatment);
  const subtotal = items.reduce((sum, i) => sum + i.treatment!.pricePkr * i.qty, 0);
  const discount = subtotal >= 5000 ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const checkout = () => {
    if (!patientName.trim()) return setError(t("common.errorPatientName"));
    if (phone.replace(/\D/g, "").length < 10) return setError(t("common.errorPhone"));
    addBookings(
      items.map((i) => {
        const itemBranchSlug = i.branchSlug ?? branchSlug;
        const branch = branches.find((b) => b.slug === itemBranchSlug);
        return {
        id: uid(),
        kind: "treatment" as const,
        title: i.qty > 1 ? t("common.timesQuantity", { name: i.treatment!.name, qty: i.qty }) : i.treatment!.name,
        subtitle: `${i.treatment!.category} · ${branch?.name ?? ""}`,
        branchSlug: itemBranchSlug,
        dateLabel: i.dateLabel ?? dateLabel,
        timeSlot: i.timeSlot ?? timeSlot,
        visitType: i.collection ?? collection,
        pricePkr: i.treatment!.pricePkr * i.qty,
        patientName: patientName.trim(),
        status: "upcoming" as const,
        reportStatus: i.treatment!.turnaround,
        createdAt: new Date().toISOString(),
        };
      }),
      t(items.length > 1 ? "cart.orderConfirmedMany" : "cart.orderConfirmedOne", { count: items.length, date: dateLabel, time: timeSlot }),
    );
    clearCart();
    router.push("/appointments");
  };

  return (
    <div className="animate-fade-up">
      <PageHeader title={t("cart.title")} subtitle={t("cart.subtitle")} />
      {items.length === 0 ? (
        <div className="px-4 pt-6">
          <div className="mb-4 grid place-items-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-mint-soft text-brand-dark">
              <ShoppingCart className="h-9 w-9" />
            </span>
          </div>
          <EmptyState
            title={t("cart.emptyTitle")}
            hint={t("cart.emptyHint")}
            actionHref="/treatments"
            actionLabel={t("cart.browseTreatments")}
          />
        </div>
      ) : (
        <div className="space-y-4 px-4 pt-4">
          <div className="space-y-3">
            {items.map(({ treatment, qty, dateLabel: itemDate, timeSlot: itemTime, branchSlug: itemBranch, collection: itemCollection }) => (
              <article key={treatment!.id} className="card-shadow rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-extrabold leading-snug tracking-tight text-ink">{treatment!.name}</h3>
                    <p className="mt-0.5 text-[12px] font-semibold text-slate-500">
                      {treatment!.category} · {treatment!.turnaround}
                    </p>
                    {(itemDate || itemBranch) && (
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-bold text-brand-dark">
                        {itemDate && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-mint-soft px-2 py-0.5 ring-1 ring-emerald-100">
                            <CalendarClock className="h-3.5 w-3.5" /> {itemDate} · {itemTime}
                          </span>
                        )}
                        {itemBranch && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 ring-1 ring-teal-900/5">
                            <MapPin className="h-3.5 w-3.5" />
                            {branches.find((b) => b.slug === itemBranch)?.name} · {itemCollection}
                          </span>
                        )}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => removeFromCart(treatment!.id)}
                    aria-label={t("common.removeFromCart", { name: treatment!.name })}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-500 transition active:scale-90"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-dashed border-teal-900/10 pt-3">
                  <div className="inline-flex items-center gap-1 rounded-full bg-surface p-1 ring-1 ring-teal-900/10">
                    <button
                      onClick={() => setCartQty(treatment!.id, qty - 1)}
                      aria-label={t("common.decreaseQuantity")}
                      className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink shadow-sm transition active:scale-90"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-7 text-center font-extrabold text-ink">{qty}</span>
                    <button
                      onClick={() => setCartQty(treatment!.id, qty + 1)}
                      aria-label={t("common.increaseQuantity")}
                      className="grid h-8 w-8 place-items-center rounded-full bg-deep text-white shadow-sm transition active:scale-90"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="font-extrabold text-ink">
                    {formatPkr(treatment!.pricePkr * qty)}
                    {qty > 1 && (
                      <span className="ml-1.5 text-[12px] font-semibold text-slate-400">
                        {t("common.eachPrice", { price: formatPkr(treatment!.pricePkr) })}
                      </span>
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              checkout();
            }}
          >
            <div className="card-shadow space-y-4 rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5">
              <h3 className="font-extrabold tracking-tight text-ink">{t("cart.patientDetails")}</h3>
              <div>
                <label htmlFor="cartName" className={labelClass}>{t("common.patientName")}</label>
                <input id="cartName" value={patientName} onChange={(e) => setPatientName(e.target.value)} className={inputClass} placeholder={t("common.fullNamePlaceholder")} />
              </div>
              <div>
                <label htmlFor="cartPhone" className={labelClass}>{t("common.phoneNumber")}</label>
                <input id="cartPhone" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} placeholder={t("common.phonePlaceholder")} inputMode="tel" />
              </div>
              <div>
                <label htmlFor="cartBranch" className={labelClass}>{t("common.hospitalBranch")}</label>
                <select id="cartBranch" value={branchSlug} onChange={(e) => setBranchSlug(e.target.value)} className={inputClass}>
                  {branches.map((b) => (
                    <option key={b.slug} value={b.slug}>{t("common.branchOption", { name: b.name, area: b.area })}</option>
                  ))}
                </select>
              </div>
              <div>
                <span className={labelClass}>{t("common.collection")}</span>
                <div className="grid grid-cols-2 gap-2.5">
                  {[t("common.visitLab"), t("common.homeCollection")].map((option) => (
                    <button
                      type="button"
                      key={option}
                      onClick={() => setCollection(option)}
                      aria-pressed={collection === option}
                      className={`rounded-full py-3 text-sm font-extrabold transition active:scale-[0.98] ${
                        collection === option
                          ? "bg-deep text-white shadow-md shadow-deep/25"
                          : "bg-surface text-slate-600 ring-1 ring-teal-900/10"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className={labelClass}>{t("common.selectDate")}</span>
                <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
                  {days.map((d) => (
                    <button
                      type="button"
                      key={d.label}
                      onClick={() => setDateLabel(d.label)}
                      aria-pressed={dateLabel === d.label}
                      className={`flex w-16 shrink-0 flex-col items-center rounded-3xl px-2 py-3 transition active:scale-95 ${
                        dateLabel === d.label
                          ? "bg-deep text-white shadow-md shadow-deep/25"
                          : "bg-surface text-slate-600 ring-1 ring-teal-900/10"
                      }`}
                    >
                      <span className="text-[11px] font-extrabold uppercase">{d.weekday}</span>
                      <span className="text-xl font-extrabold leading-tight">{d.dayNum}</span>
                      <span className="text-[11px] font-semibold opacity-70">{d.month}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label htmlFor="cartTime" className={labelClass}>{t("common.selectTime")}</label>
                <select id="cartTime" value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)} className={inputClass}>
                  {timeSlots.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="card-shadow rounded-[1.6rem] bg-white p-4 ring-1 ring-teal-900/5">
              <div className="flex justify-between text-sm text-slate-600">
                <span>{t("cart.subtotal")}</span>
                <span className="font-bold text-ink">{formatPkr(subtotal)}</span>
              </div>
              <div className="mt-1.5 flex justify-between text-sm text-slate-600">
                <span>{t("cart.discount")} {discount > 0 ? t("cart.discountNote") : ""}</span>
                <span className="font-bold text-emerald-600">− {formatPkr(discount)}</span>
              </div>
              <div className="mt-3 flex justify-between border-t border-dashed border-teal-900/10 pt-3">
                <span className="font-extrabold text-ink">{t("cart.totalToPay")}</span>
                <span className="text-lg font-extrabold text-ink">{formatPkr(total)}</span>
              </div>
            </div>
            {error && (
              <p role="alert" className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600 ring-1 ring-rose-100">
                {error}
              </p>
            )}
            <div style={{ bottom: 16 }} className="sticky bottom-4 z-30">
              <button
                type="submit"
                style={confirmButtonStyle}
                className="flex w-full items-center justify-center gap-2 rounded-full text-[15px] font-extrabold text-white transition active:scale-[0.98]"
              >
                <CheckCircle2 className="h-5 w-5" /> {t("cart.confirmOrderWithPrice", { price: formatPkr(total) })}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
