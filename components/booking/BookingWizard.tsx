"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ServiceSelector } from "./ServiceSelector";
import { DateTimeSelector } from "./DateTimeSelector";
import { BookingDetails } from "./BookingDetails";
import { BookingConfirmation } from "./BookingConfirmation";
import type { ServiceWithAddons, BookingFormData } from "@/types";

type Step = "service" | "datetime" | "details" | "confirmation";

interface BookingWizardProps {
  services: ServiceWithAddons[];
  initialPlan?: string;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 60 : -60,
    opacity: 0,
  }),
};

export function BookingWizard({ services, initialPlan }: BookingWizardProps) {
  const [step, setStep] = useState<Step>("service");
  const [direction, setDirection] = useState(1);
  const [formData, setFormData] = useState<Partial<BookingFormData>>({
    addonIds: [],
    guests: 1,
    serviceId: initialPlan
      ? services.find((s) => s.slug === initialPlan)?.id
      : undefined,
  });

  const selectedService = services.find((s) => s.id === formData.serviceId);

  const navigate = (nextStep: Step, dir: number) => {
    setDirection(dir);
    setStep(nextStep);
  };

  const steps: Step[] = ["service", "datetime", "details", "confirmation"];
  const stepIndex = steps.indexOf(step);

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={step}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {step === "service" && (
            <ServiceSelector
              services={services}
              selectedId={formData.serviceId}
              onSelect={(serviceId) => {
                setFormData((prev) => ({ ...prev, serviceId, addonIds: [] }));
                navigate("datetime", 1);
              }}
            />
          )}

          {step === "datetime" && selectedService && (
            <DateTimeSelector
              service={selectedService}
              selectedDate={formData.date}
              selectedTime={formData.startTime}
              onSelect={(date, startTime) => {
                setFormData((prev) => ({ ...prev, date, startTime }));
                navigate("details", 1);
              }}
              onBack={() => navigate("service", -1)}
            />
          )}

          {step === "details" && selectedService && formData.date && formData.startTime && (
            <BookingDetails
              service={selectedService}
              formData={formData as BookingFormData}
              onUpdate={(data) => setFormData((prev) => ({ ...prev, ...data }))}
              onBack={() => navigate("datetime", -1)}
              onNext={(finalData) => {
                setFormData((prev) => ({ ...prev, ...finalData }));
                navigate("confirmation", 1);
              }}
            />
          )}

          {step === "confirmation" && selectedService && (
            <BookingConfirmation
              service={selectedService}
              formData={formData as BookingFormData}
              onBack={() => navigate("details", -1)}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
