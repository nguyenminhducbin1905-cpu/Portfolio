import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Bot,
  Briefcase,
  Check,
  ClipboardCheck,
  Clock,
  Copy,
  Globe,
  GraduationCap,
  HeartHandshake,
  Loader2,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Moon,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Công việc ứng tuyển', href: '#role' },
  { label: 'Kỹ năng', href: '#skills' },
  { label: 'Kinh nghiệm', href: '#experience' },
  { label: 'Liên hệ', href: '#contact' },
];

const RESPONSIBILITIES = [
  {
    icon: MessageSquare,
    title: 'Hỗ trợ & Quản lý cộng đồng',
    description:
      'Trực các kênh mạng xã hội (Telegram, Discord, X/Twitter, Facebook), giải đáp thắc mắc kịp thời và kiểm duyệt nội dung cộng đồng.',
    tags: ['Telegram', 'Discord', 'X / Twitter', 'Facebook'],
  },
  {
    icon: ClipboardCheck,
    title: 'Báo cáo & Bàn giao ca trực',
    description:
      'Tổng hợp, ghi nhận số liệu tương tác/vận hành chính xác và bàn giao ca trực minh bạch.',
    tags: ['Tracking số liệu', 'Checklist ca trực', 'Bàn giao rõ ràng'],
  },
  {
    icon: Activity,
    title: 'Giám sát hệ thống & Xử lý sự cố',
    description:
      'Theo dõi trạng thái hoạt động của hệ thống/nền tảng, phát hiện sớm và báo cáo sự cố kịp thời cho đội ngũ kỹ thuật.',
    tags: ['Monitoring', 'Phát hiện sớm', 'Report kỹ thuật'],
  },
];

const SKILLS = [
  {
    icon: TrendingUp,
    title: 'Kiến thức Tài chính & Crypto',
    description:
      'Nắm bắt nhanh tin tức tài chính, kinh tế vĩ mô và xu hướng thị trường Blockchain.',
    badge: 'Nền tảng cốt lõi',
  },
  {
    icon: Bot,
    title: 'Ứng dụng AI cơ bản',
    description:
      'Sử dụng thành thạo các công cụ AI để hỗ trợ tổng hợp thông tin, soạn thảo nội dung và tối ưu hiệu suất trực ca.',
    badge: 'Tối ưu hiệu suất',
  },
  {
    icon: Globe,
    title: 'Tiếng Anh giao tiếp cơ bản',
    description:
      'Đọc hiểu thuật ngữ chuyên ngành Crypto/IT và giao tiếp hỗ trợ người dùng cơ bản.',
    badge: 'Crypto / IT Terms',
  },
  {
    icon: HeartHandshake,
    title: 'Kỹ năng mềm & Giao tiếp',
    description:
      'Tư vấn khách hàng, xử lý tình huống linh hoạt và làm việc nhóm.',
    badge: 'Phối hợp & CSKH',
  },
];

const EXPERIENCES = [
  {
    role: 'Livestream Host / Vận hành phiên live',
    organization: 'Hoạt động cộng đồng & Phát sóng trực tiếp',
    period: 'Tháng 02/2026 – Tháng 04/2026',
    description:
      'Tương tác trực tiếp, giữ nhịp cộng đồng và xử lý tình huống theo thời gian thực.',
    current: true,
  },
  {
    role: 'Freelancer (Đa ngành nghề)',
    organization: 'Dự án tự do',
    period: 'Dự án tự do',
    description:
      'Chủ động quản lý thời gian, làm việc linh hoạt nhiều đầu việc khác nhau và đảm bảo đúng tiến độ.',
    current: false,
  },
  {
    role: 'Nhân viên Kinh doanh (Sale Fitness)',
    organization: 'KingFitness - EMS Fitness',
    period: 'Tháng 03/2024 – Tháng 11/2024',
    description:
      'Tư vấn trực tiếp, chăm sóc khách hàng và rèn luyện kỹ năng giao tiếp, thuyết phục.',
    current: false,
  },
];

const EMAIL_ADDRESS = 'bilnxmachievie@gmail.com';
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '30c44b36-eef5-46d2-b6fc-7749b5928aa9';

function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('portfolio-theme') === 'dark';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [darkMode]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL_ADDRESS;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    if (WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setSubmitError(
        'Chưa cấu hình Web3Forms Access Key. Vui lòng lấy key miễn phí tại web3forms.com cho email bilnxmachievie@gmail.com và dán vào VITE_WEB3FORMS_ACCESS_KEY hoặc src/App.jsx.',
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `[Portfolio] Tin nhắn mới từ ${formData.name.trim()}`,
          from_name: 'Portfolio Nguyễn Minh Đức',
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          botcheck: formData.botcheck,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '', botcheck: false });
      } else {
        setSubmitError(result.message || 'Không thể gửi tin nhắn. Vui lòng thử lại sau.');
      }
    } catch {
      setSubmitError(
        'Lỗi kết nối mạng khi gửi tin nhắn. Vui lòng thử lại hoặc gửi trực tiếp tới bilnxmachievie@gmail.com.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 selection:bg-blue-100 selection:text-blue-900 dark:bg-slate-950 dark:text-slate-100 dark:selection:bg-blue-900/50 dark:selection:text-blue-100">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-slate-900 transition-colors hover:text-blue-600 dark:text-slate-50 dark:hover:text-blue-400"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white shadow-sm">
              Đ
            </span>
            <span>Nguyễn Minh Đức</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Điều hướng chính">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:bg-slate-800 dark:hover:text-blue-400"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Mở menu điều hướng"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950">
            <nav className="flex flex-col gap-1" aria-label="Menu di động">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-blue-400"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="hero"
          className="mx-auto max-w-5xl px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8"
        >
          <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
            {/* Left Content */}
            <div className="order-2 md:order-1 md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/60 dark:text-blue-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Operation CTV Blockchain</span>
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] dark:text-slate-50">
                Xin chào, tôi là{' '}
                <span className="text-blue-600 dark:text-blue-400">Nguyễn Minh Đức</span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                Sinh viên năm 4 ngành Công nghệ Thông tin (ĐH Tài nguyên và Môi trường Hà Nội).
                Có kiến thức nền tảng vững vàng về thị trường Crypto, tài chính và kinh tế, sẵn
                sàng đồng hành hỗ trợ vận hành và phát triển cộng đồng Blockchain.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#role"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus:ring-offset-slate-950"
                >
                  <span>Xem năng lực ứng tuyển</span>
                  <ArrowDown className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-blue-300 hover:bg-slate-50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-700 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                >
                  <span>Liên hệ ngay</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Portrait */}
            <div className="order-1 flex justify-center md:order-2 md:col-span-5 md:justify-end">
              <div className="relative w-64 sm:w-72 md:w-full md:max-w-[320px]">
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-100 via-slate-100 to-blue-50 opacity-80 blur-xl dark:from-blue-950/60 dark:via-slate-900 dark:to-blue-900/30" />
                <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-100 p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <img
                    src="/avatar.jpg"
                    alt="Chân dung Nguyễn Minh Đức"
                    className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Me */}
        <section
          id="about"
          className="border-t border-slate-100 bg-slate-50/60 py-20 dark:border-slate-900 dark:bg-slate-900/30"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Giới thiệu"
              title="Tổng quan bản thân"
            />

            <div className="grid gap-6 md:grid-cols-12">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 md:col-span-7 dark:border-slate-800 dark:bg-slate-900/80">
                <p className="text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
                  Sinh sống tại Hà Nội, hiện đang là sinh viên năm 4 CNTT (TNMT). Kết hợp tư duy
                  công nghệ với sự nhạy bén trong lĩnh vực tài chính - kinh tế và thị trường tiền
                  mã hóa (Crypto).
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 md:col-span-5 md:grid-cols-1">
                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/80">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Học vấn
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Sinh viên năm 4 CNTT — ĐH Tài nguyên và Môi trường Hà Nội
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/80">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Khu vực
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Hà Nội, Việt Nam
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Target Role & Responsibilities */}
        <section id="role" className="py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Công việc ứng tuyển"
              title="Cộng tác viên Vận hành (Operation CTV Blockchain)"
              subtitle="Những đầu việc trọng tâm tôi có thể đảm nhận ngay để giữ nhịp vận hành ổn định và hỗ trợ cộng đồng hiệu quả."
            />

            <div className="grid gap-6 md:grid-cols-3">
              {RESPONSIBILITIES.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-700"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-950/70 dark:text-blue-400 dark:group-hover:bg-blue-500 dark:group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-slate-50">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="border-t border-slate-100 bg-slate-50/60 py-20 dark:border-slate-900 dark:bg-slate-900/30"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Kỹ năng"
              title="Nền tảng kiến thức & Kỹ năng hỗ trợ vận hành"
              subtitle="Kết hợp kiến thức thị trường Crypto, công cụ AI và khả năng giao tiếp thực tế."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {SKILLS.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.title}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-blue-800"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                          {skill.title}
                        </h3>
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                          {skill.badge}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Work Experience & Availability */}
        <section id="experience" className="py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Kinh nghiệm"
              title="Kinh nghiệm làm việc & Sẵn sàng nhận ca"
            />

            {/* Highlighted Availability Banner */}
            <div className="mb-10 flex flex-col justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-5 sm:flex-row sm:items-center sm:px-6 dark:border-blue-900/70 dark:bg-blue-950/40">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white dark:bg-blue-500">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                    Trạng thái sẵn sàng
                  </p>
                  <p className="text-base font-semibold text-slate-900 dark:text-slate-50">
                    Sẵn sàng làm việc linh hoạt theo ca (Operation CTV).
                  </p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-700 shadow-xs ring-1 ring-emerald-200 dark:bg-slate-900 dark:text-emerald-400 dark:ring-emerald-900">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Open to Shift Work
              </span>
            </div>

            {/* Timeline */}
            <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
              {EXPERIENCES.map((exp) => (
                <div key={exp.role} className="relative">
                  <span
                    className={`absolute -left-6 top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-white dark:ring-slate-950 ${
                      exp.current
                        ? 'bg-blue-600 dark:bg-blue-400'
                        : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  />

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-800">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div>
                        <h3 className="text-base font-semibold text-slate-900 sm:text-lg dark:text-slate-50">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400">
                          <Briefcase className="h-3.5 w-3.5 shrink-0" />
                          <span>{exp.organization}</span>
                        </p>
                      </div>

                      <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {exp.period}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="border-t border-slate-100 bg-slate-50/60 py-20 dark:border-slate-900 dark:bg-slate-900/30"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Liên hệ"
              title="Kết nối trao đổi công việc"
              subtitle="Anh/chị có thể sao chép email trực tiếp hoặc gửi lời nhắn nhanh qua biểu mẫu bên dưới."
            />

            <div className="grid gap-8 lg:grid-cols-12">
              {/* Contact Info */}
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${EMAIL_ADDRESS}`}
                        className="text-sm font-semibold text-slate-900 hover:text-blue-600 sm:text-base dark:text-slate-100 dark:hover:text-blue-400"
                      >
                        {EMAIL_ADDRESS}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-600 dark:hover:bg-slate-800/80 dark:hover:text-blue-400"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-700 dark:text-emerald-400">
                          Đã sao chép Email!
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Sao chép Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Địa điểm
                      </p>
                      <p className="text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
                        Hà Nội, Việt Nam
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                    <span>Ưu tiên phản hồi nhanh trong ngày qua Email.</span>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/80">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-50">
                      Gửi tin nhắn thành công!
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
                      Cảm ơn bạn đã liên hệ. Tôi sẽ kiểm tra thông tin và phản hồi lại qua email
                      trong thời gian sớm nhất.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-blue-600 dark:hover:text-blue-400"
                    >
                      Gửi thêm lời nhắn khác
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="checkbox"
                      name="botcheck"
                      checked={formData.botcheck}
                      onChange={(e) => setFormData({ ...formData, botcheck: e.target.checked })}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Tên của bạn / Tên công ty
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        disabled={isSubmitting}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ví dụ: Anh Minh - HR / Team Operation"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-blue-400 dark:focus:bg-slate-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Email liên hệ
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        disabled={isSubmitting}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-blue-400 dark:focus:bg-slate-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Nội dung lời nhắn
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        disabled={isSubmitting}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Trao đổi về vị trí Operation CTV Blockchain, khung ca trực hoặc lịch phỏng vấn..."
                        className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-blue-400 dark:focus:bg-slate-900"
                      />
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                      >
                        {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus:ring-offset-slate-900"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Đang gửi tin nhắn...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Gửi tin nhắn</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 lg:px-8">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © 2026 Nguyễn Minh Đức. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              Operation CTV Blockchain
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
