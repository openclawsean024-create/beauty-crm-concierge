"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Clock } from "lucide-react";
import { Appointment, getTreatment, getConsultant } from "@/data/mock";
import { formatDate } from "@/lib/utils";

type Props = { appointment: Appointment };

export function NextAppointmentCard({ appointment }: Props) {
  const treatment = getTreatment(appointment.treatmentId);
  const consultant = getConsultant(appointment.consultantId);

  return (
    <motion.article
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="bg-white rounded-card shadow-card border border-gold-500/10 overflow-hidden group"
    >
      <div className="flex flex-col sm:flex-row">
        <div className="relative w-full sm:w-[120px] h-[110px] sm:h-auto shrink-0 overflow-hidden">
          <Image
            src={treatment?.image || ""}
            alt={treatment?.name || ""}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="120px"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-ink-900/30 to-transparent" />
          <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] tracking-wider bg-white/90 backdrop-blur-sm text-gold-600 rounded-full">
            下一次預約
          </span>
        </div>

        <div className="flex-1 p-4 lg:p-5 flex flex-col justify-between min-w-0">
          <div>
            <h3 className="font-serif-display text-base lg:text-lg text-ink-900 leading-snug">
              {treatment?.name}
            </h3>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center gap-2 text-[12px] text-ink-700">
                <Calendar className="h-3.5 w-3.5 text-gold-600" strokeWidth={1.8} />
                <span className="font-display-num">
                  {formatDate(appointment.date, { weekday: true })}
                </span>
                <span className="text-ink-muted">·</span>
                <Clock className="h-3.5 w-3.5 text-gold-600" strokeWidth={1.8} />
                <span className="font-display-num">{appointment.time}</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-ink-500">
                <MapPin className="h-3.5 w-3.5 text-gold-600/70" strokeWidth={1.8} />
                <span>
                  {appointment.store} {appointment.room}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src={consultant?.avatar}
                alt={consultant?.name}
                className="h-7 w-7 rounded-full object-cover ring-2 ring-white"
              />
              <div className="text-[11px] text-ink-700">
                顧問 <span className="font-medium text-ink-900">{consultant?.name}</span>
              </div>
            </div>
            <button className="text-[12px] text-gold-700 hover:text-gold-600 font-medium flex items-center gap-1 group/btn">
              查看預約
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5"
                strokeWidth={2}
              />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
