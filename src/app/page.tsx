"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Calendar, 
  Clock, 
  Users, 
  Brain, 
  MessageSquare, 
  BarChart3, 
  Monitor, 
  Bell,
  CheckCircle2,
  AlertTriangle,
  Shield,
  Lightbulb,
  Heart,
  Activity,
  TrendingUp,
  Zap,
  Database,
  Menu,
  X,
  Sun,
  Moon,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Award,
  Target,
  Settings,
  UserCheck,
  Building2,
  FileText,
  ChevronDown,
  Send,
  User,
  Stethoscope,
  Sparkles
} from "lucide-react";

// Navigation Items
const navItems = [
  { label: "الرئيسية", href: "#home" },
  { label: "عن المشروع", href: "#about" },
  { label: "كيف يعمل", href: "#how-it-works" },
  { label: "المميزات", href: "#features" },
  { label: "لوحة التحكم", href: "#dashboard" },
  { label: "خطة المشروع", href: "#project-plan" },
  { label: "المؤشرات", href: "#kpis" },
  { label: "الميزانية", href: "#budget" },
  { label: "المخاطر", href: "#risks" },
  { label: "الفريق", href: "#team" },
  { label: "المراجع", href: "#references" },
];

// Booking Modal Component
function BookingModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    specialty: "",
    doctor: "",
    date: "",
    time: "",
    notes: ""
  });

  const specialties = [
    { id: "general", name: "طب عام", doctors: ["د. أحمد الخالدي", "د. سارة العمري"] },
    { id: "pediatrics", name: "طب الأطفال", doctors: ["د. محمد الحربي", "د. نورة الشهري"] },
    { id: "cardiology", name: "طب القلب", doctors: ["د. خالد القحطاني", "د. فاطمة العريفي"] },
    { id: "dermatology", name: "الجلدية", doctors: ["د. عبدالله الغامدي", "د. مريم الصيعري"] },
    { id: "dentist", name: "طب الأسنان", doctors: ["د. سعيد الحويطي", "د. إيناس الحربي"] }
  ];

  const availableTimes = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "14:00", "14:30", "15:00", "15:30", "16:00"];

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setStep(1);
        setFormData({ name: "", phone: "", email: "", specialty: "", doctor: "", date: "", time: "", notes: "" });
        onOpenChange(false);
      }, 3000);
    }, 2000);
  };

  const selectedSpecialty = specialties.find(s => s.id === formData.specialty);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] glass-card border-0">
        {isSuccess ? (
          <div className="text-center py-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold mb-2">تم الحجز بنجاح!</h3>
            <p className="text-muted-foreground mb-4">سيتم إرسال تأكيد الحجز عبر SMS</p>
            <div className="glass-card rounded-xl p-4 text-right">
              <p className="text-sm text-muted-foreground">رقم الحجز</p>
              <p className="text-xl font-bold text-primary">OFOQ-{Math.random().toString(36).substr(2, 6).toUpperCase()}</p>
            </div>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                حجز موعد ذكي
              </DialogTitle>
              <DialogDescription>
                احجز موعدك في دقائق معدودة مع نظام الجدولة الذكي
              </DialogDescription>
            </DialogHeader>

            <div className="flex items-center justify-center gap-2 my-4">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    step >= s ? "gradient-primary text-white" : "bg-muted text-muted-foreground"
                  }`}>
                    {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                  </div>
                  {s < 3 && <div className={`w-12 h-1 ${step > s ? "bg-primary" : "bg-muted"}`} />}
                </div>
              ))}
            </div>

            <div className="space-y-4 mt-4">
              {step === 1 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="name">الاسم الكامل *</Label>
                    <Input id="name" placeholder="أدخل اسمك" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">رقم الجوال *</Label>
                    <Input id="phone" placeholder="05XXXXXXXX" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} dir="ltr" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">البريد الإلكتروني</Label>
                    <Input id="email" type="email" placeholder="example@email.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} dir="ltr" />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="space-y-2">
                    <Label>التخصص *</Label>
                    <Select value={formData.specialty} onValueChange={(value) => setFormData({ ...formData, specialty: value, doctor: "" })}>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر التخصص" />
                      </SelectTrigger>
                      <SelectContent>
                        {specialties.map((s) => (
                          <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {formData.specialty && (
                    <div className="space-y-2">
                      <Label>الطبيب *</Label>
                      <Select value={formData.doctor} onValueChange={(value) => setFormData({ ...formData, doctor: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر الطبيب" />
                        </SelectTrigger>
                        <SelectContent>
                          {selectedSpecialty?.doctors.map((d) => (
                            <SelectItem key={d} value={d}>{d}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </>
              )}

              {step === 3 && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">التاريخ *</Label>
                      <Input id="date" type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <Label>الوقت *</Label>
                      <Select value={formData.time} onValueChange={(value) => setFormData({ ...formData, time: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر الوقت" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableTimes.map((t) => (
                            <SelectItem key={t} value={t}>{t}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">ملاحظات إضافية</Label>
                    <Input id="notes" placeholder="أي ملاحظات للطبيب..." value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
                  </div>
                  <div className="glass-card rounded-xl p-4 mt-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Brain className="w-4 h-4 text-primary" />
                      <span>المدة المتوقعة: 15-20 دقيقة (توقع الذكاء الاصطناعي)</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex gap-2 mt-6">
              {step > 1 && (
                <Button variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                  السابق
                </Button>
              )}
              {step < 3 ? (
                <Button onClick={() => setStep(step + 1)} className="flex-1 gradient-primary text-white" disabled={
                  (step === 1 && (!formData.name || !formData.phone)) ||
                  (step === 2 && (!formData.specialty || !formData.doctor))
                }>
                  التالي
                  <ArrowLeft className="w-4 h-4 mr-2" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={!formData.date || !formData.time || isSubmitting} className="flex-1 gradient-primary text-white">
                  {isSubmitting ? (
                    <>
                      <div className="loading-spinner w-4 h-4 ml-2" />
                      جاري الحجز...
                    </>
                  ) : (
                    <>
                      تأكيد الحجز
                      <Send className="w-4 h-4 mr-2" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

// Video Modal Component
function VideoModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] glass-card border-0">
        <DialogHeader>
          <DialogTitle className="text-xl">شاهد كيف يعمل نظام أفق</DialogTitle>
        </DialogHeader>
        <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
              <PlayCircle className="w-10 h-10 text-white" />
            </div>
            <p className="text-white/80">الفيديو التعريفي</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Navigation Component
function Navigation({ onBookingClick }: { onBookingClick: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.toggle("dark", newTheme);
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "glass shadow-lg" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 gradient-primary rounded-xl flex items-center justify-center shadow-lg">
              <Activity className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg md:text-xl font-bold text-foreground">أفق</h1>
              <p className="text-xs text-muted-foreground">Smart Scheduling</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.slice(0, 6).map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 hover:bg-primary/10 ${
                  activeSection === item.href.replace("#", "")
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="relative group">
              <button className="px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 hover:bg-primary/10 text-muted-foreground hover:text-foreground flex items-center gap-1">
                المزيد
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full right-0 mt-2 w-48 glass-card rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-2">
                {navItems.slice(6).map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className={`w-full text-right px-4 py-2 text-sm rounded-lg transition-all duration-200 hover:bg-primary/10 ${
                      activeSection === item.href.replace("#", "")
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button
              variant="default"
              className="hidden md:flex gradient-primary text-white shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={onBookingClick}
            >
              ابدأ الآن
              <ArrowLeft className="w-4 h-4 mr-2" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
        isMobileMenuOpen ? "max-h-screen glass" : "max-h-0"
      }`}>
        <div className="px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className={`w-full text-right px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 hover:bg-primary/10 ${
                activeSection === item.href.replace("#", "")
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection({ onBookingClick, onVideoClick }: { onBookingClick: () => void; onVideoClick: () => void }) {
  return (
    <section id="home" className="min-h-screen gradient-hero flex items-center relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-right">
            <Badge variant="outline" className="px-4 py-2 text-sm border-primary/30 bg-primary/5">
              <Zap className="w-4 h-4 ml-2 text-primary" />
              مدعوم بالذكاء الاصطناعي
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-foreground">وداعاً لانتظار</span>
              <br />
              <span className="gradient-primary bg-clip-text text-transparent">المستشفيات…</span>
              <br />
              <span className="text-foreground">مرحباً بالذكاء</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              منصة رقمية ذكية تعتمد على الذكاء الاصطناعي لتحسين حجز المواعيد الطبية، 
              تقليل وقت الانتظار ومنع التكدس داخل المستشفيات.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={onBookingClick} className="gradient-primary text-white shadow-lg hover:shadow-xl transition-all duration-300 group">
                ابدأ الآن
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" onClick={onVideoClick} className="border-primary/30 hover:bg-primary/5">
                <PlayCircle className="w-5 h-5 ml-2" />
                شاهد العرض
              </Button>
            </div>
          </div>

          <div className="relative animate-fade-in-left hidden lg:block">
            <div className="relative z-10 glass-card rounded-3xl p-6 shadow-2xl animate-pulse-glow">
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">موعدك القادم</h3>
                  <Badge className="bg-accent/20 text-accent-foreground">تأكيد</Badge>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 bg-background/50 rounded-xl">
                    <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">د. أحمد الخالدي</p>
                      <p className="text-sm text-muted-foreground">طب القلب</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>الأحد، 15 يونيو 2025</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>10:30 صباحاً</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -right-4 glass-card rounded-2xl p-4 shadow-lg animate-float">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm font-medium">تأكيد فوري</p>
                  <p className="text-xs text-muted-foreground">SMS + إشعار</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 glass-card rounded-2xl p-4 shadow-lg animate-float" style={{ animationDelay: "1s" }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                  <Brain className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">توقع ذكي</p>
                  <p className="text-xs text-muted-foreground">دقة 95%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-16 md:mt-24">
          {[
            { value: "60%", label: "تقليل وقت الانتظار", icon: Clock },
            { value: "+90%", label: "رضا المرضى", icon: Heart },
            { value: "70%", label: "تقليل عدم الحضور", icon: CheckCircle2 },
            { value: "24/7", label: "خدمة متواصلة", icon: Activity },
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-4 md:p-6 text-center card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30 bg-primary/5">
            تعرف علينا
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">عن المشروع</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            نظام متكامل لحل مشكلة الانتظار في المستشفيات باستخدام أحدث تقنيات الذكاء الاصطناعي
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 scroll-animate">
            <div className="glass-card rounded-2xl p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">فكرة النظام</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    منصة رقمية ذكية تستخدم خوارزميات الذكاء الاصطناعي للتنبؤ بمدة الزيارات الطبية 
                    بناءً على تحليل البيانات التاريخية وحالة المريض، مما يتيح جدولة دقيقة للمواعيد 
                    وتقليل أوقات الانتظار بشكل كبير.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-destructive/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">المشكلة الحالية</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    يعاني قطاع الصحة من مشكلة الازدحام الشديد في العيادات والمستشفيات، 
                    حيث يضطر المرضى للانتظار ساعات طويلة، مما يؤثر سلباً على تجربة المريض 
                    ويقلل من كفاءة الخدمة الصحية المقدمة.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Brain className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">الحل الذكي</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    نظام جدولة ذكي مدعوم بالذكاء الاصطناعي يحلل نمط الزيارات ويتنبأ بالمدة 
                    الفعلية لكل موعد، مع إرسال تنبيهات ذكية للمرضى لتقليل حالات عدم الحضور 
                    وتحسين تدفق المرضى.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="scroll-animate">
            <div className="glass-card rounded-3xl p-8">
              <h3 className="text-2xl font-semibold mb-8 text-center">الفئة المستهدفة</h3>
              <div className="space-y-6">
                {[
                  {
                    icon: Users,
                    title: "المرضى",
                    description: "حجز مواعيد سهل وسريع مع تقليل وقت الانتظار بشكل كبير",
                    color: "text-primary",
                    bgColor: "bg-primary/10",
                  },
                  {
                    icon: UserCheck,
                    title: "الأطباء",
                    description: "إدارة جدول المواعيد بكفاءة وتقليل الفجوات الزمنية",
                    color: "text-accent",
                    bgColor: "bg-accent/10",
                  },
                  {
                    icon: Building2,
                    title: "الإدارة",
                    description: "متابعة الأداء واتخاذ قرارات مبنية على البيانات",
                    color: "text-chart-5",
                    bgColor: "bg-chart-5/10",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-background/50 rounded-xl hover:bg-background transition-colors"
                  >
                    <div className={`w-14 h-14 ${item.bgColor} rounded-xl flex items-center justify-center`}>
                      <item.icon className={`w-7 h-7 ${item.color}`} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// How It Works Section
function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "إدخال بيانات المريض",
      description: "تسجيل بيانات المريض الأساسية وتفاصيل الحالة الصحية عبر واجهة سهلة الاستخدام",
      icon: Users,
    },
    {
      number: "02",
      title: "تحليل الحالة بالذكاء الاصطناعي",
      description: "تحليل البيانات باستخدام خوارزميات متقدمة للتنبؤ بالمدة المطلوبة للزيارة",
      icon: Brain,
    },
    {
      number: "03",
      title: "تحديد مدة الموعد بدقة",
      description: "حساب الوقت الفعلي المطلوب بناءً على نوع الزيارة وحالة المريض والتاريخ المرضي",
      icon: Clock,
    },
    {
      number: "04",
      title: "إرسال تنبيه SMS",
      description: "إرسال رسائل تأكيد وتذكير ذكية للمريض قبل الموعد بوقت كافٍ",
      icon: MessageSquare,
    },
    {
      number: "05",
      title: "الحضور بدون انتظار",
      description: "وصول المريض في الوقت المحدد والدخول مباشرة للكشف دون انتظار",
      icon: CheckCircle2,
    },
  ];

  return (
    <section id="how-it-works" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30 bg-primary/5">
            الخطوات
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">كيف يعمل النظام</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            خمس خطوات بسيطة لتحويل تجربة حجز المواعيد الطبية
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-l from-primary via-accent to-primary/30 transform -translate-y-1/2 z-0" />

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {steps.map((step, index) => (
              <div
                key={index}
                className="scroll-animate"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="glass-card rounded-2xl p-6 h-full card-hover text-center relative">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg">
                      {step.number}
                    </div>
                  </div>
                  <div className="w-16 h-16 mx-auto mt-4 mb-4 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Features Section
function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: "جدولة ذكية",
      description: "خوارزميات ذكاء اصطناعي للتنبؤ بمدة المواعيد وتحسين الجدولة تلقائياً",
      color: "primary",
    },
    {
      icon: Clock,
      title: "تقليل وقت الانتظار",
      description: "تقليل وقت انتظار المرضى بنسبة تصل إلى 60% من خلال الجدولة الدقيقة",
      color: "accent",
    },
    {
      icon: Bell,
      title: "إشعارات SMS",
      description: "نظام تنبيهات ذكي يرسل تأكيدات وتذكيرات تلقائية للمرضى",
      color: "chart-1",
    },
    {
      icon: BarChart3,
      title: "لوحة تحكم للإدارة",
      description: "واجهة متكاملة لمتابعة الأداء واتخاذ القرارات المبنية على البيانات",
      color: "chart-2",
    },
    {
      icon: Database,
      title: "ربط مع نظام HIS",
      description: "تكامل سلس مع أنظمة المعلومات الصحية الموجودة في المستشفيات",
      color: "chart-3",
    },
    {
      icon: Monitor,
      title: "شاشات عرض ذكية",
      description: "شاشات داخل المستشفى تعرض حالة المواعيد وعدد المنتظرين بشكل لحظي",
      color: "chart-4",
    },
  ];

  return (
    <section id="features" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30 bg-primary/5">
            المميزات
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">مميزات النظام</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            تقنيات متقدمة تجعل من نظام أفق الخيار الأمثل للرعاية الصحية الذكية
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="scroll-animate"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card className="h-full card-hover border-0 glass-card">
                <CardHeader>
                  <div className={`w-14 h-14 bg-${feature.color}/10 rounded-xl flex items-center justify-center mb-4`}>
                    <feature.icon className={`w-7 h-7 text-${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Dashboard Preview Section
function DashboardSection() {
  return (
    <section id="dashboard" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30 bg-primary/5">
            معاينة
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">لوحة التحكم</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            واجهة متكاملة لمراقبة وتحليل أداء النظام بشكل لحظي
          </p>
        </div>

        <div className="scroll-animate">
          <div className="glass-card rounded-3xl p-6 md:p-8 shadow-2xl">
            {/* Dashboard Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h3 className="text-2xl font-bold">لوحة المتابعة</h3>
                <p className="text-muted-foreground">آخر تحديث: اليوم، 10:30 صباحاً</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">اليوم</Button>
                <Button variant="ghost" size="sm">الأسبوع</Button>
                <Button variant="ghost" size="sm">الشهر</Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card className="border-0 bg-gradient-to-br from-primary/10 to-primary/5">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">عدد المرضى اليوم</p>
                      <p className="text-3xl font-bold text-primary">147</p>
                      <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3" />
                        +12% من أمس
                      </p>
                    </div>
                    <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center">
                      <Users className="w-7 h-7 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-gradient-to-br from-accent/10 to-accent/5">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">متوسط وقت الانتظار</p>
                      <p className="text-3xl font-bold text-accent">12 د</p>
                      <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3" />
                        -8 دقائق
                      </p>
                    </div>
                    <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center">
                      <Clock className="w-7 h-7 text-accent" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-gradient-to-br from-chart-1/10 to-chart-1/5">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">نسبة الحضور</p>
                      <p className="text-3xl font-bold text-chart-1">94%</p>
                      <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3" />
                        +5% هذا الأسبوع
                      </p>
                    </div>
                    <div className="w-14 h-14 bg-chart-1/20 rounded-2xl flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-chart-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="border-0 bg-background/50">
                <CardHeader>
                  <CardTitle className="text-lg">توزيع المواعيد حسب التخصص</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "طب عام", value: 35, color: "bg-primary" },
                      { name: "طب الأطفال", value: 25, color: "bg-accent" },
                      { name: "طب القلب", value: 20, color: "bg-chart-1" },
                      { name: "طب الأسنان", value: 15, color: "bg-chart-2" },
                      { name: "أخرى", value: 5, color: "bg-chart-3" },
                    ].map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{item.name}</span>
                          <span className="font-medium">{item.value}%</span>
                        </div>
                        <Progress value={item.value} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-background/50">
                <CardHeader>
                  <CardTitle className="text-lg">أداء النظام الأسبوعي</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end justify-between h-40 gap-2">
                    {["س", "ح", "ن", "ث", "ر", "خ", "ج"].map((day, index) => {
                      const heights = [65, 80, 45, 90, 75, 85, 70];
                      return (
                        <div key={index} className="flex flex-col items-center gap-2 flex-1">
                          <div
                            className="w-full gradient-primary rounded-t-lg transition-all duration-300 hover:opacity-80"
                            style={{ height: `${heights[index]}%` }}
                          />
                          <span className="text-xs text-muted-foreground">{day}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Project Plan Section
function ProjectPlanSection() {
  const phases = [
    { name: "التخطيط", weeks: "1-3", progress: 100, color: "bg-primary" },
    { name: "التحليل", weeks: "4-5", progress: 100, color: "bg-accent" },
    { name: "التصميم", weeks: "6-8", progress: 85, color: "bg-chart-1" },
    { name: "التطوير", weeks: "9-13", progress: 40, color: "bg-chart-2" },
    { name: "الاختبار", weeks: "14-15", progress: 0, color: "bg-chart-3" },
    { name: "الإطلاق", weeks: "16", progress: 0, color: "bg-chart-4" },
  ];

  return (
    <section id="project-plan" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30 bg-primary/5">
            الجدول الزمني
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">خطة المشروع</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            خطة تنفيذ شاملة على مدار 16 أسبوع
          </p>
        </div>

        <div className="scroll-animate">
          <div className="glass-card rounded-3xl p-6 md:p-8">
            {/* Timeline Header */}
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-semibold">Gantt Chart - 16 أسبوع</h3>
              <Badge variant="outline" className="text-sm">
                <Clock className="w-4 h-4 ml-2" />
                الأسبوع 10 من 16
              </Badge>
            </div>

            {/* Gantt Chart */}
            <div className="space-y-4">
              {phases.map((phase, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${phase.color}`} />
                      <span className="font-medium">{phase.name}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>الأسبوع {phase.weeks}</span>
                      <span>{phase.progress}%</span>
                    </div>
                  </div>
                  <div className="h-4 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${phase.color} transition-all duration-500 rounded-full`}
                      style={{ width: `${phase.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-sm text-muted-foreground">مكتمل</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-2" />
                <span className="text-sm text-muted-foreground">قيد التنفيذ</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-3" />
                <span className="text-sm text-muted-foreground">مخطط</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// KPIs Section
function KPIsSection() {
  const kpis = [
    {
      title: "وقت الانتظار",
      target: "< 15 دقيقة",
      current: "12 دقيقة",
      progress: 80,
      icon: Clock,
      color: "primary",
    },
    {
      title: "رضا المرضى",
      target: "> 90%",
      current: "94%",
      progress: 94,
      icon: Heart,
      color: "accent",
    },
    {
      title: "تقليل No-show",
      target: "70%",
      current: "65%",
      progress: 93,
      icon: CheckCircle2,
      color: "chart-1",
    },
    {
      title: "دقة التنبؤ",
      target: "> 85%",
      current: "91%",
      progress: 91,
      icon: Target,
      color: "chart-2",
    },
  ];

  return (
    <section id="kpis" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30 bg-primary/5">
            القياس
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">مؤشرات الأداء</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            مقاييس رئيسية لتقييم نجاح النظام وتحقيق أهدافه
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map((kpi, index) => (
            <div
              key={index}
              className="scroll-animate"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card className="h-full card-hover border-0 glass-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-${kpi.color}/10 rounded-xl flex items-center justify-center`}>
                      <kpi.icon className={`w-6 h-6 text-${kpi.color}`} />
                    </div>
                    <Badge variant="outline" className="text-xs">
                      الهدف: {kpi.target}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{kpi.title}</h3>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-3xl font-bold">{kpi.current}</span>
                  </div>
                  <Progress value={kpi.progress} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    نسبة تحقيق الهدف: {kpi.progress}%
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Budget Section
function BudgetSection() {
  const budgetItems = [
    {
      category: "التطوير",
      amount: "120,000",
      icon: Settings,
      color: "primary",
      description: "تطوير البرمجيات والذكاء الاصطناعي",
    },
    {
      category: "البنية التحتية",
      amount: "45,000",
      icon: Database,
      color: "accent",
      description: "السيرفرات والأجهزة والتجهيزات",
    },
    {
      category: "التدريب والتسويق",
      amount: "25,000",
      icon: Award,
      color: "chart-1",
      description: "تدريب الكوادر وحملات التوعية",
    },
  ];

  const total = 190000;

  return (
    <section id="budget" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30 bg-primary/5">
            التمويل
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">الميزانية</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            توزيع الميزانية على مجالات المشروع المختلفة
          </p>
        </div>

        <div className="scroll-animate">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {budgetItems.map((item, index) => (
              <Card
                key={index}
                className="card-hover border-0 glass-card overflow-hidden"
              >
                <div className={`h-2 bg-${item.color}`} />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-${item.color}/10 rounded-xl flex items-center justify-center`}>
                      <item.icon className={`w-6 h-6 text-${item.color}`} />
                    </div>
                    <Badge variant="outline" className="text-sm">
                      {Math.round((parseInt(item.amount.replace(/,/g, "")) / total) * 100)}%
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{item.category}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                  <p className="text-2xl font-bold text-primary">{item.amount} ريال</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Total Card */}
          <div className="glass-card rounded-2xl p-6 md:p-8 text-center">
            <p className="text-muted-foreground mb-2">إجمالي الميزانية</p>
            <p className="text-4xl md:text-5xl font-bold gradient-primary bg-clip-text text-transparent">
              190,000 ريال
            </p>
            <div className="flex justify-center gap-8 mt-6 text-sm text-muted-foreground">
              <div>
                <span className="font-medium text-foreground">63%</span> تطوير
              </div>
              <div>
                <span className="font-medium text-foreground">24%</span> بنية تحتية
              </div>
              <div>
                <span className="font-medium text-foreground">13%</span> تدريب وتسويق
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Risks Section
function RisksSection() {
  const risks = [
    {
      risk: "توقف النظام",
      impact: "عالي",
      solution: "سيرفر احتياطي + نظام استرداد سريع",
      icon: AlertTriangle,
      color: "destructive",
    },
    {
      risk: "صعوبة الاستخدام",
      impact: "متوسط",
      solution: "أكشاك مساعدة + دعم فني متواصل",
      icon: Users,
      color: "chart-1",
    },
    {
      risk: "مقاومة الموظفين",
      impact: "متوسط",
      solution: "برامج تدريبية + نظام حوافز",
      icon: UserCheck,
      color: "chart-2",
    },
  ];

  return (
    <section id="risks" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30 bg-primary/5">
            إدارة المخاطر
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">المخاطر والحلول</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            تحليل المخاطر المحتملة ووضع استراتيجيات للتعامل معها
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {risks.map((item, index) => (
            <div
              key={index}
              className="scroll-animate"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card className="h-full card-hover border-0 glass-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-${item.color}/10 rounded-xl flex items-center justify-center`}>
                      <item.icon className={`w-6 h-6 text-${item.color}`} />
                    </div>
                    <Badge
                      variant={item.impact === "عالي" ? "destructive" : "outline"}
                      className="text-xs"
                    >
                      تأثير {item.impact}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.risk}</h3>
                  <div className="flex items-start gap-2 p-3 bg-accent/10 rounded-lg">
                    <Shield className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">{item.solution}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Team Section
function TeamSection() {
  const team = [
    { name: "عبدالله خالد أبو طالب", id: "251001594", role: "قائد الفريق" },
    { name: "شوق محمد الحربي", id: "251000302", role: "عضو فريق" },
    { name: "إيناس عبدالرحمن الحربي", id: "251000311", role: "عضو فريق" },
    { name: "إيلان سالم القحطاني", id: "251001511", role: "عضو فريق" },
    { name: "شاكر سعد الغامدي", id: "251001611", role: "عضو فريق" },
    { name: "منال حسن العريفي", id: "251000692", role: "عضو فريق" },
    { name: "فاطمة أحمد الشهري", id: "251004025", role: "عضو فريق" },
    { name: "سالم عوض الصيعري", id: "251001432", role: "عضو فريق" },
    { name: "رحمة مسلم الحويطي", id: "251003738", role: "عضو فريق" },
  ];

  const supervisor = { name: "د. تركي سعيد القحطاني", role: "المشرف الأكاديمي" };

  return (
    <section id="team" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30 bg-primary/5">
            الفريق
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">فريق العمل</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            فريق متكامل من المتخصصين لتنفيذ المشروع
          </p>
        </div>

        {/* Supervisor */}
        <div className="scroll-animate mb-12">
          <div className="glass-card rounded-2xl p-6 max-w-md mx-auto text-center card-hover">
            <div className="w-20 h-20 mx-auto mb-4 gradient-primary rounded-full flex items-center justify-center">
              <Award className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-1">{supervisor.name}</h3>
            <p className="text-primary font-medium">{supervisor.role}</p>
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {team.map((member, index) => (
            <div
              key={index}
              className="scroll-animate"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <Card className="text-center card-hover border-0 glass-card h-full">
                <CardContent className="p-4">
                  <div className={`w-14 h-14 mx-auto mb-3 ${index === 0 ? 'gradient-primary' : 'bg-primary/10'} rounded-full flex items-center justify-center`}>
                    <Users className={`w-7 h-7 ${index === 0 ? 'text-white' : 'text-primary'}`} />
                  </div>
                  <h4 className="font-semibold text-sm mb-1 leading-tight">{member.name}</h4>
                  <p className="text-xs text-muted-foreground mb-2">{member.id}</p>
                  <Badge variant={index === 0 ? "default" : "outline"} className="text-xs">
                    {member.role}
                  </Badge>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// References Section
function ReferencesSection() {
  const references = [
    {
      title: "PMBOK Guide 7th Edition",
      description: "دليل إدارة المشاريع الاحترافية",
      icon: FileText,
    },
    {
      title: "وزارة الصحة – التحول الرقمي 2030",
      description: "رؤية المملكة للتحول الرقمي في القطاع الصحي",
      icon: Building2,
    },
    {
      title: "HIMSS Framework",
      description: "إطار عمل نضج المعلومات الصحية",
      icon: Activity,
    },
    {
      title: "منظمة الصحة العالمية 2025",
      description: "إرشادات الصحة الرقمية العالمية",
      icon: Heart,
    },
  ];

  return (
    <section id="references" className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 scroll-animate">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30 bg-primary/5">
            المصادر
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">المراجع</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            المراجع والمصادر المستخدمة في إعداد المشروع
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {references.map((ref, index) => (
            <div
              key={index}
              className="scroll-animate"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card className="h-full card-hover border-0 glass-card">
                <CardContent className="p-6">
                  <div className="w-12 h-12 mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                    <ref.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-base mb-2 leading-tight">{ref.title}</h3>
                  <p className="text-sm text-muted-foreground">{ref.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">نظام أفق</h3>
                <p className="text-xs text-muted-foreground">Smart Scheduling System</p>
              </div>
            </div>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              منصة رقمية ذكية تعتمد على الذكاء الاصطناعي لتحسين حجز المواعيد الطبية، 
              تقليل وقت الانتظار ومنع التكدس داخل المستشفيات.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#home" className="hover:text-primary transition-colors">الرئيسية</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">عن المشروع</a></li>
              <li><a href="#features" className="hover:text-primary transition-colors">المميزات</a></li>
              <li><a href="#team" className="hover:text-primary transition-colors">الفريق</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">تواصل معنا</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                info@ofoq-health.sa
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                +966 12 345 6789
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                المملكة العربية السعودية
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 نظام أفق للجدولة الذكية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}

// Loading Component
function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
      <div className="text-center">
        <div className="w-20 h-20 mx-auto mb-6 gradient-primary rounded-2xl flex items-center justify-center animate-pulse-glow">
          <Activity className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-2xl font-bold mb-2">نظام أفق</h2>
        <p className="text-muted-foreground mb-6">جاري التحميل...</p>
        <div className="loading-spinner mx-auto" />
      </div>
    </div>
  );
}

// PlayCircle icon (missing import)
function PlayCircle({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" />
    </svg>
  );
}

// Main Page Component
export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".scroll-animate").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [loading]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <main className="min-h-screen">
      <Navigation onBookingClick={() => setIsBookingOpen(true)} />
      <HeroSection onBookingClick={() => setIsBookingOpen(true)} onVideoClick={() => setIsVideoOpen(true)} />
      <AboutSection />
      <HowItWorksSection />
      <FeaturesSection />
      <DashboardSection />
      <ProjectPlanSection />
      <KPIsSection />
      <BudgetSection />
      <RisksSection />
      <TeamSection />
      <ReferencesSection />
      <Footer />
      <BookingModal open={isBookingOpen} onOpenChange={setIsBookingOpen} />
      <VideoModal open={isVideoOpen} onOpenChange={setIsVideoOpen} />
    </main>
  );
}
