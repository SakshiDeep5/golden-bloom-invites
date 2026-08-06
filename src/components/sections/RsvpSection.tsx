import { useState, useEffect } from "react";
import * as motionReact from "motion/react";
import { Heart, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/ui-premium/SectionHeader";
import { PremiumButton } from "@/components/ui-premium/PremiumButton";
import { cn } from "@/lib/utils";
import { SectionDecor } from "@/components/ui-premium/SectionDecor";
import type { InvitationData } from "@/data/invitation";


const { motion, AnimatePresence } = motionReact;

/* ─── Utsavy RSVP Settings ─── */
type RsvpField = {
  id: string;
  type: "number" | "time" | "select" | "text";
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: string[];
};

type RsvpSettings = {
  rsvpType: "simple" | "detailed";
  allowEditRsvp: boolean;
  form: {
    fields: RsvpField[];
  };
};

const DEFAULT_SETTINGS: RsvpSettings = {
  rsvpType: "detailed",
  allowEditRsvp: true,
  form: {
    fields: [
      { id: "guestCount", type: "number", label: "Number of Guests", placeholder: "e.g. 2", required: true },
      { id: "arrivalTime", type: "time", label: "Expected Arrival Time", required: false },
      { id: "mealPreference", type: "select", label: "Meal Preference", options: ["Veg", "Jain", "Non-Veg"], required: false },
    ],
  },
};

type ScreenStatus = "not_responded" | "accepted" | "submitted";

export function RsvpSection({ data }: { data: InvitationData }) {
  const { rsvp } = data;

  // Derived settings from URL params for preview purposes
  const [settings, setSettings] = useState<RsvpSettings>(DEFAULT_SETTINGS);
  const [screen, setScreen] = useState<ScreenStatus>("not_responded");
  const [answers, setAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    // Read URL params only once on mount
    const params = new URLSearchParams(window.location.search);
    
    const rsvpParam = params.get("rsvp");
    const editParam = params.get("edit");
    const screenParam = params.get("screen");

    setSettings((prev) => ({
      ...prev,
      rsvpType: rsvpParam === "simple" ? "simple" : "detailed",
      allowEditRsvp: editParam === "off" ? false : true,
    }));

    if (screenParam === "accepted") setScreen("accepted");
    else if (screenParam === "submitted") setScreen("submitted");
  }, []);

  const handleAccept = () => setScreen("accepted");
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setScreen("submitted");
  };

  const handleEdit = () => setScreen("accepted");

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-[color:var(--sand)] px-4 py-24 sm:px-8 lg:py-32"
      aria-label="RSVP"
    >
      <SectionDecor variant="rsvp" />
      <SectionHeader eyebrow={rsvp.eyebrow} title={rsvp.title} intro={rsvp.intro} />


      <div className="mx-auto mt-16 max-w-xl text-center relative min-h-[300px]">
        <AnimatePresence mode="wait">
          
          {/* ─── STATE: NOT RESPONDED ─── */}
          {screen === "not_responded" && (
            <motion.div
              key="not_responded"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center pt-8"
            >
              <button
                onClick={handleAccept}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  padding: "16px 44px",
                  background: "linear-gradient(135deg, #B68A44 0%, #D9BE7A 55%, #B68A44 100%)",
                  backgroundSize: "200% auto",
                  border: "none",
                  borderRadius: "2px",
                  cursor: "pointer",
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-sans)",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#fff8ee",
                  fontWeight: 500,
                  outline: "none",
                  transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s cubic-bezier(0.16,1,0.3,1), background-position 0.4s ease",
                  boxShadow: "0 8px 30px rgba(184,138,68,0.25)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-3px)";
                  el.style.boxShadow = "0 12px 36px rgba(184,138,68,0.45)";
                  el.style.backgroundPosition = "right center";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "0 8px 30px rgba(184,138,68,0.25)";
                  el.style.backgroundPosition = "left center";
                }}
              >
                <Heart className="size-4" fill="currentColor" />
                {rsvp.ctaLabel}
              </button>
            </motion.div>
          )}

          {/* ─── STATE: ACCEPTED ─── */}
          {screen === "accepted" && (
            <motion.div
              key="accepted"
              initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {settings.rsvpType === "simple" ? (
                /* Simple RSVP Flow: Thank You directly */
                <ThankYouMessage couple={data.couple} rsvp={rsvp} />
              ) : (
                /* Detailed RSVP Flow: Show Form Inline */
                <form 
                  onSubmit={handleSubmit}
                  className="bg-card text-left p-8 sm:p-12 shadow-[var(--shadow-elegant)] relative overflow-hidden"
                  style={{ border: "1px solid rgba(200,164,92,0.3)" }}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-[var(--gold)] opacity-80" />
                  
                  <h3 className="text-2xl text-[color:var(--ink)] font-display mb-8 text-center">
                    Please share your details
                  </h3>
                  
                  <div className="flex flex-col gap-6">
                    {settings.form.fields.map((field) => (
                      <div key={field.id} className="flex flex-col gap-2">
                        <label htmlFor={field.id} className="text-sm font-medium text-[color:var(--ink)]/80 flex items-center gap-1.5">
                          {field.label}
                          {field.required && <span className="text-[color:var(--gold-deep)]" aria-label="required">*</span>}
                        </label>
                        
                        {field.type === "select" ? (
                          <select
                            id={field.id}
                            required={field.required}
                            value={answers[field.id] || ""}
                            onChange={(e) => setAnswers(prev => ({ ...prev, [field.id]: e.target.value }))}
                            className="h-12 w-full rounded-none border border-border bg-background px-4 text-[color:var(--ink)] outline-none focus:border-[color:var(--gold)] focus:ring-1 focus:ring-[color:var(--gold)] transition-colors"
                          >
                            <option value="" disabled>Select an option</option>
                            {field.options?.map(opt => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={field.type}
                            id={field.id}
                            required={field.required}
                            placeholder={field.placeholder}
                            value={answers[field.id] || ""}
                            onChange={(e) => setAnswers(prev => ({ ...prev, [field.id]: e.target.value }))}
                            className="h-12 w-full rounded-none border border-border bg-background px-4 text-[color:var(--ink)] outline-none focus:border-[color:var(--gold)] focus:ring-1 focus:ring-[color:var(--gold)] transition-colors"
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 flex justify-center">
                    <PremiumButton type="submit" size="lg" className="w-full sm:w-auto">
                      Submit RSVP
                    </PremiumButton>
                  </div>
                </form>
              )}
            </motion.div>
          )}

          {/* ─── STATE: SUBMITTED ─── */}
          {screen === "submitted" && (
            <motion.div
              key="submitted"
              initial={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <ThankYouMessage couple={data.couple} rsvp={rsvp} />
              
              {settings.allowEditRsvp && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="mt-8"
                >
                  <PremiumButton variant="outline" onClick={handleEdit}>
                    Edit RSVP
                  </PremiumButton>
                </motion.div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </section>
  );
}

function ThankYouMessage({ couple, rsvp }: { couple: InvitationData["couple"], rsvp: InvitationData["rsvp"] }) {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <motion.span
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: [0.4, 1.12, 1], opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative grid size-20 place-items-center rounded-full border border-border text-[color:var(--gold-deep)] shadow-[var(--shadow-glow)] bg-card"
      >
        <CheckCircle2 className="size-8" />
      </motion.span>

      <h3 className="text-3xl sm:text-4xl text-[color:var(--ink)]">{rsvp.thankYouTitle}</h3>
      <span className="gold-rule w-20" aria-hidden="true" />
      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
        {rsvp.thankYouMessage}
      </p>
      <p className="font-script text-3xl text-[color:var(--gold-deep)] mt-4">
        {couple.brideFirstName} &amp; {couple.groomFirstName}
      </p>
    </div>
  );
}
