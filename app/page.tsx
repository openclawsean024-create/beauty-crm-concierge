import { Sidebar, MobileBottomNav } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { NextAppointmentCard } from "@/components/home/NextAppointmentCard";
import { MemberPlanCard } from "@/components/home/MemberPlanCard";
import { EffectTimeline } from "@/components/home/EffectTimeline";
import { NextRecommendedCard } from "@/components/home/NextRecommendedCard";
import { ConsultantCard } from "@/components/home/ConsultantCard";
import { MobileQuickActions } from "@/components/home/MobileQuickActions";
import {
  appointments,
  plans,
  effectRecords,
  consultants,
  treatments,
} from "@/data/mock";

export default function HomePage() {
  const upcoming = appointments.filter((a) => a.status === "upcoming");
  const nextAppt = upcoming[0];
  const plan = plans[0];
  const consultant = consultants[0];
  const nextRecommended = treatments.find((t) => t.id === "T-02")!;

  return (
    <div className="min-h-screen flex bg-cream-100">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />

        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 pb-24 lg:pb-10">
          {/* Mobile-only quick actions */}
          <div className="lg:hidden mb-4">
            <MobileQuickActions />
          </div>

          {/* DESKTOP / TABLET LAYOUT */}
          <div className="hidden lg:grid grid-cols-12 gap-5">
            {/* 左欄：下一次預約 + 效果紀錄 */}
            <div className="col-span-12 xl:col-span-7 space-y-5">
              <NextAppointmentCard appointment={nextAppt} />
              <EffectTimeline records={effectRecords} />
            </div>

            {/* 右欄：方案 + 下次推薦 + 顧問 */}
            <div className="col-span-12 xl:col-span-5 space-y-5">
              <MemberPlanCard plan={plan} />
              <NextRecommendedCard
                treatment={nextRecommended}
                suggestedDate="2024-06-28"
                suggestedWeekday="五"
              />
              <ConsultantCard consultant={consultant} />
            </div>
          </div>

          {/* MOBILE LAYOUT */}
          <div className="lg:hidden space-y-4">
            <NextAppointmentCard appointment={nextAppt} />
            <MemberPlanCard plan={plan} />
            <EffectTimeline records={effectRecords} />
            <NextRecommendedCard
              treatment={nextRecommended}
              suggestedDate="2024-06-28"
              suggestedWeekday="五"
            />
            <ConsultantCard consultant={consultant} />
          </div>
        </main>
      </div>

      <MobileBottomNav />
    </div>
  );
}
