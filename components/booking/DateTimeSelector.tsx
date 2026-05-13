"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format, addDays, isBefore, startOfDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Clock, ArrowLeft, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { CalendarX } from "lucide-react";
import type { ServiceWithAddons, TimeSlot } from "@/types";

interface DateTimeSelectorProps {
  service: ServiceWithAddons;
  selectedDate?: Date;
  selectedTime?: string;
  onSelect: (date: Date, startTime: string) => void;
  onBack: () => void;
}

const DAYS_TO_SHOW = 14;

export function DateTimeSelector({
  service,
  selectedDate,
  selectedTime,
  onSelect,
  onBack,
}: DateTimeSelectorProps) {
  const [viewDate, setViewDate] = useState(selectedDate || new Date());
  const [pickedDate, setPickedDate] = useState<Date | null>(selectedDate || null);
  const [pickedTime, setPickedTime] = useState<string | null>(selectedTime || null);
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [startIdx, setStartIdx] = useState(0);

  const today = startOfDay(new Date());
  const days = Array.from({ length: DAYS_TO_SHOW }, (_, i) => addDays(today, i + 1));
  const visibleDays = days.slice(startIdx, startIdx + 7);

  useEffect(() => {
    if (!pickedDate) return;
    setLoading(true);
    fetch(
      `/api/availability?serviceId=${service.id}&date=${format(pickedDate, "yyyy-MM-dd")}`
    )
      .then((r) => r.json())
      .then((data: TimeSlot[]) => setSlots(data))
      .finally(() => setLoading(false));
  }, [pickedDate, service.id]);

  const canContinue = pickedDate && pickedTime;

  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar aos serviços
      </button>

      <h2 className="text-2xl font-bold text-white mb-2">Escolha a data e horário</h2>
      <p className="text-white/40 mb-8">
        Selecione um dia e horário disponível para sua sessão de{" "}
        <strong className="text-white/60">{service.name}</strong>.
      </p>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-3">
          <div className="card-premium p-6">
            {/* Month header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-white">
                {format(visibleDays[0], "MMMM yyyy", { locale: ptBR })}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setStartIdx(Math.max(0, startIdx - 7))}
                  disabled={startIdx === 0}
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/40 hover:text-white disabled:opacity-30 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setStartIdx(Math.min(DAYS_TO_SHOW - 7, startIdx + 7))}
                  disabled={startIdx >= DAYS_TO_SHOW - 7}
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/40 hover:text-white disabled:opacity-30 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((d) => (
                <div key={d} className="text-center text-xs font-medium text-white/30 py-2">
                  {d}
                </div>
              ))}
            </div>

            {/* Days */}
            <div className="grid grid-cols-7 gap-2">
              {visibleDays.map((day) => {
                const isToday = format(day, "yyyy-MM-dd") === format(today, "yyyy-MM-dd");
                const isPast = isBefore(day, today);
                const isSelected =
                  pickedDate && format(day, "yyyy-MM-dd") === format(pickedDate, "yyyy-MM-dd");
                const dayOfWeek = day.getDay();
                const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

                return (
                  <motion.button
                    key={day.toISOString()}
                    whileHover={!isPast && !isWeekend ? { scale: 1.05 } : {}}
                    onClick={() => {
                      if (!isPast && !isWeekend) {
                        setPickedDate(day);
                        setPickedTime(null);
                      }
                    }}
                    disabled={isPast || isWeekend}
                    className={cn(
                      "aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-medium transition-all duration-200",
                      isSelected
                        ? "bg-brand-600 text-white shadow-glow-sm"
                        : isPast || isWeekend
                        ? "text-white/15 cursor-not-allowed"
                        : "text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
                    )}
                  >
                    <span>{format(day, "d")}</span>
                    {isToday && !isSelected && (
                      <span className="w-1 h-1 rounded-full bg-brand-400 mt-0.5" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {pickedDate && (
            <div className="mt-2 text-sm text-white/30 text-center">
              {format(pickedDate, "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
            </div>
          )}
        </div>

        {/* Time slots */}
        <div className="lg:col-span-2">
          <div className="card-premium p-6 h-full">
            <h3 className="font-semibold text-white mb-1">Horários disponíveis</h3>
            <p className="text-xs text-white/30 mb-5">
              Duração: {service.duration / 60}h ({service.duration} min)
            </p>

            {!pickedDate ? (
              <div className="flex flex-col items-center justify-center h-48 text-center">
                <Clock className="w-8 h-8 text-white/15 mb-3" />
                <p className="text-sm text-white/30">Selecione uma data</p>
              </div>
            ) : loading ? (
              <div className="flex items-center justify-center h-48">
                <Loader2 className="w-6 h-6 text-brand-400 animate-spin" />
              </div>
            ) : slots.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-center">
                <Clock className="w-8 h-8 text-white/15 mb-3" />
                <p className="text-sm text-white/30">Nenhum horário disponível</p>
                <p className="text-xs text-white/20 mt-1">Escolha outra data</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
                {slots.map((slot) => (
                  <motion.button
                    key={slot.time}
                    whileHover={slot.available ? { scale: 1.03 } : {}}
                    onClick={() => slot.available && setPickedTime(slot.time)}
                    disabled={!slot.available}
                    title={
                      slot.blockedBy === "calendar" ? "Ocupado na sua agenda Google"
                      : slot.blockedBy === "booking"  ? "Horário já reservado"
                      : slot.blockedBy === "manual"   ? "Bloqueado manualmente"
                      : undefined
                    }
                    className={cn(
                      "py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-150 text-left relative",
                      pickedTime === slot.time
                        ? "bg-brand-600 text-white shadow-glow-sm"
                        : slot.available
                        ? "glass border border-white/[0.08] text-white/60 hover:border-white/20 hover:text-white"
                        : slot.blockedBy === "calendar"
                        ? "text-white/20 cursor-not-allowed bg-white/[0.01] border border-white/[0.04]"
                        : "text-white/15 cursor-not-allowed bg-white/[0.01] line-through"
                    )}
                  >
                    <span className={cn(slot.blockedBy === "calendar" && "line-through")}>
                      {slot.time}
                    </span>
                    {slot.blockedBy === "calendar" && (
                      <CalendarX className="w-3 h-3 text-white/20 absolute top-1 right-1" />
                    )}
                    {pickedTime === slot.time && (
                      <div className="text-[10px] text-brand-300">até {slot.endTime}</div>
                    )}
                  </motion.button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Continue */}
      <div className="mt-8 flex justify-end">
        <motion.button
          whileHover={canContinue ? { scale: 1.02 } : {}}
          onClick={() => canContinue && onSelect(pickedDate!, pickedTime!)}
          disabled={!canContinue}
          className={cn(
            "px-8 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200",
            canContinue
              ? "bg-brand-600 hover:bg-brand-500 text-white btn-glow"
              : "bg-white/5 text-white/20 cursor-not-allowed"
          )}
        >
          Continuar
        </motion.button>
      </div>
    </div>
  );
}
