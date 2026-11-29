"use client";

import {
  Suspense,
  useState,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
  type FormEvent,
} from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MapPin,
  Clock,
  Calendar,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  User,
  Car,
  Wrench,
  FileText,
  Check,
  Truck,
  Moon,
  ExternalLink,
  Shield,
} from "lucide-react";

// ============================================================================
// STOCK IMAGES (Picsum — always works, no 404)
// ============================================================================
const IMG = {
  workshop: "/images/image 5.webp",
  redCar: "/images/image 6.webp",
};

// ============================================================================
// TYPES
// ============================================================================
type ContactMethod = "call" | "text" | "email" | "";

type FormData = {
  // Step 1 — Personal
  fullName: string;
  phone: string;
  email: string;
  contactMethod: ContactMethod;
  // Step 2 — Vehicle
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  mileage: string;
  // Step 3 — Service
  serviceCategory: string;
  problemDescription: string;
  dropOffDate: string;
  requestShuttle: boolean;
  useNightDrop: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

type Step = 1 | 2 | 3 | 4 | 5; // 5 = success

// ============================================================================
// CONSTANTS
// ============================================================================
const SERVICE_CATEGORIES = [
  "Maintenance",
  "Brakes, Alignment & Suspension",
  "Engine, Transmission & Clutch",
  "Heating & A/C",
  "Diagnostics & Emissions",
  "Hybrid & Electric",
  "Other",
];

/** Maps URL slugs (from ?service=brakes) to the form category value. */
const SERVICE_SLUG_MAP: Record<string, string> = {
  maintenance: "Maintenance",
  brakes: "Brakes, Alignment & Suspension",
  engine: "Engine, Transmission & Clutch",
  hvac: "Heating & A/C",
  diagnostics: "Diagnostics & Emissions",
  "hybrid-ev": "Hybrid & Electric",
  "hybrid-electric": "Hybrid & Electric",
  other: "Other",
};

const INITIAL_FORM_DATA: FormData = {
  fullName: "",
  phone: "",
  email: "",
  contactMethod: "",
  vehicleYear: "",
  vehicleMake: "",
  vehicleModel: "",
  mileage: "",
  serviceCategory: "",
  problemDescription: "",
  dropOffDate: "",
  requestShuttle: false,
  useNightDrop: false,
};

const STEPS = [
  { number: 1, label: "Your Info", icon: User },
  { number: 2, label: "Your Vehicle", icon: Car },
  { number: 3, label: "Service", icon: Wrench },
  { number: 4, label: "Review", icon: FileText },
] as const;

// ============================================================================
// HELPERS
// ============================================================================
/** Returns today's date as YYYY-MM-DD for the <input type="date" min attribute. */
function getTodayISO(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s\-()]{7,}$/;

// ============================================================================
// VALIDATION
// ============================================================================
function validateStep(step: number, data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (step === 1) {
    if (!data.fullName.trim()) errors.fullName = "Full name is required";
    else if (data.fullName.trim().length < 2) errors.fullName = "Name is too short";

    if (!data.phone.trim()) errors.phone = "Phone number is required";
    else if (!PHONE_REGEX.test(data.phone.trim())) errors.phone = "Enter a valid phone number";

    if (!data.email.trim()) errors.email = "Email address is required";
    else if (!EMAIL_REGEX.test(data.email.trim())) errors.email = "Enter a valid email address";

    if (!data.contactMethod) errors.contactMethod = "Please select a contact method";
  }

  if (step === 2) {
    if (!data.vehicleYear.trim()) errors.vehicleYear = "Year is required";
    else {
      const y = Number(data.vehicleYear);
      const currentYear = new Date().getFullYear();
      if (isNaN(y) || y < 1900 || y > currentYear + 1) {
        errors.vehicleYear = `Enter a year between 1900 and ${currentYear + 1}`;
      }
    }
    if (!data.vehicleMake.trim()) errors.vehicleMake = "Make is required";
    if (!data.vehicleModel.trim()) errors.vehicleModel = "Model is required";
  }

  if (step === 3) {
    if (!data.serviceCategory) errors.serviceCategory = "Please select a service category";

    if (!data.problemDescription.trim()) {
      errors.problemDescription = "Please describe the problem or service needed";
    } else if (data.problemDescription.trim().length < 10) {
      errors.problemDescription = "Please provide a bit more detail (at least 10 characters)";
    }

    if (!data.dropOffDate) {
      errors.dropOffDate = "Please select a drop-off date";
    } else {
      const selected = new Date(data.dropOffDate + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        errors.dropOffDate = "Date cannot be in the past";
      } else {
        const day = selected.getDay();
        if (day === 0 || day === 6) {
          errors.dropOffDate = "We are closed on weekends — please select a weekday (Mon–Fri)";
        }
      }
    }
  }

  return errors;
}

function getStepFields(step: number): (keyof FormData)[] {
  if (step === 1) return ["fullName", "phone", "email", "contactMethod"];
  if (step === 2) return ["vehicleYear", "vehicleMake", "vehicleModel"];
  if (step === 3) return ["serviceCategory", "problemDescription", "dropOffDate"];
  return [];
}

// ============================================================================
// SHARED HOOKS
// ============================================================================
function useInView() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, isVisible } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ============================================================================
// REUSABLE FORM COMPONENTS
// ============================================================================
function InputField({
  label,
  id,
  required,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  inputMode,
}: {
  label: string;
  id: string;
  required?: boolean;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  placeholder?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
}) {
  const hasError = !!error;
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#F7F3EA]"
      >
        {label} {required && <span className="text-[#F87171]">*</span>}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${id}-error` : undefined}
        className="w-full rounded-lg border bg-[#1E2328] px-4 py-3 text-sm font-semibold text-[#F7F3EA] placeholder:text-[#6B7280] focus:border-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
        style={{ borderColor: hasError ? "#F87171" : "rgba(247,243,234,0.2)" }}
      />
      {hasError && <ErrorMessage id={`${id}-error`}>{error}</ErrorMessage>}
    </div>
  );
}

function CheckboxField({
  id,
  label,
  checked,
  onChange,
  icon: Icon,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#F7F3EA]/10 bg-[#1E2328]/50 p-3 transition-all duration-200 hover:border-[#B3261E]/40 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#B3261E]"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#B3261E] focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#2A2F35]"
      />
      <Icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#F87171]" aria-hidden="true" />
      <span className="text-sm text-[#D1D5DB]">{label}</span>
    </label>
  );
}

function ErrorMessage({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#F87171]"
    >
      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
      {children}
    </p>
  );
}

// ============================================================================
// SECTION 1 — CONTACT HERO
// ============================================================================
function ContactHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7F3EA] py-20 lg:py-28 dark:bg-[#1E2328]">
      <div className="absolute left-0 top-0 h-full w-2 bg-[#B3261E]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <div className="mb-4 flex items-center justify-center gap-3">
              <Calendar className="h-5 w-5 text-[#B3261E] dark:text-[#F87171]" aria-hidden="true" />
              <span className="rounded-full bg-[#B3261E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B3261E] dark:bg-[#F87171]/10 dark:text-[#F87171]">
                Request an Appointment
              </span>
            </div>
            <h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-[#1E2328] sm:text-5xl lg:text-6xl dark:text-[#F7F3EA]">
              Let&apos;s Get Your Vehicle
              <br />
              <span className="text-[#B3261E] dark:text-[#F87171]">Taken Care Of.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
              Tell us a little about yourself, your vehicle, and the service you
              need. We&apos;ll get back to you during business hours to confirm
              your appointment.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// PROGRESS BAR
// ============================================================================
function ProgressBar({ currentStep }: { currentStep: Step }) {
  return (
    <div className="mb-8" aria-label="Form progress">
      <div className="flex items-center justify-between">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const isActive = currentStep === s.number;
          const isCompleted = currentStep > s.number;
          return (
            <div key={s.number} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    isCompleted
                      ? "border-[#B3261E] bg-[#B3261E] text-white"
                      : isActive
                      ? "border-[#B3261E] bg-[#B3261E]/10 text-[#B3261E]"
                      : "border-[#F7F3EA]/20 bg-transparent text-[#9CA3AF]"
                  }`}
                  aria-current={isActive ? "step" : undefined}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>
                <span
                  className={`mt-2 hidden text-xs font-bold uppercase tracking-widest sm:block ${
                    isActive
                      ? "text-[#F87171]"
                      : isCompleted
                      ? "text-[#F7F3EA]"
                      : "text-[#9CA3AF]"
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 transition-all duration-300 ${
                    currentStep > s.number ? "bg-[#B3261E]" : "bg-[#F7F3EA]/10"
                  }`}
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// STEP 1 — YOUR INFORMATION
// ============================================================================
function StepOne({
  data,
  errors,
  touched,
  onChange,
  onBlur,
}: {
  data: FormData;
  errors: FormErrors;
  touched: Partial<Record<keyof FormData, boolean>>;
  onChange: <K extends keyof FormData>(key: K, value: FormData[K]) => void;
  onBlur: (key: keyof FormData) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-black uppercase tracking-tight text-[#F7F3EA]">
        Your Information
      </h2>
      <p className="mt-2 text-sm text-[#9CA3AF]">
        How can we reach you about your appointment?
      </p>

      <div className="mt-6 space-y-5">
        <InputField
          label="Full Name"
          id="fullName"
          required
          value={data.fullName}
          onChange={(v) => onChange("fullName", v)}
          onBlur={() => onBlur("fullName")}
          error={touched.fullName ? errors.fullName : undefined}
          placeholder="John Smith"
        />

        <InputField
          label="Phone Number"
          id="phone"
          required
          type="tel"
          value={data.phone}
          onChange={(v) => onChange("phone", v)}
          onBlur={() => onBlur("phone")}
          error={touched.phone ? errors.phone : undefined}
          placeholder="(303) 555-0123"
          inputMode="tel"
        />

        <InputField
          label="Email Address"
          id="email"
          required
          type="email"
          value={data.email}
          onChange={(v) => onChange("email", v)}
          onBlur={() => onBlur("email")}
          error={touched.email ? errors.email : undefined}
          placeholder="you@example.com"
          inputMode="email"
        />

        <div>
          <label className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#F7F3EA]">
            Preferred Contact Method <span className="text-[#F87171]">*</span>
          </label>
          <div
            className="grid grid-cols-3 gap-2"
            role="radiogroup"
            aria-label="Preferred contact method"
          >
            {(["call", "text", "email"] as const).map((method) => {
              const isSelected = data.contactMethod === method;
              return (
                <button
                  key={method}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onChange("contactMethod", method)}
                  onBlur={() => onBlur("contactMethod")}
                  className={`rounded-lg border px-4 py-3 text-sm font-bold uppercase tracking-wide transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#2A2F35] ${
                    isSelected
                      ? "border-[#B3261E] bg-[#B3261E] text-white"
                      : "border-[#F7F3EA]/20 bg-transparent text-[#F7F3EA] hover:border-[#F7F3EA]/40"
                  }`}
                >
                  {method}
                </button>
              );
            })}
          </div>
          {touched.contactMethod && errors.contactMethod && (
            <ErrorMessage>{errors.contactMethod}</ErrorMessage>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// STEP 2 — YOUR VEHICLE
// ============================================================================
function StepTwo({
  data,
  errors,
  touched,
  onChange,
  onBlur,
}: {
  data: FormData;
  errors: FormErrors;
  touched: Partial<Record<keyof FormData, boolean>>;
  onChange: <K extends keyof FormData>(key: K, value: FormData[K]) => void;
  onBlur: (key: keyof FormData) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-black uppercase tracking-tight text-[#F7F3EA]">
        Your Vehicle
      </h2>
      <p className="mt-2 text-sm text-[#9CA3AF]">
        Tell us about the vehicle you&apos;re bringing in.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <InputField
          label="Year"
          id="vehicleYear"
          required
          value={data.vehicleYear}
          onChange={(v) => onChange("vehicleYear", v)}
          onBlur={() => onBlur("vehicleYear")}
          error={touched.vehicleYear ? errors.vehicleYear : undefined}
          placeholder="2020"
          inputMode="numeric"
        />
        <InputField
          label="Make"
          id="vehicleMake"
          required
          value={data.vehicleMake}
          onChange={(v) => onChange("vehicleMake", v)}
          onBlur={() => onBlur("vehicleMake")}
          error={touched.vehicleMake ? errors.vehicleMake : undefined}
          placeholder="Toyota"
        />
        <InputField
          label="Model"
          id="vehicleModel"
          required
          value={data.vehicleModel}
          onChange={(v) => onChange("vehicleModel", v)}
          onBlur={() => onBlur("vehicleModel")}
          error={touched.vehicleModel ? errors.vehicleModel : undefined}
          placeholder="Camry"
        />
      </div>

      <div className="mt-5">
        <InputField
          label="Current Mileage (optional)"
          id="mileage"
          value={data.mileage}
          onChange={(v) => onChange("mileage", v)}
          onBlur={() => onBlur("mileage")}
          placeholder="45,000"
          inputMode="numeric"
        />
      </div>
    </div>
  );
}

// ============================================================================
// STEP 3 — SERVICE DETAILS
// ============================================================================
function StepThree({
  data,
  errors,
  touched,
  onChange,
  onBlur,
}: {
  data: FormData;
  errors: FormErrors;
  touched: Partial<Record<keyof FormData, boolean>>;
  onChange: <K extends keyof FormData>(key: K, value: FormData[K]) => void;
  onBlur: (key: keyof FormData) => void;
}) {
  const todayISO = useMemo(() => getTodayISO(), []);

  return (
    <div>
      <h2 className="text-2xl font-black uppercase tracking-tight text-[#F7F3EA]">
        Service Details
      </h2>
      <p className="mt-2 text-sm text-[#9CA3AF]">
        What does your vehicle need? We&apos;ll take it from there.
      </p>

      <div className="mt-6 space-y-5">
        {/* Service category */}
        <div>
          <label
            htmlFor="serviceCategory"
            className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#F7F3EA]"
          >
            Service Category <span className="text-[#F87171]">*</span>
          </label>
          <div className="relative">
            <select
              id="serviceCategory"
              value={data.serviceCategory}
              onChange={(e) => onChange("serviceCategory", e.target.value)}
              onBlur={() => onBlur("serviceCategory")}
              aria-invalid={!!(touched.serviceCategory && errors.serviceCategory)}
              aria-describedby={
                touched.serviceCategory && errors.serviceCategory
                  ? "serviceCategory-error"
                  : undefined
              }
              className="w-full appearance-none rounded-lg border bg-[#1E2328] px-4 py-3 pr-10 text-sm font-semibold text-[#F7F3EA] transition-colors focus:border-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
              style={{
                borderColor:
                  touched.serviceCategory && errors.serviceCategory
                    ? "#F87171"
                    : "rgba(247,243,234,0.2)",
              }}
            >
              <option value="">Select a service category…</option>
              {SERVICE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <ArrowRight
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-[#9CA3AF]"
              aria-hidden="true"
            />
          </div>
          {touched.serviceCategory && errors.serviceCategory && (
            <ErrorMessage id="serviceCategory-error">
              {errors.serviceCategory}
            </ErrorMessage>
          )}
        </div>

        {/* Problem description */}
        <div>
          <label
            htmlFor="problemDescription"
            className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#F7F3EA]"
          >
            Describe the Problem <span className="text-[#F87171]">*</span>
          </label>
          <textarea
            id="problemDescription"
            value={data.problemDescription}
            onChange={(e) => onChange("problemDescription", e.target.value)}
            onBlur={() => onBlur("problemDescription")}
            rows={4}
            aria-invalid={!!(touched.problemDescription && errors.problemDescription)}
            aria-describedby={
              touched.problemDescription && errors.problemDescription
                ? "problemDescription-error"
                : undefined
            }
            placeholder="E.g., Check engine light is on, brakes squeal when stopping…"
            className="w-full resize-y rounded-lg border bg-[#1E2328] px-4 py-3 text-sm font-semibold text-[#F7F3EA] placeholder:text-[#6B7280] focus:border-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
            style={{
              borderColor:
                touched.problemDescription && errors.problemDescription
                  ? "#F87171"
                  : "rgba(247,243,234,0.2)",
            }}
          />
          {touched.problemDescription && errors.problemDescription && (
            <ErrorMessage id="problemDescription-error">
              {errors.problemDescription}
            </ErrorMessage>
          )}
        </div>

        {/* Drop-off date */}
        <div>
          <label
            htmlFor="dropOffDate"
            className="mb-2 block text-sm font-bold uppercase tracking-wide text-[#F7F3EA]"
          >
            Preferred Drop-off Date <span className="text-[#F87171]">*</span>
          </label>
          <input
            id="dropOffDate"
            type="date"
            min={todayISO}
            value={data.dropOffDate}
            onChange={(e) => onChange("dropOffDate", e.target.value)}
            onBlur={() => onBlur("dropOffDate")}
            aria-invalid={!!(touched.dropOffDate && errors.dropOffDate)}
            aria-describedby={
              touched.dropOffDate && errors.dropOffDate
                ? "dropOffDate-error"
                : "dropOffDate-hint"
            }
            className="w-full rounded-lg border bg-[#1E2328] px-4 py-3 text-sm font-semibold text-[#F7F3EA] focus:border-[#B3261E] focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
            style={{
              borderColor:
                touched.dropOffDate && errors.dropOffDate
                  ? "#F87171"
                  : "rgba(247,243,234,0.2)",
            }}
          />
          <p id="dropOffDate-hint" className="mt-1.5 text-xs text-[#9CA3AF]">
            Weekdays only (Monday – Friday). We are closed on weekends.
          </p>
          {touched.dropOffDate && errors.dropOffDate && (
            <ErrorMessage id="dropOffDate-error">{errors.dropOffDate}</ErrorMessage>
          )}
        </div>

        {/* Amenities */}
        <div className="space-y-3 rounded-lg border border-[#F7F3EA]/10 bg-[#1E2328]/50 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">
            Optional Amenities
          </p>
          <CheckboxField
            id="requestShuttle"
            label="I would like to request the free local shuttle."
            checked={data.requestShuttle}
            onChange={(v) => onChange("requestShuttle", v)}
            icon={Truck}
          />
          <CheckboxField
            id="useNightDrop"
            label="I would like to use the night drop option."
            checked={data.useNightDrop}
            onChange={(v) => onChange("useNightDrop", v)}
            icon={Moon}
          />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// STEP 4 — REVIEW SUMMARY
// ============================================================================
function ReviewSummary({ data, onBack }: { data: FormData; onBack: () => void }) {
  const formatDate = (iso: string) => {
    if (!iso) return "—";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const rows: { label: string; value: string }[] = [
    { label: "Full Name", value: data.fullName || "—" },
    { label: "Phone", value: data.phone || "—" },
    { label: "Email", value: data.email || "—" },
    {
      label: "Preferred Contact",
      value: data.contactMethod
        ? data.contactMethod.charAt(0).toUpperCase() + data.contactMethod.slice(1)
        : "—",
    },
    {
      label: "Vehicle",
      value: `${data.vehicleYear} ${data.vehicleMake} ${data.vehicleModel}`.trim() || "—",
    },
    {
      label: "Mileage",
      value: data.mileage ? `${Number(data.mileage).toLocaleString()} mi` : "Not provided",
    },
    { label: "Service Category", value: data.serviceCategory || "—" },
    { label: "Problem Description", value: data.problemDescription || "—" },
    { label: "Drop-off Date", value: formatDate(data.dropOffDate) },
  ];

  return (
    <div>
      <h2 className="text-2xl font-black uppercase tracking-tight text-[#F7F3EA]">
        Review Your Request
      </h2>
      <p className="mt-2 text-sm text-[#9CA3AF]">
        Please confirm the details below before submitting.
      </p>

      <div className="mt-6 space-y-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-col gap-1 rounded-lg border border-[#F7F3EA]/10 bg-[#1E2328]/50 p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">
              {row.label}
            </span>
            <span className="text-sm font-semibold text-[#F7F3EA] sm:text-right">
              {row.label === "Problem Description" ? (
                <span className="block whitespace-pre-wrap">{row.value}</span>
              ) : (
                row.value
              )}
            </span>
          </div>
        ))}

        {(data.requestShuttle || data.useNightDrop) && (
          <div className="rounded-lg border border-[#B3261E]/30 bg-[#B3261E]/5 p-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#F87171]">
              Requested Amenities
            </p>
            <ul className="space-y-1">
              {data.requestShuttle && (
                <li className="flex items-center gap-2 text-sm text-[#F7F3EA]">
                  <Truck className="h-4 w-4 text-[#F87171]" aria-hidden="true" />
                  Free local shuttle
                </li>
              )}
              {data.useNightDrop && (
                <li className="flex items-center gap-2 text-sm text-[#F7F3EA]">
                  <Moon className="h-4 w-4 text-[#F87171]" aria-hidden="true" />
                  Night drop
                </li>
              )}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-6 rounded-lg border-l-4 border-[#B3261E] bg-[#B3261E]/5 p-4">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-[#D1D5DB]">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#F87171]" aria-hidden="true" />
          <span>
            <strong className="text-[#F7F3EA]">Demo notice:</strong> This is a demonstration website.
            Submitting this form will not send an appointment to the repair center.
          </span>
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// SUCCESS STATE
// ============================================================================
function SuccessState({ onStartOver }: { onStartOver: () => void }) {
  return (
    <div className="py-8 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#B3261E]/15">
        <CheckCircle2 className="h-10 w-10 text-[#F87171]" aria-hidden="true" />
      </div>

      <h2 className="mt-6 text-2xl font-black uppercase tracking-tight text-[#F7F3EA] sm:text-3xl">
        Thank You!
      </h2>
      <p className="mt-2 text-lg font-bold text-[#F87171]">
        Your Demo Request Has Been Completed.
      </p>

      <div className="mx-auto mt-6 max-w-md rounded-lg border border-[#F7F3EA]/10 bg-[#1E2328]/50 p-5 text-left">
        <p className="flex items-start gap-3 text-sm leading-relaxed text-[#D1D5DB]">
          <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#F87171]" aria-hidden="true" />
          <span>
            <strong className="font-bold text-[#F7F3EA]">Please note:</strong> This is a
            demonstration website. No appointment has been submitted to the repair
            center. In a live version, this request would be sent to our team and
            we would contact you during business hours to confirm.
          </span>
        </p>
      </div>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          onClick={onStartOver}
          className="inline-flex items-center gap-2 rounded-lg bg-[#B3261E] px-7 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#2A2F35]"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          Start Over
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-[#F7F3EA]/20 bg-transparent px-7 py-3 text-sm font-bold uppercase tracking-wide text-[#F7F3EA] transition-all duration-200 hover:border-[#F7F3EA]/40 hover:bg-[#F7F3EA]/5 focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

// ============================================================================
// SECTION 2 — APPOINTMENT FORM (Inner component with useSearchParams)
// ============================================================================
function AppointmentFormInner() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});

  const searchParams = useSearchParams();

  // URL preselection
  useEffect(() => {
    const serviceSlug = searchParams.get("service");
    if (serviceSlug) {
      const mapped = SERVICE_SLUG_MAP[serviceSlug.toLowerCase()];
      if (mapped) {
        setFormData((prev) => ({ ...prev, serviceCategory: mapped }));
      }
    }
  }, [searchParams]);

  const updateField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const markTouched = (key: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
  };

  const canProceed = (): boolean => {
    if (step === 4) return true;
    const stepErrors = validateStep(step, formData);
    setErrors(stepErrors);
    const stepFields = getStepFields(step);
    setTouched((prev) => {
      const next = { ...prev };
      stepFields.forEach((f) => (next[f] = true));
      return next;
    });
    return Object.keys(stepErrors).length === 0;
  };

  // No auto-scroll on step change
  const handleNext = () => {
    if (!canProceed()) return;
    setStep((s) => (s < 4 ? ((s + 1) as Step) : s));
  };

  const handleBack = () => {
    setStep((s) => (s > 1 ? ((s - 1) as Step) : s));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStep(5);
  };

  const handleStartOver = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setTouched({});
    setStep(1);
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
      {/* FORM COLUMN */}
      <FadeIn>
        <div className="rounded-2xl border border-[#F7F3EA]/10 bg-[#2A2F35] p-6 shadow-xl sm:p-8 lg:p-10">
          {step < 5 && <ProgressBar currentStep={step} />}

          {step < 5 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleNext();
              }}
              noValidate
            >
              {step === 1 && (
                <StepOne
                  data={formData}
                  errors={errors}
                  touched={touched}
                  onChange={updateField}
                  onBlur={markTouched}
                />
              )}
              {step === 2 && (
                <StepTwo
                  data={formData}
                  errors={errors}
                  touched={touched}
                  onChange={updateField}
                  onBlur={markTouched}
                />
              )}
              {step === 3 && (
                <StepThree
                  data={formData}
                  errors={errors}
                  touched={touched}
                  onChange={updateField}
                  onBlur={markTouched}
                />
              )}
              {step === 4 && <ReviewSummary data={formData} onBack={handleBack} />}

              {step < 4 && (
                <div className="mt-8 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={step === 1}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#F7F3EA]/20 bg-transparent px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#F7F3EA] transition-all duration-200 hover:border-[#F7F3EA]/40 hover:bg-[#F7F3EA]/5 disabled:cursor-not-allowed disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#B3261E] px-7 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#2A2F35]"
                  >
                    Next
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              {step === 4 && (
                <div className="mt-8 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#F7F3EA]/20 bg-transparent px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#F7F3EA] transition-all duration-200 hover:border-[#F7F3EA]/40 hover:bg-[#F7F3EA]/5 focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back to Edit
                  </button>
                  <button
                    type="submit"
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#B3261E] px-7 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9a1f19] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B3261E] focus:ring-offset-2 focus:ring-offset-[#2A2F35]"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Submit Request
                  </button>
                </div>
              )}
            </form>
          )}

          {step === 5 && <SuccessState onStartOver={handleStartOver} />}
        </div>
      </FadeIn>

      {/* SIDE PANEL (no map — map is below in the wrapper) */}
      <FadeIn delay={150}>
        <ContactInformationSection />
      </FadeIn>
    </div>
  );
}

// ============================================================================
// SECTION 2 — APPOINTMENT FORM (Wrapper with Suspense + full-width map)
// ============================================================================
function AppointmentFormSection() {
  return (
    <section className="relative overflow-hidden bg-[#1E2328] py-20 lg:py-28 dark:bg-[#16191D]">
      <Image
        src={IMG.workshop}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-[0.05] dark:opacity-[0.07]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Suspense boundary required for useSearchParams */}
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-20">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#B3261E]/20 border-t-[#B3261E]" />
            </div>
          }
        >
          <AppointmentFormInner />
        </Suspense>

        {/* ROW 2: FULL-WIDTH HORIZONTAL MAP */}
        <FadeIn delay={200}>
          <div className="mt-10 lg:mt-12">
            <GoogleMapsSection />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ============================================================================
// CONTACT INFORMATION SIDE PANEL (no map here anymore)
// ============================================================================
function ContactInformationSection() {
  return (
    <aside>
      <div className="rounded-2xl border border-[#F7F3EA]/10 bg-[#2A2F35] p-6 shadow-xl lg:p-8">
        <h3 className="text-lg font-black uppercase tracking-wide text-[#F7F3EA]">
          Contact Information
        </h3>
        <div className="mt-5 space-y-5">
          <a
            href="tel:+13037789761"
            className="flex items-start gap-3 rounded-lg border border-[#F7F3EA]/10 bg-[#1E2328]/50 p-4 transition-all duration-200 hover:border-[#B3261E]/40 hover:bg-[#1E2328]"
          >
            <Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#F87171]" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">Phone</p>
              <p className="mt-1 text-sm font-bold text-[#F7F3EA]">(303) 778-9761</p>
              <p className="mt-0.5 text-xs text-[#6B7280]">[Confirm with client]</p>
            </div>
          </a>

          <div className="flex items-start gap-3 rounded-lg border border-[#F7F3EA]/10 bg-[#1E2328]/50 p-4">
            <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#F87171]" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">Address</p>
              <address className="mt-1 text-sm font-bold not-italic text-[#F7F3EA]">
                375 Logan Street
                <br />
                Denver, CO 80203
              </address>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-[#F7F3EA]/10 bg-[#1E2328]/50 p-4">
            <Clock className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#F87171]" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">Business Hours</p>
              <p className="mt-1 text-sm font-bold text-[#F7F3EA]">Monday – Friday</p>
              <p className="text-sm text-[#D1D5DB]">7:00 AM – 5:00 PM</p>
              <p className="mt-2 text-sm font-bold text-[#F7F3EA]">Saturday – Sunday</p>
              <p className="text-sm text-[#D1D5DB]">Closed</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-[#F7F3EA]/10 bg-[#1E2328]/50 p-4">
            <Shield className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#F87171]" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">Warranty</p>
              <p className="mt-1 text-sm text-[#D1D5DB]">
                [Confirm with client – warranty terms require verification.]
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ============================================================================
// GOOGLE MAPS — HORIZONTAL FULL-WIDTH
// ============================================================================
function GoogleMapsSection() {
  const MAPS_EMBED_URL =
    "https://maps.google.com/maps?q=375+Logan+Street,+Denver,+CO+80203&t=&z=14&ie=UTF8&iwloc=&output=embed";
  const MAPS_DIRECTIONS_URL =
    "https://www.google.com/maps/dir/?api=1&destination=375+Logan+Street+Denver+CO+80203";

  return (
    <div className="overflow-hidden rounded-2xl border border-[#F7F3EA]/10 bg-[#2A2F35] shadow-xl">
      {/* Header row */}
      <div className="flex flex-col gap-4 border-b border-[#F7F3EA]/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-black uppercase tracking-wide text-[#F7F3EA]">Find Us</h3>
          <p className="mt-1 text-xs text-[#9CA3AF]">
            375 Logan Street, Denver, CO 80203 · Downtown Denver
          </p>
        </div>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#F7F3EA]/20 bg-[#1E2328] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#F7F3EA] transition-all duration-200 hover:border-[#B3261E] hover:bg-[#B3261E] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#B3261E]"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          Get Directions
        </a>
      </div>

      {/* Wide horizontal map */}
      <div className="relative h-64 w-full bg-[#1E2328] sm:h-72 lg:h-80">
        <iframe
          src={MAPS_EMBED_URL}
          title="Mancinelli's Auto Repair Center location on Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[30%] transition-all duration-300 hover:grayscale-0"
          allowFullScreen
        />
      </div>
    </div>
  );
}

// ============================================================================
// SECTION 3 — CONTACT CTA
// ============================================================================
function ContactCTASection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-24" aria-label="Call Mancinelli's">
      <div className="absolute inset-0">
        <Image
          src={IMG.redCar}
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
          className="object-cover animate-kenburns"
        />
      </div>
      <div className="absolute inset-0 bg-[#B3261E]/85 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 bg-[#1E2328]/40" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <Phone className="mx-auto h-12 w-12 text-white" aria-hidden="true" />
          <h2 className="mt-4 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Prefer to Talk?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/90">
            Our team is ready to answer your questions and schedule your
            appointment over the phone.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="tel:+13037789761"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 text-sm font-bold uppercase tracking-wide text-[#B3261E] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#F7F3EA] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call (303) 778-9761
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#B3261E]"
            >
              Back to Home
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function ContactPage() {
  return (
    <main>
      <ContactHeroSection />
      <AppointmentFormSection />
      <ContactCTASection />
    </main>
  );
}