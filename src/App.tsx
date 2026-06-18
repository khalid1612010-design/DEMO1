import { useState } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Mail,
  Menu,
  X,
  Stethoscope,
  Sparkles,
  Syringe,
  Smile,
  HeartPulse,
  ShieldCheck,
  Award,
  Star,
  CheckCircle2,
  ArrowLeft,
  Send,
  ChevronDown,
  Calendar,
  User,
  MessageSquare,
} from "lucide-react";

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
  </svg>
);
const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
  </svg>
);
const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
  </svg>
);

type Service = {
  icon: React.ReactNode;
  title: string;
  desc: string;
  color: string;
};

const services: Service[] = [
  {
    icon: <Sparkles className="h-7 w-7" />,
    title: "تبييض الأسنان",
    desc: "تقنيات تبييض متطورة تمنحك ابتسامة بيضاء مشرقة في جلسة واحدة فقط.",
    color: "from-amber-400 to-orange-500",
  },
  {
    icon: <Smile className="h-7 w-7" />,
    title: "ابتسامة هوليوود",
    desc: "قشور الخزف والفينير لتصميم ابتسامة مثالية تناسب ملامح وجهك.",
    color: "from-pink-400 to-rose-500",
  },
  {
    icon: <Stethoscope className="h-7 w-7" />,
    title: "تقويم الأسنان",
    desc: "تقويم معدني وشفاف لتعديل اعوجاج الأسنان وحصولك على صف مثالي.",
    color: "from-brand-500 to-brand-700",
  },
  {
    icon: <Syringe className="h-7 w-7" />,
    title: "زراعة الأسنان",
    desc: "زراعات عالمية بأعلى جودة تعيد لابتسامتك الطبيعية والثقة.",
    color: "from-accent-400 to-emerald-600",
  },
  {
    icon: <HeartPulse className="h-7 w-7" />,
    title: "علاج الجذور",
    desc: "حلول متقدمة لعلاج عصب الأسنان بدقة وألم شبه معدوم.",
    color: "from-red-400 to-rose-600",
  },
  {
    icon: <ShieldCheck className="h-7 w-7" />,
    title: "حشوات تجميلية",
    desc: "حشوات بيضاء بلون السن الطبيعي لمظهر جذاب ونتيجة تدوم طويلاً.",
    color: "from-violet-400 to-indigo-600",
  },
];

const stats = [
  { value: "+15", label: "سنة خبرة" },
  { value: "+8K", label: "مريض سعيد" },
  { value: "24", label: "طبيب متخصص" },
  { value: "100%", label: "جودة مضمونة" },
];

const doctors = [
  {
    name: "د. أحمد المصري",
    specialty: "استشاري تقويم الأسنان",
    exp: "+18 سنة خبرة",
    emoji: "👨‍⚕️",
    bg: "from-brand-400 to-brand-700",
  },
  {
    name: "د. سارة الحمد",
    specialty: "أخصائية تجميل الأسنان",
    exp: "+12 سنة خبرة",
    emoji: "👩‍⚕️",
    bg: "from-pink-400 to-rose-600",
  },
  {
    name: "د. خالد الزهراني",
    specialty: "استشاري زراعة الأسنان",
    exp: "+20 سنة خبرة",
    emoji: "👨‍⚕️",
    bg: "from-accent-400 to-emerald-700",
  },
  {
    name: "د. ليلى الناصر",
    specialty: "طبيبة أسنان الأطفال",
    exp: "+10 سنوات خبرة",
    emoji: "👩‍⚕️",
    bg: "from-amber-400 to-orange-600",
  },
];

const testimonials = [
  {
    name: "محمد العتيبي",
    text: "تجربة رائعة! الطاقم محترف والعيادة نظيفة جداً. ابتسامتي تغيرت للأفضل بعد جلسة التبييض.",
    rating: 5,
  },
  {
    name: "نورة السالم",
    text: "أفضل عيادة أسنان جربتها، د. سارة محترفة جداً وأعطتني نتيجة مبهرة في ابتسامة هوليوود.",
    rating: 5,
  },
  {
    name: "عبدالله الحربي",
    text: "زراعة الأسنان كانت بدون ألم تقريباً والنتيجة طبيعية 100%. أنصح الجميع بزيارة العيادة.",
    rating: 5,
  },
];

const faqs = [
  {
    q: "هل خدماتكم تغطيها شركات التأمين؟",
    a: "نعم، نتعامل مع معظم شركات التأمين الصحي الرائدة في المملكة. يرجى التواصل معنا للتأكد من تغطية شركتك.",
  },
  {
    q: "ما هي مدة علاج تقويم الأسنان؟",
    a: "تختلف المدة حسب حالة الأسنان، لكن في الغالب تتراوح بين 12 إلى 24 شهراً. يحدد الطبيب المدة الدقيقة بعد الفحص.",
  },
  {
    q: "هل التبييض آمن على الأسنان؟",
    a: "نعم تماماً، نستخدم تقنيات معتمدة عالمياً وآمنة على مينا الأسنان، بإشراف أطباء مختصين.",
  },
  {
    q: "هل تقدمون خدمة الطوارئ؟",
    a: "نعم، لدينا خدمة طوارئ متاحة على مدار الساعة لحالات ألم الأسنان المفاجئ والإصابات.",
  },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#home", label: "الرئيسية" },
    { href: "#services", label: "خدماتنا" },
    { href: "#team", label: "أطباؤنا" },
    { href: "#testimonials", label: "آراء العملاء" },
    { href: "#faq", label: "الأسئلة الشائعة" },
    { href: "#contact", label: "تواصل معنا" },
  ];
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-lg border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-200">
              <Smile className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="font-extrabold text-lg text-slate-900 leading-tight">لؤلؤة الابتسامة</div>
              <div className="text-xs text-brand-600 font-medium -mt-0.5">عيادة طب الأسنان</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-brand-600 transition-colors rounded-lg hover:bg-brand-50"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+966500000000" className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-brand-600">
              <Phone className="h-4 w-4" />
              920000000
            </a>
            <a
              href="#booking"
              className="px-5 py-2.5 bg-gradient-to-l from-brand-600 to-brand-500 text-white font-bold rounded-xl shadow-lg shadow-brand-200 hover:shadow-xl hover:scale-[1.02] transition-all text-sm"
            >
              احجز موعدك
            </a>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-4 space-y-1 border-t border-slate-100 pt-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 rounded-lg font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-600"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="block mt-3 px-4 py-3 text-center bg-gradient-to-l from-brand-600 to-brand-500 text-white font-bold rounded-xl"
            >
              احجز موعدك الآن
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-100 text-brand-700 rounded-full text-sm font-bold mb-6">
              <Sparkles className="h-4 w-4" />
              عيادة أسنان معتمدة من وزارة الصحة
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-slate-900 mb-6">
              ابتسامة <span className="text-transparent bg-clip-text bg-gradient-to-l from-brand-600 to-accent-500">تليق بك</span>
              <br />
              تبدأ من هنا
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
              نقدم لك أفضل خدمات طب الأسنان بأحدث التقنيات العالمية، فريق من أمهر الأطباء والاستشاريين لرعاية ابتسامتك بثقة وأمان.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#booking"
                className="group px-7 py-4 bg-gradient-to-l from-brand-600 to-brand-500 text-white font-bold rounded-2xl shadow-xl shadow-brand-200 hover:shadow-2xl hover:scale-[1.03] transition-all flex items-center gap-2"
              >
                احجز موعدك الآن
                <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="px-7 py-4 bg-white text-slate-900 font-bold rounded-2xl border-2 border-slate-200 hover:border-brand-500 hover:text-brand-600 transition-all"
              >
                استكشف خدماتنا
              </a>
            </div>

            <div className="flex items-center gap-6 mt-10 pt-8 border-t border-slate-200">
              <div className="flex -space-x-3 space-x-reverse">
                {["👨‍⚕️", "👩‍⚕️", "👨‍⚕️", "👩‍⚕️"].map((e, i) => (
                  <div
                    key={i}
                    className="h-11 w-11 rounded-full bg-gradient-to-br from-brand-100 to-brand-200 border-2 border-white flex items-center justify-center text-lg"
                  >
                    {e}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="text-sm text-slate-600 font-semibold">+8000 عميل راضٍ عن خدماتنا</div>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-up">
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-400/30 to-accent-400/30 rounded-[3rem] blur-3xl"></div>
              <div className="relative h-full bg-gradient-to-br from-brand-500 via-brand-600 to-brand-800 rounded-[3rem] shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent_50%)]"></div>
                <div className="relative text-center px-8">
                  <div className="text-[10rem] leading-none mb-4 animate-float">🦷</div>
                  <div className="text-white font-black text-2xl">ابتسامة مثالية</div>
                  <div className="text-brand-100 text-sm mt-2">تقنيات حديثة · طاقم متميز</div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 animate-float" style={{ animationDelay: "0.5s" }}>
                <div className="h-11 w-11 rounded-xl bg-accent-500/10 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-accent-500" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">آمن 100%</div>
                  <div className="text-xs text-slate-500">معايير عالمية</div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 animate-float" style={{ animationDelay: "1s" }}>
                <div className="h-11 w-11 rounded-xl bg-brand-500/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-brand-600" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">+15 سنة</div>
                  <div className="text-xs text-slate-500">خبرة وتميز</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-black bg-gradient-to-l from-brand-600 to-accent-500 bg-clip-text text-transparent">
                {s.value}
              </div>
              <div className="text-sm md:text-base text-slate-600 font-semibold mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-xs font-bold mb-4">
            خدماتنا المتميزة
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
            حلول متكاملة لابتسامة <span className="text-brand-600">مثالية</span>
          </h2>
          <p className="text-slate-600 text-lg">
            نقدم مجموعة شاملة من خدمات طب الأسنان باستخدام أحدث الأجهزة والتقنيات العالمية.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-white rounded-3xl p-8 border border-slate-100 hover:border-transparent hover:shadow-2xl hover:shadow-brand-100 transition-all hover:-translate-y-1"
            >
              <div
                className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}
              >
                {s.icon}
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">{s.title}</h3>
              <p className="text-slate-600 leading-relaxed">{s.desc}</p>
              <a href="#booking" className="inline-flex items-center gap-2 mt-5 text-brand-600 font-bold text-sm hover:gap-3 transition-all">
                احجز الآن
                <ArrowLeft className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const features = [
    { icon: <Award />, title: "أطباء معتمدون دولياً", desc: "فريق من الاستشاريين بشهادات عالمية وخبرة تتجاوز 15 سنة." },
    { icon: <ShieldCheck />, title: "أعلى معايير التعقيم", desc: "بيئة طبية آمنة ومعقمة وفق أحدث البروتوكولات العالمية." },
    { icon: <Sparkles />, title: "أحدث التقنيات", desc: "أجهزة تشخيص وعلاج متطورة لضمان أفضل النتائج." },
    { icon: <HeartPulse />, title: "رعاية شاملة", desc: "متابعة مستمرة قبل وبعد العلاج لراحتك الكاملة." },
  ];
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-xs font-bold mb-4">
              لماذا نحن؟
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              خبرة <span className="text-brand-600">تستحق</span> ثقتك
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              في عيادة لؤلؤة الابتسامة، نجمع بين الخبرة الطبية الطويلة والتكنولوجيا الحديثة لنقدم لك تجربة علاجية فريدة ومريحة.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((f, i) => (
                <div key={i} className="flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center flex-shrink-0">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">{f.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-7xl shadow-xl">
                  🦷
                </div>
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-accent-400 to-emerald-600 flex items-center justify-center text-7xl shadow-xl">
                  ✨
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-pink-400 to-rose-600 flex items-center justify-center text-7xl shadow-xl">
                  😁
                </div>
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-7xl shadow-xl">
                  🏆
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-xs font-bold mb-4">
            فريقنا الطبي
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
            أطباء <span className="text-brand-600">خبراء</span> بين يديك
          </h2>
          <p className="text-slate-600 text-lg">
            كوكبة من أفضل استشاريي طب الأسنان بشهادات وخبرات عالمية.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((d, i) => (
            <div key={i} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-brand-100 transition-all">
              <div className={`aspect-[4/5] bg-gradient-to-br ${d.bg} flex items-center justify-center text-9xl relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.3),transparent_60%)]"></div>
                <div className="relative group-hover:scale-110 transition-transform duration-500">{d.emoji}</div>
              </div>
              <div className="p-5">
                <h3 className="font-black text-lg text-slate-900">{d.name}</h3>
                <p className="text-brand-600 text-sm font-semibold mt-1">{d.specialty}</p>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                  <Clock className="h-4 w-4 text-slate-400" />
                  <span className="text-xs text-slate-600 font-semibold">{d.exp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-xs font-bold mb-4">
            آراء عملائنا
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
            ماذا يقول <span className="text-brand-600">مرضانا</span>؟
          </h2>
          <p className="text-slate-600 text-lg">
            رضا عملائنا هو أكبر دليل على جودة خدماتنا وتميز فريقنا.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-brand-50 to-white border border-brand-100 rounded-3xl p-8 relative hover:shadow-xl transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-6 text-lg">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-black text-lg">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-bold text-slate-900">{t.name}</div>
                  <div className="text-xs text-slate-500">مريض سابق</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", date: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", phone: "", service: "", date: "", message: "" });
    }, 3500);
  };

  return (
    <section id="booking" className="py-20 lg:py-28 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-40"></div>
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/15 text-white rounded-full text-xs font-bold mb-4 backdrop-blur">
            <Calendar className="h-4 w-4" />
            احجز موعدك الآن
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            ابتسامتك الجديدة <span className="text-accent-400">بخطوة واحدة</span>
          </h2>
          <p className="text-brand-100 text-lg max-w-2xl mx-auto">
            املأ النموذج أدناه وسيتواصل معك فريقنا خلال أقل من 30 دقيقة لتأكيد موعدك.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10">
          {sent ? (
            <div className="text-center py-12">
              <div className="inline-flex h-20 w-20 rounded-full bg-accent-500/10 items-center justify-center mb-6 animate-pulse-ring">
                <CheckCircle2 className="h-12 w-12 text-accent-500" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">تم استلام طلبك بنجاح!</h3>
              <p className="text-slate-600">سنتواصل معك قريباً لتأكيد موعدك. شكراً لثقتك بنا.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">الاسم الكامل</label>
                <div className="relative">
                  <User className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="أدخل اسمك"
                    className="w-full pr-12 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 focus:bg-white transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">رقم الجوال</label>
                <div className="relative">
                  <Phone className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="05xxxxxxxx"
                    className="w-full pr-12 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 focus:bg-white transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">نوع الخدمة</label>
                <div className="relative">
                  <Stethoscope className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <select
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full pr-12 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 focus:bg-white transition-colors appearance-none"
                  >
                    <option value="">اختر الخدمة</option>
                    {services.map((s) => (
                      <option key={s.title}>{s.title}</option>
                    ))}
                    <option>فحص عام</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">التاريخ المفضل</label>
                <div className="relative">
                  <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full pr-12 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 focus:bg-white transition-colors"
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-slate-700 mb-2">ملاحظات إضافية (اختياري)</label>
                <div className="relative">
                  <MessageSquare className="absolute right-4 top-4 h-5 w-5 text-slate-400" />
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="أخبرنا عن حالتك..."
                    className="w-full pr-12 pl-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500 focus:bg-white transition-colors resize-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="md:col-span-2 mt-2 px-7 py-4 bg-gradient-to-l from-brand-600 to-brand-500 text-white font-black rounded-2xl shadow-xl shadow-brand-200 hover:shadow-2xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
              >
                تأكيد الحجز
                <ArrowLeft className="h-5 w-5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-xs font-bold mb-4">
            الأسئلة الشائعة
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
            إجابات على <span className="text-brand-600">تساؤلاتك</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-6 text-right hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-slate-900 text-lg">{f.q}</span>
                <ChevronDown className={`h-5 w-5 text-brand-600 flex-shrink-0 transition-transform ${openIdx === i ? "rotate-180" : ""}`} />
              </button>
              {openIdx === i && (
                <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const infos = [
    { icon: <MapPin className="h-6 w-6" />, title: "العنوان", value: "شارع الملك فهد، الرياض، المملكة العربية السعودية" },
    { icon: <Phone className="h-6 w-6" />, title: "الهاتف", value: "920000000" },
    { icon: <Mail className="h-6 w-6" />, title: "البريد الإلكتروني", value: "info@lulu-smile.sa" },
    { icon: <Clock className="h-6 w-6" />, title: "ساعات العمل", value: "السبت - الخميس: 9 ص - 10 م" },
  ];
  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-xs font-bold mb-4">
            تواصل معنا
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
            نحن هنا <span className="text-brand-600">لخدمتك</span>
          </h2>
          <p className="text-slate-600 text-lg">فريقنا جاهز للرد على استفساراتك وحجز مواعيدك.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {infos.map((inf, i) => (
            <div key={i} className="bg-gradient-to-br from-slate-50 to-white border border-slate-100 rounded-3xl p-7 text-center hover:shadow-xl transition-shadow">
              <div className="inline-flex h-14 w-14 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white items-center justify-center mb-4">
                {inf.icon}
              </div>
              <h4 className="font-black text-slate-900 mb-2">{inf.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{inf.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-brand-600 to-brand-800 rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-black text-white mb-3">احصل على استشارة مجانية</h3>
          <p className="text-brand-100 mb-6 max-w-2xl mx-auto">
            تواصل معنا الآن واحصل على استشارة أولية مجانية مع أحد أطبائنا المختصين.
          </p>
          <a
            href="https://wa.me/966500000000"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-700 font-black rounded-2xl hover:scale-105 transition-transform shadow-xl"
          >
            <Send className="h-5 w-5" />
            راسلنا على الواتساب
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <Smile className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="font-extrabold text-lg text-white">لؤلؤة الابتسامة</div>
                <div className="text-xs text-brand-400">عيادة طب الأسنان</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              نسعى لتقديم أفضل رعاية طبية لأسنانك بأعلى معايير الجودة العالمية.
            </p>
            <div className="flex gap-3 mt-5">
              {[FacebookIcon, InstagramIcon, TwitterIcon].map((Icon, i) => (
                <a key={i} href="#" className="h-10 w-10 rounded-xl bg-slate-800 hover:bg-brand-600 flex items-center justify-center transition-colors">
                  <Icon className="h-4 w-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-white font-bold mb-4">روابط سريعة</h5>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-brand-400">الرئيسية</a></li>
              <li><a href="#services" className="hover:text-brand-400">خدماتنا</a></li>
              <li><a href="#team" className="hover:text-brand-400">أطباؤنا</a></li>
              <li><a href="#booking" className="hover:text-brand-400">احجز موعد</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold mb-4">خدماتنا</h5>
            <ul className="space-y-2 text-sm">
              <li>تبييض الأسنان</li>
              <li>ابتسامة هوليوود</li>
              <li>تقويم الأسنان</li>
              <li>زراعة الأسنان</li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold mb-4">تواصل معنا</h5>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-1 flex-shrink-0" /> الرياض، المملكة العربية السعودية</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> 920000000</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> info@lulu-smile.sa</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
          <p>© 2026 عيادة لؤلؤة الابتسامة. جميع الحقوق محفوظة.</p>
          <p>صُمم بـ <span className="text-rose-500">♥</span> لابتسامتك</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <WhyUs />
      <Team />
      <Testimonials />
      <Booking />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
