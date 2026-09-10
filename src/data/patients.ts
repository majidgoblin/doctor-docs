export type Patient = {
  id: string;
  avatar: string;
  name: Record<"fa" | "en" | "ar", string>;
  nationalId: string;
  phone: string;
  surgeryHistory: Record<"fa" | "en" | "ar", string>;
  medicalSummary: Record<"fa" | "en" | "ar", string>;
  illnessDescription: Record<"fa" | "en" | "ar", string>;
  medications: Record<"fa" | "en" | "ar", string[]>;
  bookings: Array<{
    date: string;
    service: Record<"fa" | "en" | "ar", string>;
    status: Record<"fa" | "en" | "ar", string>;
  }>;
  documents: Array<{ name: string; type: string }>;
};

export const patients: Patient[] = [
  {
    id: "1",
    avatar: "AR",
    name: { fa: "علی رضایی", en: "Ali Rezaei", ar: "علي رضائي" },
    nationalId: "0012345678",
    phone: "+98 912 123 4567",
    surgeryHistory: {
      fa: "آپاندکتومی در سال ۱۴۰۰",
      en: "Appendectomy in 2021",
      ar: "استئصال الزائدة الدودية عام 2021",
    },
    medicalSummary: {
      fa: "بیمار با سابقه فشار خون بالا و حساسیت فصلی.",
      en: "Patient with a history of hypertension and seasonal allergies.",
      ar: "مريض لديه تاريخ من ارتفاع ضغط الدم والحساسية الموسمية.",
    },
    illnessDescription: {
      fa: "سردردهای دوره‌ای و خستگی که طی دو ماه اخیر بیشتر شده است.",
      en: "Recurring headaches and fatigue that have increased over the last two months.",
      ar: "صداع متكرر وإرهاق ازداد خلال الشهرين الماضيين.",
    },
    medications: {
      fa: ["لوزارتان ۵۰ میلی‌گرم", "لوراتادین ۱۰ میلی‌گرم"],
      en: ["Losartan 50 mg", "Loratadine 10 mg"],
      ar: ["لوسارتان 50 ملغ", "لوراتادين 10 ملغ"],
    },
    bookings: [
      {
        date: "2026-08-18",
        service: { fa: "ویزیت عمومی", en: "General consultation", ar: "استشارة عامة" },
        status: { fa: "انجام شد", en: "Completed", ar: "مكتمل" },
      },
      {
        date: "2026-09-22",
        service: { fa: "پیگیری درمان", en: "Follow-up visit", ar: "زيارة متابعة" },
        status: { fa: "رزرو شده", en: "Booked", ar: "محجوز" },
      },
    ],
    documents: [
      { name: "blood-test-2026.pdf", type: "PDF" },
      { name: "prescription-2026-08.pdf", type: "PDF" },
    ],
  },
  {
    id: "2",
    avatar: "SM",
    name: { fa: "سارا محمدی", en: "Sara Mohammadi", ar: "سارة محمدي" },
    nationalId: "0023456789",
    phone: "+98 913 555 1212",
    surgeryHistory: {
      fa: "موردی ثبت نشده است",
      en: "No previous surgery recorded",
      ar: "لا توجد عمليات سابقة مسجلة",
    },
    medicalSummary: {
      fa: "سابقه میگرن و کم‌خونی خفیف.",
      en: "History of migraine and mild anemia.",
      ar: "تاريخ من الصداع النصفي وفقر الدم الخفيف.",
    },
    illnessDescription: {
      fa: "دردهای میگرنی همراه با حساسیت به نور.",
      en: "Migraine episodes accompanied by light sensitivity.",
      ar: "نوبات صداع نصفي مصحوبة بحساسية للضوء.",
    },
    medications: {
      fa: ["آهن ۲۷ میلی‌گرم"],
      en: ["Iron 27 mg"],
      ar: ["حديد 27 ملغ"],
    },
    bookings: [
      {
        date: "2026-07-04",
        service: { fa: "مشاوره تغذیه", en: "Nutrition consultation", ar: "استشارة تغذية" },
        status: { fa: "انجام شد", en: "Completed", ar: "مكتمل" },
      },
    ],
    documents: [{ name: "cbc-report.pdf", type: "PDF" }],
  },
];

export const getPatient = (id: string) => patients.find((patient) => patient.id === id);