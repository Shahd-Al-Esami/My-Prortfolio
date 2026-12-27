
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import {
  CalendarDays,
  Clock3,
  Mail,
  CheckCircle2,
  Send,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Button from "../components/common/Button";

const EMAIL = "shahdalesami@gmail.com";
const WHATSAPP = "0997562072";

const meetingOptions = {
  en: [
    {
      value: "intro",
      label: "Introduction Meeting",
      description: "A quick introduction and getting to know each other.",
    },
    {
      value: "website",
      label: "Website Discussion",
      description: "Discussing a website idea or project.",
    },
    {
      value: "fullstack",
      label: "Development Consultation",
      description: "Discussing development requirements and solutions.",
    },
    {
      value: "planning",
      label: "Project Planning",
      description: "Planning ideas, goals, and project direction.",
    },
  ],
  ar: [
    {
      value: "intro",
      label: "اجتماع تعارف",
      description: "لقاء سريع للتعارف ومناقشة الأفكار.",
    },
    {
      value: "website",
      label: "مناقشة موقع إلكتروني",
      description: "مناقشة فكرة موقع أو مشروع إلكتروني.",
    },
    {
      value: "fullstack",
      label: "استشارة برمجية",
      description: "مناقشة متطلبات التطوير والحلول المناسبة.",
    },
    {
      value: "planning",
      label: "تخطيط مشروع",
      description: "تحديد الأفكار والأهداف واتجاه المشروع.",
    },
  ],
};

const durations = [15, 30, 45];

const translations = {
  en: {
    number: "07",
    eyebrow: "LET'S CONNECT",
    title: "Have a project in mind?",
    description:
      "I'd love to hear about your ideas. Let's connect and explore how we can bring them to life.",
    bookingTitle: "Book a meeting",
    bookingDescription:
      "Choose a suitable time and let's discuss your next idea.",
    meetingType: "Meeting type",
    chooseMeeting: "Choose meeting type",
    duration: "Meeting duration",
    minutes: "min",
    date: "Preferred date",
    time: "Preferred time",
    chooseDate: "Choose a date",
    chooseTime: "Choose a time",
    chooseDateFirst: "Choose a date first",
    yourName: "Your name",
    namePlaceholder: "Enter your name",
    message: "Anything you'd like me to know?",
    messagePlaceholder: "Tell me a little about your project...",
    bookButton: "Request a meeting",
    bookingNote: "Your email app will open with your booking details.",
    required: "This field is required.",
    invalidMeeting: "Please choose a valid meeting type.",
    invalidDate: "Please choose today or a future date.",
    invalidTime: "Please choose a future meeting time.",
    invalidName: "Name must contain at least 2 characters.",
    longName: "Name cannot exceed 80 characters.",
    longMessage: "Message cannot exceed 1000 characters.",
    successTitle: "Your request is ready!",
    successDescription:
      "Your email app should open with the meeting details. Please send the email to confirm your request.",
    close: "Got it",
    connectEyebrow: "LET'S CONNECT",
    connectTitle: "Find me on",
    connectDescription:
      "Choose your preferred way to get in touch. I'd love to hear from you.",
    socialDescriptions: {
      WhatsApp: "Let's chat",
      Instagram: "Follow my journey",
      Facebook: "Connect with me",
      Email: "Send me a message",
    },
    socialFooter:
      "I'd love to hear from you. Let's create something meaningful.",
    today: "Today",
    previousMonth: "Previous month",
    nextMonth: "Next month",
    pastTimes: "Past times are unavailable",
  },

  ar: {
    number: "07",
    eyebrow: "لنبقَ على تواصل",
    title: "لديك مشروع في بالك؟",
    description:
      "يسعدني التعرف على أفكارك ومناقشتها معك. دعنا نتواصل ونكتشف كيف يمكننا تحويلها إلى واقع.",
    bookingTitle: "احجز اجتماعاً",
    bookingDescription:
      "اختر الوقت المناسب لك ولنناقش فكرتك القادمة.",
    meetingType: "نوع الاجتماع",
    chooseMeeting: "اختر نوع الاجتماع",
    duration: "مدة الاجتماع",
    minutes: "دقيقة",
    date: "التاريخ المناسب",
    time: "الوقت المناسب",
    chooseDate: "اختر التاريخ",
    chooseTime: "اختر وقتاً",
    chooseDateFirst: "اختر التاريخ أولاً",
    yourName: "اسمك",
    namePlaceholder: "أدخل اسمك",
    message: "هل هناك شيء تود إخباري به؟",
    messagePlaceholder: "أخبرني قليلاً عن مشروعك...",
    bookButton: "طلب حجز اجتماع",
    bookingNote: "سيتم فتح تطبيق البريد الإلكتروني مع تفاصيل الحجز.",
    required: "هذا الحقل مطلوب.",
    invalidMeeting: "يرجى اختيار نوع اجتماع صحيح.",
    invalidDate: "يرجى اختيار تاريخ اليوم أو تاريخ لاحق.",
    invalidTime: "يرجى اختيار وقت اجتماع في المستقبل.",
    invalidName: "يجب أن يحتوي الاسم على حرفين على الأقل.",
    longName: "يجب ألا يتجاوز الاسم 80 حرفاً.",
    longMessage: "يجب ألا تتجاوز الرسالة 1000 حرف.",
    successTitle: "طلبك أصبح جاهزاً!",
    successDescription:
      "من المفترض أن يفتح تطبيق البريد مع تفاصيل الاجتماع. أرسل الرسالة لتأكيد طلبك.",
    close: "حسناً",
    connectEyebrow: "لنبقَ على تواصل",
    connectTitle: "تواصل معي",
    connectDescription:
      "اختر الطريقة المناسبة لك للتواصل معي، يسعدني دائماً سماع أفكارك.",
    socialDescriptions: {
      WhatsApp: "لنتحدث مباشرة",
      Instagram: "تابع رحلتي",
      Facebook: "تواصل معي",
      Email: "أرسل لي رسالة",
    },
    socialFooter: "يسعدني استقبال رسائلك وأفكارك.",
    today: "اليوم",
    previousMonth: "الشهر السابق",
    nextMonth: "الشهر التالي",
    pastTimes: "الأوقات السابقة غير متاحة",
  },
};

// Date helpers
const getLocalDate = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset() * 60000;

  return new Date(date.getTime() - offset)
    .toISOString()
    .split("T")[0];
};

const getLocalTime = () => {
  const date = new Date();

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${hours}:${minutes}`;
};

const dateToKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const parseDate = (value) => {
  if (!value) return null;

  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day);
};

const formatDate = (value, locale) => {
  const date = parseDate(value);

  if (!date) return "";

  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};

const getMonthName = (date, locale) =>
  new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(date);

const getCalendarDays = (monthDate) => {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;

  return Array.from({ length: 42 }, (_, index) => {
    const day = new Date(year, month, 1 - startOffset + index);

    return {
      date: day,
      key: dateToKey(day),
      isCurrentMonth: day.getMonth() === month,
    };
  });
};

const getTimeOptions = () =>
  Array.from({ length: 48 }, (_, index) => {
    const hours = Math.floor(index / 2);
    const minutes = index % 2 === 0 ? "00" : "30";

    return `${String(hours).padStart(2, "0")}:${minutes}`;
  });

export default function Contact() {
  const language = useSelector((state) => state.language.current);
  const isArabic = language === "ar";
  const locale = isArabic ? "ar" : "en";
  const t = translations[isArabic ? "ar" : "en"];

  const reduceMotion = useReducedMotion();

  const [selectedMeeting, setSelectedMeeting] = useState("");
  const [selectedDuration, setSelectedDuration] = useState(30);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const [showMeetingOptions, setShowMeetingOptions] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const today = useMemo(() => getLocalDate(), []);

  const calendarDays = useMemo(
    () => getCalendarDays(currentMonth),
    [currentMonth]
  );

  const timeOptions = useMemo(() => getTimeOptions(), []);

  const selectedMeetingOption = meetingOptions[
    isArabic ? "ar" : "en"
  ].find((item) => item.value === selectedMeeting);

  const contactLinks = [
    {
      label: "WhatsApp",
      icon: FaWhatsapp,
      href: `https://wa.me/${WHATSAPP}`,
    },
    {
      label: "Instagram",
      icon: FaInstagram,
      href: "https://www.instagram.com/shahd_al_aysami/",
    },
    {
      label: "Facebook",
      icon: FaFacebookF,
      href: "https://www.facebook.com/share/1E7GEZ7RMc/",
    },
    {
      label: "Email",
      icon: Mail,
      href: `mailto:${EMAIL}`,
    },
  ];

  const weekdayNames = Array.from({ length: 7 }, (_, index) => {
    const monday = new Date(2024, 0, 1 + index);

    return new Intl.DateTimeFormat(locale, {
      weekday: "short",
    }).format(monday);
  });

  const validateForm = () => {
    const newErrors = {};

    const validMeeting = meetingOptions.en.some(
      (item) => item.value === selectedMeeting
    );

    if (!selectedMeeting) {
      newErrors.selectedMeeting = t.required;
    } else if (!validMeeting) {
      newErrors.selectedMeeting = t.invalidMeeting;
    }

    if (!date) {
      newErrors.date = t.required;
    } else if (date < today) {
      newErrors.date = t.invalidDate;
    }

    if (!time) {
      newErrors.time = t.required;
    } else if (
      date &&
      !newErrors.date &&
      new Date(`${date}T${time}`).getTime() <= Date.now()
    ) {
      newErrors.time = t.invalidTime;
    }

    const trimmedName = name.trim();

    if (!trimmedName) {
      newErrors.name = t.required;
    } else if (trimmedName.length < 2) {
      newErrors.name = t.invalidName;
    } else if (trimmedName.length > 80) {
      newErrors.name = t.longName;
    }

    if (message.length > 1000) {
      newErrors.message = t.longMessage;
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const clearError = (field) => {
    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  };

  const inputClass = (field) => `
    box-border w-full min-w-0 max-w-full rounded-lg border
    ${
      errors[field]
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
        : "border-[var(--border-primary)] focus:border-[var(--accent-primary)] focus:ring-[var(--accent-soft)]"
    }
    bg-[var(--bg-secondary)]
    px-3 py-2.5 text-xs text-[var(--text-primary)]
    outline-none transition focus:ring-2
    sm:rounded-xl sm:px-3.5 sm:py-3 sm:text-sm
  `;

  const changeMonth = (amount) => {
    setCurrentMonth(
      (previous) =>
        new Date(
          previous.getFullYear(),
          previous.getMonth() + amount,
          1
        )
    );
  };

  const selectDate = (selectedDate) => {
    const selectedKey = dateToKey(selectedDate);

    if (selectedKey < today) return;

    setDate(selectedKey);
    clearError("date");

    if (selectedKey !== date) {
      setTime("");
      clearError("time");
    }

    setCurrentMonth(
      new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        1
      )
    );

    setShowCalendar(false);
    setShowTimePicker(false);
  };

  const selectTime = (selectedTime) => {
    setTime(selectedTime);
    clearError("time");
    setShowTimePicker(false);
  };

  const isTimeDisabled = (timeValue) => {
    if (date !== getLocalDate()) return false;

    return timeValue <= getLocalTime();
  };

  const handleBooking = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const subject = isArabic
      ? `طلب حجز اجتماع من ${name.trim()}`
      : `Meeting Request from ${name.trim()}`;

    const body = isArabic
      ? `
مرحباً شهد،

أرغب بطلب اجتماع معك.

الاسم: ${name.trim()}
نوع الاجتماع: ${selectedMeetingOption?.label}
مدة الاجتماع: ${selectedDuration} دقيقة
التاريخ: ${date}
الوقت: ${time}

تفاصيل إضافية:
${message.trim() || "لا يوجد"}

بانتظار تأكيد الموعد.

شكراً لك.
      `
      : `
Hello Shahd,

I would like to request a meeting with you.

Name: ${name.trim()}
Meeting type: ${selectedMeetingOption?.label}
Duration: ${selectedDuration} minutes
Date: ${date}
Time: ${time}

Additional details:
${message.trim() || "None"}

Looking forward to your confirmation.

Thank you.
      `;

    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setShowSuccess(true);
  };

  const ErrorMessage = ({ field }) => {
    if (!errors[field]) return null;

    return (
      <motion.p
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-1.5 text-[10px] font-medium text-red-500 sm:text-xs"
        role="alert"
      >
        {errors[field]}
      </motion.p>
    );
  };

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const popupAnimation = {
    initial: {
      opacity: 0,
      y: reduceMotion ? 0 : 10,
      scale: reduceMotion ? 1 : 0.97,
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
    },
    exit: {
      opacity: 0,
      y: reduceMotion ? 0 : 8,
      scale: reduceMotion ? 1 : 0.98,
    },
    transition: {
      duration: reduceMotion ? 0 : 0.2,
      ease: [0.22, 1, 0.36, 1],
    },
  };

  const currentMonthDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
  );

  const isPreviousMonthDisabled =
    currentMonth.getFullYear() === currentMonthDate.getFullYear() &&
    currentMonth.getMonth() === currentMonthDate.getMonth();

  return (
    <section
      id="contact"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[var(--bg-primary)] py-14 text-[var(--text-primary)] sm:py-18 md:py-24 lg:py-32"
    >
      <Container>
        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-9 sm:mb-12 md:mb-16"
        >
          <SectionHeading
            number={t.number}
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
            className="
              mx-auto max-w-3xl text-center
              [&>div:first-child]:hidden
              [&>h2]:text-3xl
              sm:[&>h2]:text-4xl
              md:[&>h2]:text-5xl
              [&>h2]:text-center
              [&>p]:mx-auto
              [&>p]:max-w-2xl
              [&>p]:text-xs
              sm:[&>p]:text-sm
              md:[&>p]:text-base
              [&>p]:text-center
            "
          />
        </motion.div>

        {/* Main Layout */}
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-stretch justify-items-center gap-5 md:gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">

          {/* Booking Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mx-auto h-full w-full max-w-xl min-w-0 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-card)] p-3.5 shadow-[0_20px_70px_rgba(84,35,52,0.07)] sm:rounded-[1.5rem] sm:p-5 md:p-6 lg:max-w-none lg:p-8"
          >
            <div className="mb-5 sm:mb-6">
              <h3 className="font-display text-xl text-[var(--heading-primary)] sm:text-2xl md:text-3xl">
                {t.bookingTitle}
              </h3>

              <p className="mt-1.5 text-[11px] leading-5 text-[var(--text-secondary)] sm:mt-2 sm:text-xs sm:leading-6 md:text-sm">
                {t.bookingDescription}
              </p>
            </div>

            <form onSubmit={handleBooking} noValidate className="min-w-0 space-y-4 sm:space-y-5">

              {/* Meeting Type */}
              <div className="relative min-w-0">
                <label className="mb-1.5 block text-[11px] font-medium text-[var(--text-primary)] sm:mb-2 sm:text-xs">
                  {t.meetingType}
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setShowMeetingOptions((previous) => !previous);
                    setShowCalendar(false);
                    setShowTimePicker(false);
                  }}
                  aria-expanded={showMeetingOptions}
                  aria-haspopup="listbox"
                  className={`${inputClass("selectedMeeting")} flex items-center justify-between gap-2 text-start`}
                >
                  <span className="min-w-0 flex-1 truncate">
                    {selectedMeetingOption?.label || (
                      <span className="text-[var(--text-muted)]">
                        {t.chooseMeeting}
                      </span>
                    )}
                  </span>

                  <ChevronDown
                    size={15}
                    className={`shrink-0 text-[var(--accent-primary)] transition-transform duration-200 ${
                      showMeetingOptions ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {showMeetingOptions && (
                    <motion.div
                      {...popupAnimation}
                      role="listbox"
                      className="absolute inset-x-0 top-full z-[60] mt-2 max-h-52 w-full min-w-0 overflow-y-auto overflow-x-hidden rounded-xl border border-[var(--border-primary)] bg-[var(--bg-card)] p-1.5 shadow-[0_15px_40px_rgba(36,12,22,0.16)] sm:max-h-56 sm:rounded-2xl sm:p-2"
                    >
                      {meetingOptions[isArabic ? "ar" : "en"].map((item) => {
                        const isSelected = selectedMeeting === item.value;

                        return (
                          <button
                            key={item.value}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setSelectedMeeting(item.value);
                              clearError("selectedMeeting");
                              setShowMeetingOptions(false);
                            }}
                            className={`flex w-full min-w-0 items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-start transition-colors sm:px-3 sm:py-2.5 ${
                              isSelected
                                ? "bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                                : "text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                            }`}
                          >
                            <span className="min-w-0 flex-1 break-words text-[11px] font-medium leading-5 sm:text-xs">
                              {item.label}
                            </span>

                            {isSelected && (
                              <Check
                                size={14}
                                className="shrink-0 text-[var(--accent-primary)]"
                              />
                            )}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>

                <ErrorMessage field="selectedMeeting" />

                {selectedMeetingOption && (
                  <p className="mt-1.5 break-words text-[10px] leading-5 text-[var(--text-muted)] sm:text-[11px]">
                    {selectedMeetingOption.description}
                  </p>
                )}
              </div>

              {/* Duration */}
              <div>
                <label className="mb-2 block text-[11px] font-medium text-[var(--text-primary)] sm:mb-2.5 sm:text-xs">
                  {t.duration}
                </label>

                <div className="grid w-full max-w-[300px] grid-cols-3 gap-1.5 sm:gap-2">
                  {durations.map((duration) => (
                    <button
                      key={duration}
                      type="button"
                      onClick={() => setSelectedDuration(duration)}
                      aria-pressed={selectedDuration === duration}
                      className={`flex min-w-0 items-center justify-center rounded-lg border px-1.5 py-2 text-[10px] font-medium transition-all duration-200 sm:rounded-xl sm:px-2 sm:py-2.5 sm:text-xs ${
                        selectedDuration === duration
                          ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-md shadow-[var(--glow-primary)]/15"
                          : "border-[var(--border-primary)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                      }`}
                    >
                      <span className="truncate">
                        {duration} {t.minutes}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">

                {/* Date Picker */}
                <div className="relative min-w-0">
                  <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-primary)] sm:mb-2 sm:text-xs">
                    <CalendarDays
                      size={13}
                      className="shrink-0 text-[var(--accent-primary)]"
                    />
                    {t.date}
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      setShowCalendar((previous) => !previous);
                      setShowTimePicker(false);
                      setShowMeetingOptions(false);
                    }}
                    aria-expanded={showCalendar}
                    aria-haspopup="dialog"
                    className={`${inputClass("date")} flex items-center justify-between gap-2 text-start`}
                  >
                    <span
                      className={`min-w-0 flex-1 truncate ${
                        date
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {date ? formatDate(date, locale) : t.chooseDate}
                    </span>

                    <CalendarDays
                      size={15}
                      className="shrink-0 text-[var(--accent-primary)]"
                    />
                  </button>

                  <ErrorMessage field="date" />

                  <AnimatePresence>
                    {showCalendar && (
                      <motion.div
                        {...popupAnimation}
                        role="dialog"
                        aria-label={t.date}
                        className="absolute start-0 top-full z-50 mt-2 w-[min(19rem,calc(100vw-3rem))] max-w-[calc(100vw-2rem)] rounded-xl border border-[#B58A9D]/30 bg-[#542334] p-2.5 text-[#F1DDE6] shadow-[0_20px_60px_rgba(36,12,22,0.35)] sm:rounded-2xl sm:p-4"
                      >
                        <div className="mb-3 flex items-center justify-between gap-2 sm:mb-4">
                          <button
                            type="button"
                            onClick={() => changeMonth(-1)}
                            disabled={isPreviousMonthDisabled}
                            aria-label={t.previousMonth}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F1DDE6]/15 text-[#F1DDE6] transition hover:border-[#D5A9BC] hover:bg-[#D5A9BC]/15 disabled:cursor-not-allowed disabled:opacity-30 sm:h-8 sm:w-8"
                          >
                            {isArabic ? (
                              <ChevronRight size={15} />
                            ) : (
                              <ChevronLeft size={15} />
                            )}
                          </button>

                          <h4 className="text-[11px] font-semibold capitalize text-[#F1DDE6] sm:text-xs">
                            {getMonthName(currentMonth, locale)}
                          </h4>

                          <button
                            type="button"
                            onClick={() => changeMonth(1)}
                            aria-label={t.nextMonth}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F1DDE6]/15 text-[#F1DDE6] transition hover:border-[#D5A9BC] hover:bg-[#B58A9D]/15 sm:h-8 sm:w-8"
                          >
                            {isArabic ? (
                              <ChevronLeft size={15} />
                            ) : (
                              <ChevronRight size={15} />
                            )}
                          </button>
                        </div>

                        <div className="mb-1.5 grid grid-cols-7 gap-1">
                          {weekdayNames.map((day, index) => (
                            <div
                              key={index}
                              className="flex h-6 items-center justify-center text-[8px] font-medium text-[#D5A9BC] sm:h-7 sm:text-[9px]"
                            >
                              {day}
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1">
                          {calendarDays.map((day) => {
                            const isPast = day.key < today;
                            const isSelected = day.key === date;
                            const isToday = day.key === today;

                            return (
                              <button
                                key={day.key}
                                type="button"
                                disabled={isPast}
                                onClick={() => selectDate(day.date)}
                                className={`
                                  relative flex aspect-square items-center justify-center rounded-md text-[9px] font-medium transition-all duration-200 sm:rounded-lg sm:text-[10px]
                                  ${
                                    isSelected
                                      ? "bg-[#B58A9D] text-[#542334] shadow-md"
                                      : isToday
                                        ? "border border-[#D5A9BC] text-[#F1DDE6]"
                                        : day.isCurrentMonth
                                          ? "text-[#F1DDE6] hover:bg-[#B58A9D]/25"
                                          : "text-[#F1DDE6]/30 hover:bg-[#B58A9D]/10"
                                  }
                                  ${
                                    isPast
                                      ? "cursor-not-allowed opacity-20"
                                      : "cursor-pointer"
                                  }
                                `}
                              >
                                {day.date.getDate()}

                                {isToday && !isSelected && (
                                  <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[#D5A9BC]" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-2.5 flex items-center justify-between border-t border-[#F1DDE6]/15 pt-2.5 sm:mt-3 sm:pt-3">
                          <span className="text-[9px] text-[#F1DDE6]/60 sm:text-[10px]">
                            {t.today}
                          </span>

                          <button
                            type="button"
                            onClick={() => selectDate(parseDate(today))}
                            className="rounded-full bg-[#B58A9D]/20 px-2.5 py-1 text-[9px] font-semibold text-[#F1DDE6] transition hover:bg-[#B58A9D] hover:text-[#542334] sm:px-3 sm:py-1.5 sm:text-[10px]"
                          >
                            {t.today}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Time Picker */}
                <div className="relative min-w-0">
                  <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-primary)] sm:mb-2 sm:text-xs">
                    <Clock3
                      size={13}
                      className="shrink-0 text-[var(--accent-primary)]"
                    />
                    {t.time}
                  </label>

                  <button
                    type="button"
                    disabled={!date}
                    onClick={() => {
                      setShowTimePicker((previous) => !previous);
                      setShowCalendar(false);
                      setShowMeetingOptions(false);
                    }}
                    aria-expanded={showTimePicker}
                    aria-haspopup="dialog"
                    className={`${inputClass("time")} flex items-center justify-between gap-2 text-start disabled:cursor-not-allowed disabled:opacity-50`}
                  >
                    <span
                      className={`min-w-0 flex-1 truncate ${
                        time
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {time || (date ? t.chooseTime : t.chooseDateFirst)}
                    </span>

                    <Clock3
                      size={15}
                      className="shrink-0 text-[var(--accent-primary)]"
                    />
                  </button>

                  <ErrorMessage field="time" />

                  <AnimatePresence>
                    {showTimePicker && date && (
                      <motion.div
                        {...popupAnimation}
                        role="dialog"
                        aria-label={t.time}
                        className="absolute end-0 top-full z-50 mt-2 w-full min-w-0 rounded-xl border border-[#B58A9D]/30 bg-[#542334] p-2.5 text-[#F1DDE6] shadow-[0_20px_60px_rgba(36,12,22,0.35)] sm:rounded-2xl sm:p-3"
                      >
                        <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#F1DDE6]/15 pb-2.5 sm:mb-3 sm:pb-3">
                          <div className="min-w-0">
                            <h4 className="text-[11px] font-semibold text-[#F1DDE6] sm:text-xs">
                              {t.chooseTime}
                            </h4>

                            <p className="mt-1 truncate text-[9px] text-[#D5A9BC] sm:text-[10px]">
                              {formatDate(date, locale)}
                            </p>
                          </div>

                          <Clock3 size={15} className="shrink-0 text-[#D5A9BC]" />
                        </div>

                        <div className="grid max-h-44 grid-cols-3 gap-1.5 overflow-y-auto pe-1 [scrollbar-color:#B58A9D_#542334] [scrollbar-width:thin] sm:max-h-48 sm:gap-2">
                          {timeOptions.map((timeOption) => {
                            const disabled = isTimeDisabled(timeOption);
                            const selected = time === timeOption;

                            return (
                              <button
                                key={timeOption}
                                type="button"
                                disabled={disabled}
                                onClick={() => selectTime(timeOption)}
                                className={`
                                  flex min-w-0 items-center justify-center gap-1 rounded-md border px-1 py-1.5 text-[9px] font-medium transition-all duration-200 sm:rounded-lg sm:py-2 sm:text-[10px]
                                  ${
                                    selected
                                      ? "border-[#B58A9D] bg-[#B58A9D] text-[#542334]"
                                      : "border-[#F1DDE6]/10 bg-[#F1DDE6]/5 text-[#F1DDE6] hover:border-[#D5A9BC] hover:bg-[#B58A9D]/20"
                                  }
                                  ${
                                    disabled
                                      ? "cursor-not-allowed opacity-20"
                                      : "cursor-pointer"
                                  }
                                `}
                              >
                                {timeOption}
                                {selected && <Check size={10} />}
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-2.5 border-t border-[#F1DDE6]/15 pt-2.5 text-center text-[9px] text-[#F1DDE6]/50">
                          {t.pastTimes}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="mb-1.5 block text-[11px] font-medium text-[var(--text-primary)] sm:mb-2 sm:text-xs">
                  {t.yourName}
                </label>

                <input
                  type="text"
                  value={name}
                  maxLength={100}
                  onChange={(event) => {
                    setName(event.target.value);
                    clearError("name");
                  }}
                  placeholder={t.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  className={inputClass("name")}
                />

                <ErrorMessage field="name" />
              </div>

              {/* Message */}
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2 sm:mb-2">
                  <label className="block text-[11px] font-medium text-[var(--text-primary)] sm:text-xs">
                    {t.message}
                  </label>

                  <span
                    className={`shrink-0 text-[9px] sm:text-[10px] ${
                      message.length > 1000
                        ? "text-red-500"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {message.length}/1000
                  </span>
                </div>

                <textarea
                  rows={3}
                  maxLength={1100}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    clearError("message");
                  }}
                  placeholder={t.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  className={`${inputClass("message")} resize-none`}
                />

                <ErrorMessage field="message" />
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  fullWidth={false}
                  icon={Send}
                  className="
                    mx-auto !w-full !max-w-[220px]
                    !px-3 !py-2.5
                    !text-[11px] !text-white
                    sm:!max-w-[230px]
                    sm:!text-xs
                    shadow-md shadow-[var(--glow-primary)]/15
                    hover:-translate-y-0.5 hover:shadow-lg
                    [&>svg]:h-3.5 [&>svg]:w-3.5
                    sm:[&>svg]:h-4 sm:[&>svg]:w-4
                  "
                >
                  {t.bookButton}
                </Button>
              </div>

              <p className="text-center text-[9px] leading-4 text-[var(--text-muted)] sm:text-[10px] sm:leading-5">
                {t.bookingNote}
              </p>
            </form>
          </motion.div>

          {/* Social Contact Panel */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative mx-auto flex h-full min-h-[340px] w-full max-w-xl min-w-0 flex-col overflow-hidden rounded-2xl border border-[#B58A9D]/20 bg-gradient-to-br from-[#542334] via-[#693449] to-[#783F55] p-4 text-[#F1DDE6] shadow-[0_20px_70px_rgba(84,35,52,0.2)] sm:min-h-[400px] sm:rounded-[1.5rem] sm:p-6 md:min-h-[440px] md:p-7 lg:min-h-[460px] lg:max-w-none lg:p-8"
          >
            {/* Decorative Glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#D5A9BC]/15 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#B58A9D]/20 blur-3xl" />

            <div className="relative z-10 flex h-full flex-1 flex-col">

              {/* Panel Heading */}
              <div className="mb-5 sm:mb-6">
                <span className="text-[9px] font-semibold tracking-[0.25em] text-[#D5A9BC] sm:text-[10px] sm:tracking-[0.3em]">
                  {t.connectEyebrow}
                </span>

                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#F1DDE6] sm:mt-4 sm:text-2xl md:text-3xl">
                  {t.connectTitle}
                </h3>

                <p className="mt-2.5 max-w-sm text-[11px] leading-5 text-[#E7C8D6]/75 sm:text-xs sm:leading-6 md:text-sm">
                  {t.connectDescription}
                </p>
              </div>

              {/* Social Links */}
              <div className="flex flex-1 flex-col justify-center gap-2 sm:gap-2.5">
                {contactLinks.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      target={item.label === "Email" ? undefined : "_blank"}
                      rel={
                        item.label === "Email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      aria-label={item.label}
                      initial={{
                        opacity: 0,
                        x: reduceMotion ? 0 : isArabic ? 15 : -15,
                      }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.4,
                        delay: reduceMotion ? 0 : index * 0.08,
                      }}
                      whileHover={reduceMotion ? {} : { y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-[#F1DDE6]/10 bg-[#3F1B2B]/35 p-2 transition-all duration-300 hover:border-[#D5A9BC]/50 hover:bg-[#8E536D]/40 sm:gap-3 sm:rounded-2xl sm:p-3"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#B58A9D]/30 bg-[#B58A9D]/15 text-[#E7C8D6] transition-all duration-300 group-hover:border-[#D5A9BC] group-hover:bg-[#D5A9BC] group-hover:text-[#542334] sm:h-10 sm:w-10 sm:rounded-xl">
                        <Icon size={16} className="sm:hidden" />
                        <Icon size={19} className="hidden sm:block" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold text-[#F1DDE6] sm:text-xs">
                          {item.label}
                        </p>

                        <p className="mt-0.5 text-[9px] text-[#D5A9BC]/80 sm:text-[10px]">
                          {t.socialDescriptions[item.label]}
                        </p>
                      </div>

                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#D5A9BC] transition-all duration-300 group-hover:bg-[#D5A9BC] group-hover:text-[#542334] sm:h-7 sm:w-7">
                        <ArrowUpRight
                          size={13}
                          className={`transition-transform duration-300 sm:hidden ${
                            isArabic
                              ? "group-hover:-translate-x-0.5"
                              : "group-hover:translate-x-0.5"
                          }`}
                        />
                        <ArrowUpRight
                          size={15}
                          className={`hidden transition-transform duration-300 sm:block ${
                            isArabic
                              ? "group-hover:-translate-x-0.5"
                              : "group-hover:translate-x-0.5"
                          }`}
                        />
                      </div>
                    </motion.a>
                  );
                })}
              </div>

              {/* Panel Footer */}
              <div className="mt-5 border-t border-[#F1DDE6]/15 pt-3 sm:mt-6 sm:pt-4">
                <p className="text-center text-[9px] leading-5 text-[#E7C8D6]/65 sm:text-[10px] sm:leading-6">
                  {t.socialFooter}
                  <span className="ms-2 text-[#D5A9BC]">✦</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Success Modal */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm sm:p-5"
              onClick={() => setShowSuccess(false)}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  scale: reduceMotion ? 1 : 0.9,
                }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(event) => event.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-[var(--bg-card)] p-5 text-center shadow-2xl sm:rounded-[1.5rem] sm:p-7"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] sm:mb-5 sm:h-14 sm:w-14">
                  <CheckCircle2 size={26} />
                </div>

                <h3 className="text-base font-semibold text-[var(--heading-primary)] sm:text-lg">
                  {t.successTitle}
                </h3>

                <p className="mt-2.5 text-[11px] leading-5 text-[var(--text-secondary)] sm:mt-3 sm:text-xs sm:leading-6">
                  {t.successDescription}
                </p>

                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => setShowSuccess(false)}
                  className="mt-5 !text-white sm:mt-6"
                >
                  {t.close}
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
