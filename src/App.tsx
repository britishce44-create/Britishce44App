import { useState, useEffect, FormEvent } from "react";
import {
  Database,
  Code,
  Terminal,
  FileCode,
  Settings,
  CheckCircle2,
  ArrowRight,
  Layout,
  Copy,
  Plus,
  Trash2,
  PlayCircle,
  ShieldCheck,
  BookOpen,
  Sparkles,
  Briefcase,
  ExternalLink,
  Laptop,
  Globe,
  Send,
  Users,
  CloudLightning,
  Smartphone,
  Download,
  Wifi,
  Battery,
  Lock,
  Mail,
  QrCode
} from "lucide-react";

import {
  initialCourses,
  initialServices,
  initialSchemas,
  sampleStaticHtml
} from "./data";
import {
  processHtmlToPhp,
  generateDatabaseFiles,
  toSnakeCase
} from "./utils";
import { DatabaseSchema, TableField, Course, Service } from "./types";
import NativeAppSimulator from "./components/NativeAppSimulator";

export default function App() {
  // Navigation tabs state
  const [activeTab, setActiveTab] = useState<"portal" | "html-transpile" | "db-constructor" | "deploy-guide" | "native-wrappers" | "global-collaboration">("portal");

  // Native wrappers simulation states
  const [downloadProgressApk, setDownloadProgressApk] = useState<number | null>(null);
  const [downloadProgressExe, setDownloadProgressExe] = useState<number | null>(null);
  const [apiEndpoint, setApiEndpoint] = useState("https://britishce4-online.epizy.com/api/login.php");

  // Mobile APK login states
  const [apkEmail, setApkEmail] = useState("");
  const [apkPassword, setApkPassword] = useState("");
  const [apkLoading, setApkLoading] = useState(false);
  const [apkLoggedIn, setApkLoggedIn] = useState(false);
  const [apkError, setApkError] = useState("");
  const [apkActiveTab, setApkActiveTab] = useState<"login" | "dashboard" | "lessons">("login");

  // Windows EXE login states
  const [exeEmail, setExeEmail] = useState("");
  const [exePassword, setExePassword] = useState("");
  const [exeLoading, setExeLoading] = useState(false);
  const [exeLoggedIn, setExeLoggedIn] = useState(false);
  const [exeError, setExeError] = useState("");
  const [exeDbConnected, setExeDbConnected] = useState(true);

  // Global Student collaboration classroom states
  const [selectedStudentCountry, setSelectedStudentCountry] = useState("United Kingdom");
  const [typedChatMessage, setTypedChatMessage] = useState("");
  const [chatMessages, setChatMessages] = useState<{
    id: string;
    studentName: string;
    country: string;
    flag: string;
    avatarBg: string;
    message: string;
    timestamp: string;
    isTeacher?: boolean;
  }[]>([
    {
      id: "m1",
      studentName: "Liam Smith",
      country: "United Kingdom",
      flag: "🇬🇧",
      avatarBg: "bg-indigo-600",
      message: "Hello Teacher! I have set up XAMPP locally in my offline path, but I am wondering how my fellow students from Canada can submit homework to my database.",
      timestamp: "07:22"
    },
    {
      id: "m2",
      studentName: "Instructor (Britishce44)",
      country: "United Kingdom",
      flag: "🏛️",
      avatarBg: "bg-gradient-to-tr from-amber-500 to-blue-600",
      message: "Excellent question Liam! If we run locally, other countries are blocked from connecting because your host IP is private. To enable global connections, we must publish the database and PHP templates to a public Cloud Web Server!",
      timestamp: "07:25",
      isTeacher: true
    },
    {
      id: "m3",
      studentName: "Amara Diallo",
      country: "Nigeria",
      flag: "🇳🇬",
      avatarBg: "bg-emerald-600",
      message: "Wow, greetings from Lagos! I can see the updates in real time on this public web server now. This cloud link is beautiful!",
      timestamp: "07:28"
    },
    {
      id: "m4",
      studentName: "Carlos Souza",
      country: "Brazil",
      flag: "🇧🇷",
      avatarBg: "bg-yellow-600",
      message: "Good day! I am testing the SQL database connection from Sao Paulo. The PDO connection works instantly on this cloud version!",
      timestamp: "07:29"
    }
  ]);

  // Dynamic Class presentation feed whiteboard
  const [activeLessonTitle] = useState("Introduction to Relational PHP Architectures");
  const [presentationSlide, setPresentationSlide] = useState(0);
  const slides = [
    {
      title: "Why Localhost is Private (Local Offline Path)",
      content: "When you run Apache on C:\\Users\\...\\ ready platform, your web server binds to IP 127.0.0.1 (localhost). Only devices connected to your physical home router can load it. No foreign packets from students in Nigeria, Brazil, or the US can bypass your computer's firewall.",
      bulletPoints: [
        "Local IP (127.0.0.1) is non-routable over public WAN gateways.",
        "Your home ISP blocks external incoming ports (Port 80 / 443) by default.",
        "XAMPP is designed for offline sandboxed development, not global networks."
      ],
      graphicsCode: "Local PC [C:\\Users\\...]  --(Blocked!)--✕-- Public Internet --✕-- Global Students"
    },
    {
      title: "Solution: Deploy to Free/Premium Web Hosting",
      content: "To let students connect and log in securely, you upload the converted PHP templates and schema.sql queries to any public host running Apache/MySQL or a server container in the cloud.",
      bulletPoints: [
        "Upload files using FTP / FileZilla or push code via Git.",
        "Your students receive a public web address (e.g. britishce44-online.com).",
        "The security headers (X-Frame, Session Guard, CSRF) protect against global hazards."
      ],
      graphicsCode: "Global Students ----> [Live Public URL (https://...)] ----> Shared MySQL Database"
    },
    {
      title: "Automated Deployment Hosting Checklist",
      content: "Here is a breakdown of simple, reliable public hosts to run the ported database schemas & dynamic header frameworks.",
      bulletPoints: [
        "Hostinger / Bluehost (Best value dynamic hosting, ~£1.99/mo, with built-in PHP panel)",
        "InfinityFree / 000webhost (100% Free PHP/MySQL hosting with public subdomains)",
        "Google Cloud Run / AWS Lightsail (Scale-up cloud containerized hosting with robust firewalls)"
      ],
      graphicsCode: "InfinityFree / Hostinger PHP Portal ----> Direct Global Collaboration Enabled!"
    }
  ];

  // Britishce44 Portal States
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [services, setServices] = useState<Service[]>(initialServices);
  const [courseSearch, setCourseSearch] = useState("");
  const [courseCategory, setCourseCategory] = useState<string>("All");
  const [enrollmentModal, setEnrollmentModal] = useState<{ isOpen: boolean; courseTitle: string; studentName: string; studentEmail: string } | null>(null);
  const [enrollments, setEnrollments] = useState<{ studentName: string; courseTitle: string; date: string }[]>([]);
  const [qrCopied, setQrCopied] = useState(false);

  // PHP Code transpilation states
  const [inputHtml, setInputHtml] = useState(sampleStaticHtml);
  const [phpOutputTab, setPhpOutputTab] = useState<"index" | "header" | "footer" | "action">("index");
  const [copiedFeedback, setCopiedFeedback] = useState<string | null>(null);

  // DB Schema states
  const [schemas, setSchemas] = useState<DatabaseSchema[]>(initialSchemas);
  const [selectedSchemaId, setSelectedSchemaId] = useState<string>("t1");
  const [newFieldName, setNewFieldName] = useState("");
  const [newFieldType, setNewFieldType] = useState<TableField["type"]>("VARCHAR");
  const [newFieldLength, setNewFieldLength] = useState("100");
  const [dbTabOutput, setDbTabOutput] = useState<"sql" | "config" | "api">("sql");

  // Local Path Configuration from User Request
  const localTargetDirectory = "C:\\Users\\briti\\Desktop\\Ready platform\\Britishce44-Online-Degital-Platform\\Britishce44-Online-Degital-Platform";

  // Transpile output calculations
  const [transpiledPhp, setTranspiledPhp] = useState({
    index: "",
    header: "",
    footer: "",
    actionPhp: ""
  });

  // Database output calculations
  const [databaseCodes, setDatabaseCodes] = useState({
    sql: "",
    configPhp: "",
    apiPhp: ""
  });

  // Real-time compilation effect
  useEffect(() => {
    const outputs = processHtmlToPhp(inputHtml);
    setTranspiledPhp(outputs);
  }, [inputHtml]);

  // Real-time schema change compiler effect
  useEffect(() => {
    const activeSchema = schemas.find(s => s.id === selectedSchemaId);
    if (activeSchema) {
      const dbCodes = generateDatabaseFiles(activeSchema);
      setDatabaseCodes(dbCodes);
    }
  }, [schemas, selectedSchemaId]);

  // Handle URL QR parameters on initialization
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hasEnroll = params.get("enroll") === "true";
    const pCourse = params.get("course");
    const pName = params.get("name");
    const pEmail = params.get("email");

    if (hasEnroll && pCourse) {
      const nameVal = pName ? decodeURIComponent(pName) : "Guest Applicant";
      const emailVal = pEmail ? decodeURIComponent(pEmail) : "scanned@britishce4.com";
      const courseTitleDec = decodeURIComponent(pCourse);

      const newEnrollment = {
        studentName: `${nameVal} (Via Mobile QR)`,
        courseTitle: courseTitleDec,
        date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " (Mobile QR Scan)"
      };

      setEnrollments(prev => {
        const isDuplicate = prev.some(e => e.studentName === newEnrollment.studentName && e.courseTitle === newEnrollment.courseTitle);
        if (isDuplicate) return prev;
        return [newEnrollment, ...prev];
      });

      alert(`🎉 Mobile QR Scan Successful!\n\nWelcome back, ${nameVal}!\nYou have been instantly enrolled in your coursework: "${courseTitleDec}".`);
      
      // Clean up parameters to prevent repeating alerts on page reloads
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const activeSchema = schemas.find(s => s.id === selectedSchemaId);

  // Send interactive simulated message as different global student roles
  const handleSendMessage = () => {
    if (!typedChatMessage.trim()) return;

    let flag = "🇬🇧";
    let name = "Anonymous Student";
    let avatarBg = "bg-purple-600";

    if (selectedStudentCountry === "United Kingdom") {
      name = "Liam Smith";
      flag = "🇬🇧";
      avatarBg = "bg-indigo-600";
    } else if (selectedStudentCountry === "Nigeria") {
      name = "Amara Diallo";
      flag = "🇳🇬";
      avatarBg = "bg-emerald-600";
    } else if (selectedStudentCountry === "Brazil") {
      name = "Carlos Souza";
      flag = "🇧🇷";
      avatarBg = "bg-yellow-600";
    } else if (selectedStudentCountry === "Canada") {
      name = "Chloe Tremblay";
      flag = "🇨🇦";
      avatarBg = "bg-rose-600";
    } else if (selectedStudentCountry === "United Arab Emirates") {
      name = "Aisha Al-Mansoor";
      flag = "🇦🇪";
      avatarBg = "bg-teal-600";
    } else if (selectedStudentCountry === "Instructor (Britishce44)") {
      name = "Instructor (Britishce44)";
      flag = "🏛️";
      avatarBg = "bg-gradient-to-tr from-amber-500 to-blue-600";
    }

    const isTeacher = selectedStudentCountry === "Instructor (Britishce44)";
    const newMsg = {
      id: "m_" + Date.now(),
      studentName: name,
      country: selectedStudentCountry,
      flag: flag,
      avatarBg: avatarBg,
      message: typedChatMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isTeacher: isTeacher
    };

    setChatMessages(prev => [...prev, newMsg]);
    setTypedChatMessage("");

    if (!isTeacher) {
      setTimeout(() => {
        setChatMessages(prev => [
          ...prev,
          {
            id: "m_reply_" + Date.now(),
            studentName: "Instructor (Britishce44)",
            country: "United Kingdom",
            flag: "🏛️",
            avatarBg: "bg-gradient-to-tr from-amber-500 to-blue-600",
            message: `Excellent input, ${name}! That is precisely why we deploy the transpiled PHP code from XAMPP onto a live cloud web host. Doing so gives your international students from ${selectedStudentCountry} a secure public URL to connect and interact directly with your database, just like this dynamic React-based portal is doing stream-side.`,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            isTeacher: true
          }
        ]);
      }, 1500);
    }
  };

  // Toast copier action
  const handleCopyCode = (text: string, identifier: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFeedback(identifier);
    setTimeout(() => setCopiedFeedback(null), 2500);
  };

  // Add field to dynamic database schema
  const handleAddField = () => {
    if (!newFieldName.trim()) return;
    const sanitizedName = toSnakeCase(newFieldName.trim());

    setSchemas(prev =>
      prev.map(schema => {
        if (schema.id === selectedSchemaId) {
          // Check for duplication
          if (schema.fields.some(f => f.name === sanitizedName)) {
            return schema;
          }
          return {
            ...schema,
            fields: [
              ...schema.fields,
              {
                name: sanitizedName,
                type: newFieldType,
                lengthOrValues: newFieldType === "VARCHAR" || newFieldType === "INT" ? newFieldLength : "",
                isPrimaryKey: false,
                isAutoIncrement: false,
                isNullable: true
              }
            ]
          };
        }
        return schema;
      })
    );
    setNewFieldName("");
  };

  // Remove field
  const handleRemoveField = (fieldName: string) => {
    setSchemas(prev =>
      prev.map(schema => {
        if (schema.id === selectedSchemaId) {
          return {
            ...schema,
            fields: schema.fields.filter(f => f.name !== fieldName)
          };
        }
        return schema;
      })
    );
  };

  // Create customized new table
  const handleCreateNewTable = () => {
    const tableName = prompt("Enter a name for your new relational table (e.g., student_applications):");
    if (!tableName) return;
    const sanitizedTableName = toSnakeCase(tableName);

    const newSchema: DatabaseSchema = {
      id: "t_" + Date.now(),
      tableName: sanitizedTableName,
      fields: [
        { name: "id", type: "INT", lengthOrValues: "11", isPrimaryKey: true, isAutoIncrement: true, isNullable: false },
        { name: "created_at", type: "TIMESTAMP", lengthOrValues: "CURRENT_TIMESTAMP", isPrimaryKey: false, isAutoIncrement: false, isNullable: false }
      ]
    };

    setSchemas(prev => [...prev, newSchema]);
    setSelectedSchemaId(newSchema.id);
  };

  // Delete current selected table
  const handleDeleteTable = (id: string) => {
    if (schemas.length <= 1) {
      alert("At least one target table must exist.");
      return;
    }
    const filtered = schemas.filter(s => s.id !== id);
    setSchemas(filtered);
    setSelectedSchemaId(filtered[0].id);
  };

  // Enroll dynamic user action
  const handleEnrollSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!enrollmentModal) return;
    const newEnrollment = {
      studentName: enrollmentModal.studentName,
      courseTitle: enrollmentModal.courseTitle,
      date: new Date().toLocaleDateString()
    };
    setEnrollments(prev => [newEnrollment, ...prev]);
    setEnrollmentModal(null);
  };

  // Filter courses
  const filteredCourses = courses.filter(c => {
    const matchesKeyword = c.title.toLowerCase().includes(courseSearch.toLowerCase()) ||
                          c.description.toLowerCase().includes(courseSearch.toLowerCase());
    const matchesCat = courseCategory === "All" || c.category === courseCategory;
    return matchesKeyword && matchesCat;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans flex flex-col justify-between">
      
      {/* Dynamic Global Top Header with Official Britishce44=Online Branding */}
      <header className="border-b-4 border-[#D4AF37] bg-[#002B49] sticky top-0 z-50 px-6 py-2.5 shadow-md text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white p-1 rounded-lg shadow-md shadow-black/15 flex items-center justify-center shrink-0 w-14 h-14 overflow-hidden border border-[#D4AF37]/50 relative">
              <img 
                src="/src/assets/images/britishce44_online_icon_1781339070211.jpg" 
                alt="Britishce44=Online Logo" 
                className="object-contain max-h-full max-w-full relative z-10 rounded-md" 
                referrerPolicy="no-referrer"
              />
              <BookOpen className="w-6 h-6 text-[#002B49] absolute inset-0 m-auto opacity-20" />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="font-serif font-extrabold text-xl md:text-2xl text-white tracking-tight flex items-center">
                  Britishce44<span className="text-[#D4AF37] font-sans">=</span>Online
                </span>
                <span className="bg-[#C8102E]/25 text-[#DBF1FF] font-mono text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-[#C8102E]/45">
                  Academic Platform
                </span>
              </div>
              <p className="text-[11px] text-slate-300 font-light tracking-wide">The First British Center for Languages, Professional Training &amp; Online Education</p>
            </div>
          </div>

          {/* Official Contact and Location Info in Page Margin */}
          <div className="flex items-center flex-wrap gap-4 md:gap-6 text-xs text-slate-300 w-full md:w-auto justify-between md:justify-end">
            <div className="hidden lg:block border-r border-slate-700/60 pr-4 text-left">
              <span className="text-[#D4AF37] font-semibold uppercase tracking-wider text-[10px] block">Global Registry Portal</span>
              <a href="https://britishce4.com" target="_blank" rel="noopener noreferrer" className="text-white font-mono hover:text-[#D4AF37] transition-all flex items-center gap-1 text-[11px]">
                britishce4.com <ExternalLink className="w-3 h-3 text-[#D4AF37]" />
              </a>
            </div>
            <div className="flex items-center gap-2 bg-[#002B49]/50 border border-slate-700/80 px-3 py-1.5 rounded text-white text-[11px]">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Centre Enrolment: Open</span>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 px-3 py-1.5 rounded text-[#D4AF37] text-xs font-mono font-bold">
              Tel: 00967 783226233
            </div>
          </div>
        </div>
      </header>

      {/* Hero Welcome banner with prestigious British academic aesthetic */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#002B49] via-[#0B2545] to-[#002B49] border-b border-[#D4AF37]/50 px-6 py-10 text-white shadow-inner">
        
        {/* Abstract Union Jack geometric feel */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8102E] rounded-full filter blur-3xl opacity-10 pointer-events-none transform translate-x-12 -translate-y-12"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37] rounded-full filter blur-3xl opacity-10 pointer-events-none transform -translate-x-12 translate-y-12"></div>

        <div className="relative max-w-7xl mx-auto z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-4 text-left">
              <div className="flex items-center gap-2 bg-[#C8102E]/20 text-[#D4AF37] px-3 py-1 rounded-full text-xs font-semibold w-max border border-[#C8102E]/40 font-display">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] " />
                <span>Academic Training &amp; Systems Management Integration</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-serif font-extrabold tracking-tight leading-tight text-white mb-2">
                Welcome to Britishce44<span className="text-[#D4AF37] font-sans">=</span>Online Training Centre
              </h1>
              <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-3xl">
                Combining prestigious <span className="text-[#D4AF37] font-semibold text-lg">UK English Education</span> milestones with advanced 
                <span className="text-sky-300 font-semibold font-mono"> Dynamic PHP Application Architectures</span>.
                Use this custom interactive workbench to simulate client registration portals, learn database integration methods, 
                and compile schema queries for your localized XAMPP environment.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <div className="flex items-center gap-2 bg-[#001729]/80 border border-slate-700/50 px-3.5 py-2 rounded-lg text-xs font-mono text-emerald-400 shadow-sm">
                  <span className="text-slate-500 font-sans font-bold select-none">WORKSTATION DIR:</span>
                  <span className="text-slate-200 select-all">{localTargetDirectory}</span>
                </div>
                <a 
                  href="https://britishce4.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#C8102E] hover:bg-[#A60C22] text-white font-semibold text-xs py-2 px-5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md shadow-brand-red/25 border border-[#C8102E]"
                >
                  <span>Visit britishce4.com live platform</span>
                  <ExternalLink className="w-3.5 h-3.5 text-white" />
                </a>
              </div>
            </div>

            <div className="bg-[#001F35]/70 backdrop-blur-md border border-[#D4AF37]/45 p-5 rounded-xl flex flex-col gap-3.5 text-slate-200 shadow-lg">
              <div className="text-xs font-bold font-display uppercase tracking-wider text-[#D4AF37] border-b border-[#D4AF37]/25 pb-2 text-left">
                Academic &amp; Server Verification
              </div>
              <ul className="text-xs space-y-2.5 text-slate-300 text-left">
                <li className="flex items-start gap-2">
                  <span className="text-[#D4AF37] mt-0.5">⭐</span> 
                  <span><b>Registered Brand</b>: Active Center Platform at britishce4.com</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">✓</span> 
                  <span><b>Local Directory Target</b>: Ready for PHP files export</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">✓</span> 
                  <span><b>PDO Layer Integrity</b>: Equipped with secure SQL parameterizing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">✓</span> 
                  <span><b>Database System</b>: Built-in local schemas structure</span>
                </li>
              </ul>
              <div className="text-[10px] text-slate-400 bg-slate-950/40 p-2 rounded border border-slate-800 text-center font-mono">
                Portal version synced with live server host
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Tab Switcher bar */}
      <section className="bg-white py-1 shadow-sm border-b border-slate-200 px-6 sticky top-[73px] md:top-[74px] z-40 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-start overflow-x-auto gap-1 no-scrollbar py-1">
          <button
            id="tab-portal"
            onClick={() => setActiveTab("portal")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs md:text-sm rounded-lg transition-all whitespace-nowrap ${
              activeTab === "portal"
                ? "bg-[#002B49] text-[#D4AF37] font-bold shadow-md"
                : "text-slate-600 hover:text-brand-blue hover:bg-slate-100 font-medium"
            }`}
          >
            <Layout className="w-4 h-4" />
            <span>1. Portal Home Mockup</span>
          </button>

          <button
            id="tab-html-transpile"
            onClick={() => setActiveTab("html-transpile")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs md:text-sm rounded-lg transition-all whitespace-nowrap ${
              activeTab === "html-transpile"
                ? "bg-[#002B49] text-[#D4AF37] font-bold shadow-md"
                : "text-slate-600 hover:text-brand-blue hover:bg-slate-100 font-medium"
            }`}
          >
            <Code className="w-4 h-4" />
            <span>2. HTML to PHP Template Converter</span>
          </button>

          <button
            id="tab-db-constructor"
            onClick={() => setActiveTab("db-constructor")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs md:text-sm rounded-lg transition-all whitespace-nowrap ${
              activeTab === "db-constructor"
                ? "bg-[#002B49] text-[#D4AF37] font-bold shadow-md"
                : "text-slate-600 hover:text-brand-blue hover:bg-slate-100 font-medium"
            }`}
          >
            <Database className="w-4 h-4" />
            <span>3. SQL Schema & PDO Constructor</span>
          </button>

          <button
            id="tab-deploy-guide"
            onClick={() => setActiveTab("deploy-guide")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs md:text-sm rounded-lg transition-all whitespace-nowrap ${
              activeTab === "deploy-guide"
                ? "bg-[#002B49] text-[#D4AF37] font-bold shadow-md"
                : "text-slate-600 hover:text-brand-blue hover:bg-slate-100 font-medium"
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>4. XAMPP Local Deployment Setup</span>
          </button>

          <button
            id="tab-native-wrappers"
            onClick={() => setActiveTab("native-wrappers")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs md:text-sm rounded-lg transition-all whitespace-nowrap ${
              activeTab === "native-wrappers"
                ? "bg-[#002B49] text-[#D4AF37] font-bold shadow-md"
                : "text-slate-600 hover:text-brand-blue hover:bg-slate-100 font-medium"
            }`}
          >
            <Laptop className="w-4 h-4 text-brand-red" />
            <span>5. Mobile APK &amp; Windows EXE Clients</span>
          </button>

          <button
            id="tab-global-collaboration"
            onClick={() => setActiveTab("global-collaboration")}
            className={`flex items-center gap-2.5 px-4 py-3 text-xs md:text-sm rounded-lg transition-all whitespace-nowrap ${
              activeTab === "global-collaboration"
                ? "bg-[#C8102E] text-white font-bold shadow-md"
                : "text-slate-600 hover:text-[#C8102E] hover:bg-slate-100 font-medium"
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>5. Global Collaboration Live Hub</span>
          </button>
        </div>
      </section>

      {/* Main Core Body Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-6 transition-all duration-300">
        
        {/* ======================================================== */}
        {/* ================= 1. PORTAL HUB OVERVIEW =============== */}
        {/* ======================================================== */}
        {activeTab === "portal" && (
          <div className="space-y-8 fade-in">
            {/* Visual Intro widget */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:border-[#002B49]/30 transition-all duration-300 shadow-sm text-left">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-brand-blue/10 text-brand-blue rounded-xl">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono tracking-wider bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200 text-slate-500 font-bold uppercase">CLASSROOM PORTAL</span>
                </div>
                <div>
                  <h3 className="text-lg font-serif font-extrabold text-brand-blue mb-1">E-Learning &amp; Academic Hub</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Simulate real-time student dashboards, dynamic learning tracks, and custom lesson workloads.</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:border-brand-red/30 transition-all duration-300 shadow-sm text-left">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-brand-red/10 text-brand-red rounded-xl">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono tracking-wider bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200 text-slate-500 font-bold uppercase">BUSINESS CAREERS</span>
                </div>
                <div>
                  <h3 className="text-lg font-serif font-extrabold text-brand-blue mb-1">Corporate &amp; Local Solutions</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Configure, request and schedule digital solutions, software translation suites, and server targets.</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:border-[#D4AF37]/30 transition-all duration-300 shadow-sm text-left">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-brand-blue/10 text-[#C8102E] rounded-xl">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono tracking-wider bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200 text-slate-500 font-bold uppercase">DATABASE HEALTH</span>
                </div>
                <div>
                  <h3 className="text-lg font-serif font-extrabold text-brand-blue mb-1">PDO Security Core</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Integrated sanitation utilities to guard classroom submissions and mock enrollment ledgers securely.</p>
                </div>
              </div>
            </div>

            {/* Courses Showcase Section */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-left">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-extrabold text-brand-blue flex items-center gap-2">
                    <span>🏛️ Premium Academic Programs &amp; Languages Library</span>
                  </h2>
                  <p className="text-xs text-slate-500">Search and test student application pipelines designed for Britishce4 enrollment routes</p>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={courseSearch}
                    onChange={(e) => setCourseSearch(e.target.value)}
                    placeholder="Search programs..."
                    className="bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2 text-slate-700 placeholder-slate-400 focus:outline-none focus:border-brand-blue w-full sm:w-48"
                  />
                  <select
                    value={courseCategory}
                    onChange={(e) => setCourseCategory(e.target.value)}
                    className="bg-slate-50 border border-slate-200 text-xs rounded-lg px-3 py-2 text-slate-700 focus:outline-none focus:border-brand-blue"
                  >
                    <option value="All">All Categories</option>
                    <option value="Development">Development</option>
                    <option value="Design">Design</option>
                    <option value="Security">Security</option>
                    <option value="Language">Languages &amp; IELTS</option>
                  </select>
                </div>
              </div>

              {/* Grid of Courses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredCourses.map(course => (
                  <div key={course.id} className="bg-slate-50 border border-slate-200 p-5 rounded-xl flex flex-col justify-between hover:border-brand-blue/40 hover:bg-white transition-all duration-300 shadow-xs">
                    <div className="text-left">
                      <div className="flex justify-between items-center gap-2 mb-2">
                        <span className="text-[10px] font-bold text-brand-blue bg-brand-blue/10 border border-brand-blue/15 px-2.5 py-0.5 rounded-full uppercase">
                          {course.category}
                        </span>
                        <span className="text-xs font-mono font-medium text-slate-400">
                          ⏱ {course.duration}
                        </span>
                      </div>
                      <h4 className="font-serif font-extrabold text-brand-blue text-base mb-1.5">{course.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">{course.description}</p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-200/60 pt-4 mt-2">
                      <span className="text-[11px] text-slate-500 font-medium">
                        <b>{course.lessons}</b> lessons • <span className="text-brand-red">{course.difficulty}</span>
                      </span>
                      <button
                        onClick={() => setEnrollmentModal({
                          isOpen: true,
                          courseTitle: course.title,
                          studentName: "",
                          studentEmail: ""
                        })}
                        className="bg-brand-blue hover:bg-[#001D33] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 shadow-sm"
                      >
                        Enroll Student
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                {filteredCourses.length === 0 && (
                  <div className="col-span-full py-12 text-center text-slate-500 text-xs">
                    No coursework listings found matching that query.
                  </div>
                )}
              </div>
            </div>

            {/* Services Portal Grid & Live Enrollments tracking */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Client Professional Services */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 lg:col-span-2">
                <div className="mb-5 border-b border-slate-150 pb-3">
                  <h3 className="text-lg font-serif font-extrabold text-brand-blue flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-brand-red" />
                    <span>💼 Professional Consultation &amp; Custom Integration</span>
                  </h3>
                  <p className="text-xs text-slate-500">Order secure deployment modifications for your localized offline britishce4 repository</p>
                </div>

                <div className="space-y-4">
                  {services.map(service => (
                    <div key={service.id} className="bg-slate-50 border border-slate-200 hover:border-brand-blue/30 p-4.5 rounded-xl flex flex-col md:flex-row justify-between gap-4 transition-all duration-300">
                      <div className="space-y-1.5 md:max-w-[70%] text-left">
                        <div className="flex items-center gap-2.5">
                          <h4 className="font-extrabold text-base text-brand-blue">{service.name}</h4>
                          <span className="text-[10px] font-mono font-bold text-brand-red bg-brand-red/15 px-2 py-0.5 rounded border border-brand-red/25">
                            ⏱ {service.deliveryTime}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{service.description}</p>
                        
                        <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1.5">
                          {service.features.map((feat, idx) => (
                            <span key={idx} className="text-[10px] text-slate-500 font-medium flex items-center gap-1">
                              <span className="text-emerald-600 text-[11px] font-bold">✔</span>
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex md:flex-col justify-between md:justify-center items-center md:items-end gap-2 border-t md:border-t-0 pt-3 md:pt-0 border-slate-200">
                        <span className="text-xl font-serif font-extrabold text-[#C8102E]">{service.price}</span>
                        <button
                          onClick={() => {
                            alert(`You selected the "${service.name}". This initiates our local workstation PHP model validation logic. We are redirecting you to Section 2 (Template Converter) to transform active files!`);
                            setActiveTab("html-transpile");
                          }}
                          className="bg-brand-blue hover:bg-[#001D33] text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-all self-stretch text-center shadow-sm"
                        >
                          Integrate PHP Code
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live submissions and enrollments ledger */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
                <div>
                  <div className="mb-4 border-b border-slate-100 pb-3">
                    <h3 className="text-lg font-serif font-extrabold text-brand-blue flex items-center gap-2">
                      <PlayCircle className="w-5 h-5 text-brand-red animate-pulse" />
                      <span>📊 Dynamic Registrations Ledger</span>
                    </h3>
                    <p className="text-xs text-slate-500">Real-time status of student enrollments tracked in memory</p>
                  </div>

                  <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                    {enrollments.map((item, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-200 p-3 rounded-lg flex items-start gap-2 text-xs">
                        <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                        <div className="text-left">
                          <p className="font-bold text-brand-blue">{item.studentName}</p>
                          <p className="text-[10px] text-slate-500 font-medium">{item.courseTitle}</p>
                          <span className="text-[9px] text-[#C8102E] block mt-1 font-mono">{item.date} • Session Captured</span>
                        </div>
                      </div>
                    ))}
                    {enrollments.length === 0 && (
                      <div className="text-center py-10 text-slate-400 text-xs leading-relaxed font-light">
                        No student applicants captured this session.<br />Click <strong>Enroll User</strong> above to register a live test candidate!
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-brand-blue/5 border border-brand-blue/20 rounded-xl p-4 text-xs text-slate-650 mt-4 text-left space-y-1.5">
                  <p className="font-extrabold flex items-center gap-1.5 text-brand-blue">
                    <ShieldCheck className="w-4 h-4 text-brand-red" />
                    <span>Secure MySQL Connection Active</span>
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    Once conversion is finalized and templates are deployed into your live server setup, student records are written using direct, sanitizing PHP 8.2 PDO layers.
                  </p>
                </div>
              </div>

            </div>

            {/* Modal for simulated Enrollment with elegant British Styling */}
            {enrollmentModal?.isOpen && (
              <div className="fixed inset-0 bg-brand-blue/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm transition-all">
                <div className="bg-white border-t-4 border-brand-red p-6 rounded-2xl w-full max-w-3xl shadow-2xl space-y-4 text-slate-800">
                  <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-[10px] bg-brand-blue/10 text-brand-blue font-bold tracking-wider px-2 py-0.5 rounded uppercase font-mono">Britishce4 Registration System</span>
                      <h3 className="text-xl font-serif font-extrabold text-brand-blue mt-1.5 font-sans">Enroll Student</h3>
                      <p className="text-xs text-slate-500 mt-1">Course: <b className="text-[#C8102E]">{enrollmentModal.courseTitle}</b></p>
                    </div>
                    <button 
                      onClick={() => setEnrollmentModal(null)}
                      className="text-slate-400 hover:text-slate-600 font-bold text-lg p-1"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                    {/* Left: Traditional Submission Form */}
                    <div className="md:col-span-6 space-y-4 text-left">
                      <span className="text-[10px] text-brand-red font-bold uppercase tracking-wider block font-mono">1. Registry Parameters (Form Entry)</span>
                      
                      <form onSubmit={handleEnrollSubmit} className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1">Student Full Name</label>
                          <input
                            type="text"
                            required
                            value={enrollmentModal.studentName}
                            onChange={(e) => setEnrollmentModal(prev => prev ? { ...prev, studentName: e.target.value } : null)}
                            placeholder="Johnathan Smith"
                            className="bg-slate-50 border border-slate-200 text-xs text-slate-850 rounded-lg px-3 py-2 w-full focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1">Preferred Student Email</label>
                          <input
                            type="email"
                            required
                            value={enrollmentModal.studentEmail}
                            onChange={(e) => setEnrollmentModal(prev => prev ? { ...prev, studentEmail: e.target.value } : null)}
                            placeholder="student@britishce4.com"
                            className="bg-slate-50 border border-slate-200 text-xs text-slate-850 rounded-lg px-3 py-2 w-full focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                          />
                        </div>

                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-150 text-[10.5px] text-slate-650 leading-normal font-light">
                          <p>
                            Submitting this form records this test candidate immediately in the session table records.
                          </p>
                        </div>

                        <div className="flex gap-2 pt-2 justify-end text-xs font-semibold">
                          <button
                            type="button"
                            onClick={() => setEnrollmentModal(null)}
                            className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2.5 rounded-lg transition-all"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="bg-brand-blue text-[#D4AF37] hover:bg-[#001D33] px-5 py-2.5 rounded-lg transition-all font-bold shadow-md shadow-brand-blue/15"
                          >
                            Submit Application
                          </button>
                        </div>
                      </form>
                    </div>

                    {/* Right: Dynamic QR Code Scanner View */}
                    <div className="md:col-span-6 bg-slate-50 border border-slate-150 p-4 rounded-2xl flex flex-col justify-between space-y-4 text-left">
                      <div>
                        <span className="text-[10px] bg-[#C8102E]/10 text-[#C8102E] font-bold tracking-wider px-2 py-0.5 rounded uppercase font-mono mb-1.5 inline-block">
                          📱 Mobile Scan Link
                        </span>
                        <h4 className="text-xs font-bold text-brand-blue flex items-center gap-1.5 font-sans">
                          <QrCode className="w-4 h-4 text-brand-red" />
                          <span>Scan to Enroll on Smartphone</span>
                        </h4>
                        <p className="text-[10.5px] text-slate-500 mt-1 leading-relaxed">
                          Scan this custom dynamic QR Code with your smartphone to immediately process this enrollment in a mobile browser.
                        </p>
                      </div>

                      {/* Display QR rendering */}
                      <div className="flex flex-col items-center justify-center py-1">
                        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center relative">
                          <img
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&color=002b49&bgcolor=ffffff&qzone=1&data=${encodeURIComponent(
                              `${window.location.origin}${window.location.pathname}?enroll=true&course=${encodeURIComponent(enrollmentModal.courseTitle)}&name=${encodeURIComponent(enrollmentModal.studentName || "Guest Student")}&email=${encodeURIComponent(enrollmentModal.studentEmail || "student@britishce4.com")}`
                            )}`}
                            alt="Scan Enrollment QR code"
                            className="w-[140px] h-[140px]"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-brand-blue/5 border border-dashed border-brand-blue/20 rounded-xl pointer-events-none"></div>
                        </div>
                        
                        <div className="flex items-center gap-1.5 mt-2.5 text-[10px] text-emerald-700 font-bold font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span>UPDATES LIVE WITH FIELDS</span>
                        </div>
                      </div>

                      {/* Share link input */}
                      <div className="space-y-1">
                        <label className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest font-mono">Shareable Enrollment Hyperlink</label>
                        <div className="flex bg-white border border-slate-200 rounded-md overflow-hidden shadow-sm">
                          <input
                            type="text"
                            readOnly
                            value={`${window.location.origin}${window.location.pathname}?enroll=true&course=${encodeURIComponent(enrollmentModal.courseTitle)}&name=${encodeURIComponent(enrollmentModal.studentName || "Guest Student")}&email=${encodeURIComponent(enrollmentModal.studentEmail || "student@britishce4.com")}`}
                            className="bg-slate-50/50 text-[10px] font-mono text-slate-600 px-2 py-1 flex-grow focus:outline-none select-all truncate"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const dynamicUrl = `${window.location.origin}${window.location.pathname}?enroll=true&course=${encodeURIComponent(enrollmentModal.courseTitle)}&name=${encodeURIComponent(enrollmentModal.studentName || "Guest Student")}&email=${encodeURIComponent(enrollmentModal.studentEmail || "student@britishce4.com")}`;
                              navigator.clipboard.writeText(dynamicUrl);
                              setQrCopied(true);
                              setTimeout(() => setQrCopied(false), 2000);
                            }}
                            className="bg-brand-blue hover:bg-[#001D33] text-white px-3 font-semibold text-[10px] transition-all flex items-center gap-1 shrink-0 cursor-pointer"
                          >
                            <Copy className="w-3 h-3 text-white" />
                            <span>{qrCopied ? "Copied!" : "Copy"}</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* ================= 2. HTML TRANSPILE MODULE ============== */}
        {/* ======================================================== */}
        {activeTab === "html-transpile" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 fade-in text-left">
            
            {/* Left Box: Raw Source File Input (e.g. paste from their real files in ready platform) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-brand-blue flex items-center gap-2">
                      <FileCode className="w-4 h-4 text-brand-red" />
                      <span>1. Paste your Index &lt;HTML&gt;</span>
                    </h3>
                    <p className="text-[11px] text-slate-500">Input standard static web app markup here</p>
                  </div>
                  <button
                    onClick={() => {
                      setInputHtml(sampleStaticHtml);
                      alert("Reset to default interactive template code.");
                    }}
                    className="text-[10px] text-brand-blue hover:bg-slate-100 font-bold border border-slate-200 px-2.5 py-1.5 rounded transition-all"
                  >
                    Load Sample Web Template
                  </button>
                </div>

                <div className="relative">
                  <textarea
                    value={inputHtml}
                    onChange={(e) => setInputHtml(e.target.value)}
                    placeholder="<!-- Paste your raw index.html code here -->"
                    className="bg-slate-50 font-mono text-xs text-slate-800 p-4 rounded-xl w-full h-[380px] focus:outline-none focus:ring-1 focus:ring-brand-blue select-text resize-none leading-relaxed border border-slate-200 shadow-inner"
                  />
                  <div className="absolute bottom-3 right-3 bg-white text-slate-500 text-[9px] font-mono px-2 py-1 rounded border border-slate-200">
                    HTML DETECTOR
                  </div>
                </div>

                <div className="bg-brand-blue/5 p-3.5 rounded-xl border border-brand-blue/15 text-xs text-slate-650 space-y-1">
                  <span className="text-brand-blue font-extrabold block">Transpilation Behavior:</span>
                  <p className="leading-relaxed">
                    The compiler isolates structural elements matching <code>&lt;header&gt;</code>, <code>&lt;footer&gt;</code>, and <code>action</code> endpoints to export self-contained PHP pages automatically.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Box: Dynamic Transpiled PHP Source System */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-150 pb-4 mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-brand-blue flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-[#C8102E]" />
                        <span>Transpiled Dynamic PHP Platform Outputs</span>
                      </h3>
                      <p className="text-[11px] text-slate-500">Separated blocks configured for servers execution</p>
                    </div>

                    {/* Copied alert */}
                    {copiedFeedback && (
                      <span className="text-xs text-emerald-700 bg-emerald-100 px-3 py-1 rounded border border-emerald-250 font-semibold shadow-sm animate-pulse">
                        ✓ Copied template!
                      </span>
                    )}
                  </div>

                  {/* PHP file-tree tab selector */}
                  <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-lg mb-4 text-xs font-mono">
                    <button
                      onClick={() => setPhpOutputTab("index")}
                      className={`flex-1 min-w-[70px] px-3 py-2 rounded-md font-bold transition-all text-center ${
                        phpOutputTab === "index"
                          ? "bg-[#002B49] text-[#D4AF37] shadow-sm"
                          : "text-slate-600 hover:text-brand-blue"
                      }`}
                    >
                      index.php
                    </button>
                    <button
                      onClick={() => setPhpOutputTab("header")}
                      className={`flex-1 min-w-[70px] px-3 py-2 rounded-md font-bold transition-all text-center ${
                        phpOutputTab === "header"
                          ? "bg-[#002B49] text-[#D4AF37] shadow-sm"
                          : "text-slate-600 hover:text-brand-blue"
                      }`}
                    >
                      header.php
                    </button>
                    <button
                      onClick={() => setPhpOutputTab("footer")}
                      className={`flex-1 min-w-[70px] px-3 py-2 rounded-md font-bold transition-all text-center ${
                        phpOutputTab === "footer"
                          ? "bg-[#002B49] text-[#D4AF37] shadow-sm"
                          : "text-slate-600 hover:text-brand-blue"
                      }`}
                    >
                      footer.php
                    </button>
                    <button
                      onClick={() => setPhpOutputTab("action")}
                      className={`flex-1 min-w-[75px] px-3 py-2 rounded-md font-bold transition-all text-center ${
                        phpOutputTab === "action"
                          ? "bg-[#002B49] text-[#D4AF37] shadow-sm"
                          : "text-slate-600 hover:text-brand-blue"
                      }`}
                    >
                      action-submit.php
                    </button>
                  </div>

                  {/* Real-time converted code preview */}
                  <div className="relative">
                    <pre className="bg-slate-950 border border-slate-900 rounded-xl p-4 h-[350px] overflow-auto font-mono text-xs text-[#E2E8F0] leading-relaxed select-text shadow-xl">
                      <code>
                        {phpOutputTab === "index" && transpiledPhp.index}
                        {phpOutputTab === "header" && transpiledPhp.header}
                        {phpOutputTab === "footer" && transpiledPhp.footer}
                        {phpOutputTab === "action" && transpiledPhp.actionPhp}
                      </code>
                    </pre>

                    {/* Copy action trigger */}
                    <button
                      onClick={() => {
                        const targetText =
                          phpOutputTab === "index"
                            ? transpiledPhp.index
                            : phpOutputTab === "header"
                            ? transpiledPhp.header
                            : phpOutputTab === "footer"
                            ? transpiledPhp.footer
                            : transpiledPhp.actionPhp;
                        handleCopyCode(targetText, phpOutputTab);
                      }}
                      className="absolute right-4 top-4 bg-[#001D33] hover:bg-[#002B49] text-[#D5F0FF] hover:text-white px-3 py-1.5 rounded-lg border border-slate-800 transition-all flex items-center gap-1.5 text-xs font-semibold"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Copy Code</span>
                    </button>
                  </div>
                </div>

                <div className="bg-[#C8102E]/5 border border-[#C8102E]/20 text-slate-700 text-xs p-3.5 rounded-xl flex items-start gap-2.5 mt-4">
                  <span className="text-[#C8102E] text-base font-extrabold font-serif">ⓘ</span>
                  <div>
                    <span className="font-extrabold text-brand-blue block">Offline Deploy File Target Mapping</span>
                    Save these components into your directory folder under <code>{localTargetDirectory}</code> to establish dynamic loading!
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* ================= 3. DB CONSTRUCTOR MODULE ============= */}
        {/* ======================================================== */}
        {activeTab === "db-constructor" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 fade-in text-left">
            
            {/* Left Column: Schema Designer Tool */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                
                {/* Table selector & management controls */}
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-brand-blue flex items-center gap-2">
                      <Database className="w-4 h-4 text-brand-red" />
                      <span>Schema &amp; Tables Designer</span>
                    </h3>
                    <p className="text-[11px] text-slate-500">Design MySQL tables for server databases</p>
                  </div>
                  <button
                    onClick={handleCreateNewTable}
                    className="bg-brand-blue text-[#D4AF37] hover:bg-[#001D33] text-[11px] font-bold px-3 py-1.5 rounded-md flex items-center gap-1 transition-all shadow-sm"
                  >
                    <Plus className="w-3 h-3" /> Add Table
                  </button>
                </div>

                {/* Sub tab select schema */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  {schemas.map(schema => (
                    <div key={schema.id} className="relative flex items-center bg-slate-50 border border-slate-200 rounded-lg p-0.5">
                      <button
                        onClick={() => setSelectedSchemaId(schema.id)}
                        className={`px-2.5 py-1 rounded font-mono font-bold transition-all ${
                          selectedSchemaId === schema.id
                            ? "bg-brand-blue text-[#D4AF37] shadow-sm"
                            : "text-slate-600 hover:text-brand-blue"
                        }`}
                      >
                        {schema.tableName}
                      </button>
                      <button
                        onClick={() => handleDeleteTable(schema.id)}
                        className="ml-1 px-1.5 py-0.5 text-slate-400 hover:text-red-600 font-bold transition-colors"
                        title="Delete Table"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                {/* Fields List of Current Table */}
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {activeSchema?.fields.map((field, idx) => (
                    <div key={idx} className="bg-slate-50/50 border border-slate-200 px-3.5 py-2.5 rounded-lg flex justify-between items-center">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-800">{field.name}</span>
                          {field.isPrimaryKey && (
                            <span className="text-[9px] bg-brand-blue/10 text-brand-blue border border-brand-blue/20 px-1 py-0.2 rounded font-bold">
                              PRIMARY KEY
                            </span>
                          )}
                          {field.isAutoIncrement && (
                            <span className="text-[9px] bg-amber-550/10 text-amber-700 border border-amber-300/20 px-1 py-0.2 rounded font-bold">
                              AUTO_INCREMENT
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {field.type} {field.lengthOrValues ? `(${field.lengthOrValues})` : ""} • {field.isNullable ? "NULL" : "NOT NULL"}
                        </span>
                      </div>

                      {!field.isPrimaryKey && (
                        <button
                          onClick={() => handleRemoveField(field.name)}
                          className="text-slate-400 hover:text-brand-red p-1.5 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Add column input constructor */}
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3">
                  <div className="text-[11px] font-bold text-brand-blue uppercase tracking-wider">Configure New Column Field</div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="block text-[10px] text-slate-550 mb-1">Column Name</label>
                      <input
                        type="text"
                        placeholder="phone_number"
                        value={newFieldName}
                        onChange={(e) => setNewFieldName(e.target.value)}
                        className="bg-white border border-slate-250 text-xs text-slate-800 rounded-lg px-2.5 py-1.5 w-full focus:outline-none focus:border-brand-blue font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-550 mb-1">Data Type</label>
                      <select
                        value={newFieldType}
                        onChange={(e) => setNewFieldType(e.target.value as TableField["type"])}
                        className="bg-white border border-slate-250 text-xs text-slate-800 rounded-lg px-2.5 py-1.5 w-full focus:outline-none focus:border-brand-blue"
                      >
                        <option value="VARCHAR">VARCHAR</option>
                        <option value="INT">INT</option>
                        <option value="TEXT">TEXT</option>
                        <option value="DECIMAL">DECIMAL</option>
                        <option value="BOOLEAN">BOOLEAN</option>
                        <option value="TIMESTAMP">TIMESTAMP</option>
                      </select>
                    </div>
                  </div>

                  {(newFieldType === "VARCHAR" || newFieldType === "INT") && (
                    <div className="text-xs">
                      <label className="block text-[10px] text-slate-505 mb-1">Length / Limit Range Value</label>
                      <input
                        type="text"
                        value={newFieldLength}
                        onChange={(e) => setNewFieldLength(e.target.value)}
                        className="bg-white border border-slate-250 font-mono text-xs text-slate-800 rounded-lg px-2.5 py-1 w-full max-w-[120px] focus:outline-none focus:border-brand-blue"
                      />
                    </div>
                  )}

                  <button
                    onClick={handleAddField}
                    className="w-full bg-brand-blue hover:bg-[#001D33] text-white font-bold text-xs py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Plus className="w-4 h-4 text-[#D4AF37]" /> Assemble Column
                  </button>
                </div>

              </div>
            </div>

            {/* Right Column: Schema SQL and PDO Converted system code */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-150 pb-4 mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-brand-blue flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-brand-red" />
                        <span>Database Server files Code output</span>
                      </h3>
                      <p className="text-[11px] text-slate-500">Database connections and REST APIs for backend operations</p>
                    </div>

                    {copiedFeedback && (
                      <span className="text-xs text-emerald-750 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 font-bold">
                        ✓ Copied to clipboard!
                      </span>
                    )}
                  </div>

                  {/* Selector for outputs */}
                  <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-lg mb-4 text-xs font-mono">
                    <button
                      onClick={() => setDbTabOutput("sql")}
                      className={`flex-1 min-w-[70px] px-3 py-2 rounded-md text-center font-bold transition-all ${
                        dbTabOutput === "sql"
                          ? "bg-[#002B49] text-[#D4AF37]"
                          : "text-slate-600 hover:text-brand-blue"
                      }`}
                    >
                      schema.sql
                    </button>
                    <button
                      onClick={() => setDbTabOutput("config")}
                      className={`flex-1 min-w-[70px] px-3 py-2 rounded-md text-center font-bold transition-all ${
                        dbTabOutput === "config"
                          ? "bg-[#002B49] text-[#D4AF37]"
                          : "text-slate-600 hover:text-brand-blue"
                      }`}
                    >
                      config.php
                    </button>
                    <button
                      onClick={() => setDbTabOutput("api")}
                      className={`flex-1 min-w-[70px] px-3 py-2 rounded-md text-[#D4AF37] text-center font-bold transition-all ${
                        dbTabOutput === "api"
                          ? "bg-[#002B49] text-[#D4AF37]"
                          : "text-slate-600 hover:text-brand-blue"
                      }`}
                    >
                      api.php
                    </button>
                  </div>

                  {/* PHP Preview Box */}
                  <div className="relative">
                    <pre className="bg-slate-950 border border-slate-900 rounded-xl p-4 h-[350px] overflow-auto font-mono text-xs text-[#E2E8F0] leading-relaxed select-text shadow-xl">
                      <code>
                        {dbTabOutput === "sql" && databaseCodes.sql}
                        {dbTabOutput === "config" && databaseCodes.configPhp}
                        {dbTabOutput === "api" && databaseCodes.apiPhp}
                      </code>
                    </pre>

                    {/* Copy handler button */}
                    <button
                      onClick={() => {
                        const targetText =
                          dbTabOutput === "sql"
                            ? databaseCodes.sql
                            : dbTabOutput === "config"
                            ? databaseCodes.configPhp
                            : databaseCodes.apiPhp;
                        handleCopyCode(targetText, dbTabOutput);
                      }}
                      className="absolute right-4 top-4 bg-[#001D33] hover:bg-[#002B49] text-[#D5F0FF] hover:text-white px-3 py-1.5 rounded-lg border border-slate-800 transition-all flex items-center gap-1.5 text-xs font-semibold"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Copy Code</span>
                    </button>
                  </div>
                </div>

                <div className="bg-emerald-500/5 border border-emerald-500/20 text-slate-705 text-xs p-3.5 rounded-xl flex items-start gap-2.5 mt-4">
                  <span className="text-emerald-600 text-lg font-bold">✔</span>
                  <div>
                    <span className="font-extrabold text-brand-blue block">SQL Injections Mitigated</span>
                    This code executes dynamic database queries utilizing secure placeholder bindings <code>(:field)</code>, blocking common SQL vulnerabilities out of the box.
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* ================= 4. DEPLOY ASSISTANT MODULE ============ */}
        {/* ======================================================== */}
        {activeTab === "deploy-guide" && (
          <div className="space-y-6 fade-in text-left">
            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
              <h3 className="text-lg font-bold text-brand-blue mb-2 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-brand-red" />
                <span>Local Installation Guide for <code>{localTargetDirectory}</code></span>
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Follow these precise directives to launch the converted PHP systems on your Windows development stack (XAMPP / WAMP):
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Step 1 */}
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3 shadow-inner">
                  <div className="w-8 h-8 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center font-extrabold text-sm border border-brand-blue/20">
                    1
                  </div>
                  <h4 className="font-extrabold text-sm text-brand-blue">Setup Local Server</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Download and launch <b>XAMPP</b> for Windows. Turn on the <b>Apache</b> and <b>MySQL</b> server controllers from the Control Panel board.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3 shadow-inner">
                  <div className="w-8 h-8 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center font-extrabold text-sm border border-brand-blue/20">
                    2
                  </div>
                  <h4 className="font-extrabold text-sm text-brand-blue">Deploy Directory</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Navigate to your local directory:
                    <code className="block mt-1.5 bg-white p-1.5 rounded text-[10px] text-brand-red select-all border border-slate-200 font-mono">
                      C:\Users\briti\...\Britishce44-Online-Degital-Platform
                    </code>
                    This is your workspace root directory.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3 shadow-inner">
                  <div className="w-8 h-8 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center font-extrabold text-sm border border-brand-blue/20">
                    3
                  </div>
                  <h4 className="font-extrabold text-sm text-brand-blue">Save Converted Files</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Paste the generated <b>header.php</b>, <b>footer.php</b>, <b>index.php</b>, and <b>config.php</b> directly into your directory. Keep assets in <code>/assets</code> folder.
                  </p>
                </div>

                {/* Step 4 */}
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3 shadow-inner">
                  <div className="w-8 h-8 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center font-extrabold text-sm border border-brand-blue/20">
                    4
                  </div>
                  <h4 className="font-extrabold text-sm text-brand-blue">Import MySQL Tables</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Open <b>http://localhost/phpmyadmin</b> on your browser. Create database <code>britishce44_db</code> and execute the schema-SQL from Section 3!
                  </p>
                </div>

              </div>
            </div>

            {/* Apache Configuration & Virtual Host Tips list */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-brand-blue mb-3 text-sm flex items-center gap-2">
                  <Settings className="w-4 h-4 text-brand-red" />
                  <span>XAMPP Custom Apache VirtualHost Mapping (Optional)</span>
                </h4>
                <p className="text-xs text-slate-505 leading-relaxed mb-4">
                  If you want to run the application using a clean domain instead of standard <code>localhost</code> directory pathways, add this alias configuration block inside apache's <code>httpd-vhosts.conf</code> file:
                </p>

                <pre className="bg-slate-950 border border-slate-900 p-4 rounded-xl font-mono text-[11px] text-[#E2E8F0] leading-relaxed overflow-auto select-all shadow-xl">
{`<VirtualHost *:80>
    ServerName britishce44.local
    DocumentRoot "${localTargetDirectory}"
    <Directory "${localTargetDirectory}">
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>`}
                </pre>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-brand-blue text-sm flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>System Migration Validation Rules</span>
                </h4>

                <div className="space-y-3 text-xs text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <span className="text-emerald-600 font-bold mt-0.5">✔</span>
                    <div>
                      <b className="text-[#002B49] block">Relative URL rewriting</b>
                      Dynamic references matching <code>index.html</code> inside converted code will look for matching <code>index.php</code> routers instead, preserving deep linking layouts.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="text-emerald-600 font-bold mt-0.5">✔</span>
                    <div>
                      <b className="text-[#002B49] block">Sanitized File Security</b>
                      Session states are verified with standard header filters like <code>SAMEORIGIN</code> to prevent code injection via frames or standard browser triggers.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="text-emerald-600 font-bold mt-0.5">✔</span>
                    <div>
                      <b className="text-[#002B49] block">Live Apache debugging</b>
                      Verify system anomalies by checking dynamic log configurations in XAMPP directory location: <code>C:\\xampp\\apache\\logs\\error.log</code>.
                    </div>
                  </div>
                </div>

                <div className="bg-brand-blue/5 p-4 border border-brand-blue/10 rounded-xl text-xs text-slate-600 space-y-1">
                  <span className="font-extrabold text-brand-blue block">Stuck on local setup?</span>
                  Simply copy files from Section 2 directly into XAMPP's standard directory <code>C:\xampp\htdocs\britishce44</code> to bypass advanced virtual hosts settings. Access directly at: <b>http://localhost/britishce44</b>!
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* ================= 5. NATIVE WRAPPERS APK & EXE SIMULATOR = */}
        {/* ======================================================== */}
        {activeTab === "native-wrappers" && (
          <NativeAppSimulator
            apiEndpoint={apiEndpoint}
            setApiEndpoint={setApiEndpoint}
            localTargetDirectory={localTargetDirectory}
            enrollments={enrollments}
            setEnrollments={setEnrollments}
          />
        )}

        {/* ======================================================== */}
        {/* ================= 6. GLOBAL COLLABORATION LIVE HUB ====== */}
        {/* ======================================================== */}
        {activeTab === "global-collaboration" && (
          <div className="space-y-6 fade-in text-left">
            {/* Visual Header Explanation banner */}
            <div className="bg-gradient-to-r from-[#002B49] via-[#004270] to-[#C8102E]/90 border border-[#D4AF37]/30 p-6 rounded-2xl shadow-md">
              <div className="flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[#D4AF37] text-xs font-mono font-bold tracking-wider uppercase block">CROSS-BORDER CONNECTIVITY ARCHITECTURE</span>
                  <h3 className="text-xl font-serif font-extrabold text-white flex items-center gap-2">
                    <Globe className="w-5 h-5 text-[#D4AF37] animate-spin" style={{ animationDuration: "12s" }} />
                    <span>Active Multi-Country Live Classroom Simulator</span>
                  </h3>
                  <p className="text-xs text-slate-100 max-w-3xl leading-relaxed">
                    By accessing this preview, you are currently hosted on a **public cloud container** on the internet. 
                    This is why students in the UK, Nigeria, Brazil, Canada, and any other nation can load, participate, and interact 
                    simultaneously! Learn how this differs from <code>C:\Users\...\Desktop</code> and how to enable it for production.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-3 rounded-xl flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <div className="text-[11px] font-mono text-white">
                    <span className="text-slate-300 block text-[9px]">YOUR DYNAMIC PUBLIC PREVIEW</span>
                    <a href="https://britishce4.com" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] hover:underline flex items-center gap-1 font-bold">
                      Load britishce4.com <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Interactive Workspace Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

              {/* Left Side: Dynamic Virtual Interactive Whiteboard Slideshow */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-150 pb-3.5 mb-4">
                    <h4 className="font-bold text-brand-blue flex items-center gap-2 text-sm">
                      <Laptop className="w-4 h-4 text-brand-red" />
                      <span>Classroom Lecture Board &amp; Slides</span>
                    </h4>
                    <span className="text-xs text-slate-500 font-mono font-bold">
                      SLIDE {presentationSlide + 1} OF {slides.length}
                    </span>
                  </div>

                  {/* Slide Container display */}
                  <div className="bg-[#002B49] p-5 rounded-xl border border-slate-800 space-y-4 text-white shadow-inner">
                    <h5 className="font-serif font-extrabold text-white text-md tracking-tight flex items-center gap-2">
                      <span className="text-[#D4AF37] font-mono text-sm leading-none">0{presentationSlide + 1}.</span>
                      {slides[presentationSlide].title}
                    </h5>

                    <p className="text-xs text-[#CBD5E1] leading-relaxed font-sans font-light">
                      {slides[presentationSlide].content}
                    </p>

                    <div className="space-y-1.5 pt-1">
                      {slides[presentationSlide].bulletPoints.map((pt, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 font-light">
                          <span className="text-[#D4AF37] mt-0.5">•</span>
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>

                    {/* Simulative visual code diagram */}
                    <pre className="bg-slate-950 p-3.5 rounded-lg border border-slate-900 text-[10px] font-mono text-emerald-400 overflow-x-auto leading-relaxed">
                      <code>{slides[presentationSlide].graphicsCode}</code>
                    </pre>
                  </div>
                </div>

                {/* Slideshow button actions */}
                <div className="flex items-center justify-between border-t border-slate-150 pt-4 mt-4">
                  <button
                    disabled={presentationSlide === 0}
                    onClick={() => setPresentationSlide(prev => Math.max(0, prev - 1))}
                    className="bg-slate-100 hover:bg-slate-200 border border-slate-250 disabled:opacity-30 disabled:hover:bg-slate-100 text-slate-705 font-bold text-xs px-4 py-2 rounded-lg transition-all"
                  >
                    ← Previous Slide
                  </button>
                  <button
                    disabled={presentationSlide === slides.length - 1}
                    onClick={() => setPresentationSlide(prev => Math.min(slides.length - 1, prev + 1))}
                    className="bg-brand-blue hover:bg-[#001D33] text-white font-bold text-xs px-4 py-2 rounded-lg transition-all"
                  >
                    Next Slide →
                  </button>
                </div>
              </div>

              {/* Right Side: Instant Public Support & Student Chat Simulator */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between h-[480px]">
                
                {/* Header info */}
                <div>
                  <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-3">
                    <h4 className="font-bold text-brand-blue flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-brand-red" />
                      <span>Live Public Classroom Chat Stream</span>
                    </h4>
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-350 uppercase tracking-widest font-extrabold pb-0.5">
                      CONNECTED
                    </span>
                  </div>

                  {/* Chat Message thread pool */}
                  <div className="space-y-3 overflow-y-auto max-h-[290px] pr-1 scrollbar-thin">
                    {chatMessages.map(msg => (
                      <div key={msg.id} className={`flex items-start gap-2.5 text-xs p-2.5 rounded-lg transition-all ${
                        msg.isTeacher ? "bg-amber-500/5 border border-amber-300/20" : "bg-slate-50 border border-slate-200"
                      }`}>
                        <div className={`w-8 h-8 rounded-full ${msg.avatarBg} text-white font-extrabold flex items-center justify-center text-xs shadow-sm shrink-0`}>
                          {msg.flag}
                        </div>
                        <div className="space-y-1 w-full">
                          <div className="flex justify-between items-center">
                            <span className={`font-extrabold ${msg.isTeacher ? "text-[#975A16]" : "text-brand-blue"}`}>
                              {msg.studentName} <span className="text-[10px] text-slate-500 font-normal font-sans">({msg.country})</span>
                            </span>
                            <span className="text-[9px] text-slate-400 font-mono">{msg.timestamp}</span>
                          </div>
                          <p className="text-slate-650 leading-relaxed break-words font-light">{msg.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sender simulation controller bar */}
                <div className="border-t border-slate-150 pt-3 mt-3">
                  <div className="flex gap-2 mb-2">
                    <span className="text-[10px] font-bold text-slate-550 uppercase tracking-wider self-center text-nowrap select-none font-sans font-medium">Simulate As:</span>
                    <select
                      value={selectedStudentCountry}
                      onChange={(e) => setSelectedStudentCountry(e.target.value)}
                      className="bg-white border border-slate-250 focus:outline-none focus:border-brand-blue rounded text-xs text-slate-705 px-2 py-1.5 w-full"
                    >
                      <option value="United Kingdom">Liam Smith 🇬🇧 (United Kingdom)</option>
                      <option value="Nigeria">Amara Diallo 🇳🇬 (Nigeria)</option>
                      <option value="Brazil">Carlos Souza 🇧🇷 (Brazil)</option>
                      <option value="Canada">Chloe Tremblay 🇨🇦 (Canada)</option>
                      <option value="United Arab Emirates">Aisha Al-Mansoor 🇦🇪 (UAE)</option>
                      <option value="Instructor (Britishce44)">Instructor (Britishce44) 🏛️ (Teacher)</option>
                    </select>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage();
                    }}
                    className="flex gap-1.5"
                  >
                    <input
                      type="text"
                      value={typedChatMessage}
                      onChange={(e) => setTypedChatMessage(e.target.value)}
                      placeholder="Type a query... (e.g., 'How do students write to database?')"
                      className="bg-slate-50 border border-slate-250 rounded-lg text-xs py-2 px-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-blue flex-grow font-sans"
                    />
                    <button
                      type="submit"
                      className="bg-[#002B49] hover:bg-[#001D33] text-white px-4.5 rounded-lg transition-all cursor-pointer font-bold text-xs"
                    >
                      Send
                    </button>
                  </form>
                </div>

              </div>

            </div>

            {/* Cloud Deployment Host Selection Matrix */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
              <h4 className="font-serif font-extrabold text-brand-blue text-md mb-2 flex items-center gap-2">
                <CloudLightning className="w-5 h-5 text-brand-red animate-pulse" />
                <span>Hosting Comparison: How to Deploy Converted PHP Files Online Globally</span>
              </h4>
              <p className="text-xs text-slate-500 mb-5 leading-relaxed font-light">
                To let students from any country open, login, and send SQL data to your dynamic PHP database, 
                you must upload your transpiled code bases to an online platform. Review the three main directions below:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Option 1 */}
                <div className="bg-slate-50 border border-slate-200 shadow-sm p-5 rounded-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-150 pb-2.5">
                    <span className="text-emerald-700 bg-emerald-100 border border-emerald-250 px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase">
                      100% Free Option
                    </span>
                    <span className="text-xs font-bold text-brand-blue">InfinityFree</span>
                  </div>
                  <p className="text-xs text-slate-650 leading-relaxed font-light">
                    A completely free hosting platform specifically crafted for running procedural PHP structures 
                    and relational MySQL interfaces with zero credit-card details needed.
                  </p>
                  <ul className="text-[11px] text-slate-650 space-y-1.5 pt-1 font-light">
                    <li className="flex gap-1.5"><span className="text-emerald-600 font-extrabold">✓</span> Free domain subdomain (.epizy.com)</li>
                    <li className="flex gap-1.5"><span className="text-emerald-600 font-extrabold">✓</span> Built-in phpMyAdmin database controller</li>
                    <li className="flex gap-1.5"><span className="text-emerald-600 font-extrabold">✓</span> Upload via classic FileZilla FTP</li>
                  </ul>
                  <div className="bg-white border border-slate-200 p-2.5 rounded font-mono text-[10px] text-brand-blue font-bold shadow-sm">
                    Host: infinityfree.com
                  </div>
                </div>

                {/* Option 2 */}
                <div className="bg-slate-50 border border-slate-200 shadow-sm p-5 rounded-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-150 pb-2.5">
                    <span className="text-blue-700 bg-blue-100 border border-blue-200 px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase font-sans">
                      Best Value Commercial
                    </span>
                    <span className="text-xs font-extrabold text-brand-blue">Hostinger / GoDaddy</span>
                  </div>
                  <p className="text-xs text-slate-650 leading-relaxed font-light">
                    Fast and premium servers matching perfect uptime. Delivers dynamic PHP 8.x environments, custom academic mailboxes, 
                    and direct support for SSL credentials.
                  </p>
                  <ul className="text-[11px] text-slate-650 space-y-1.5 pt-1 font-light font-sans">
                    <li className="flex gap-1.5"><span className="text-emerald-600 font-extrabold">✓</span> Free .co.uk /.com custom domain</li>
                    <li className="flex gap-1.5"><span className="text-emerald-600 font-extrabold">✓</span> One-click MySQL setup panel</li>
                    <li className="flex gap-1.5"><span className="text-emerald-600 font-extrabold">✓</span> Unlimited SSD folders space</li>
                  </ul>
                  <div className="bg-white border border-slate-200 p-2.5 rounded font-mono text-[10px] text-brand-blue font-bold shadow-sm">
                    Host: hostinger.com
                  </div>
                </div>

                {/* Option 3 */}
                <div className="bg-slate-50 border border-slate-200 shadow-sm p-5 rounded-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-150 pb-2.5">
                    <span className="text-purple-700 bg-purple-100 border border-purple-200 px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase font-sans font-medium">
                      Developer Cloud Server
                    </span>
                    <span className="text-xs font-extrabold text-brand-blue">Google Cloud / AWS</span>
                  </div>
                  <p className="text-xs text-slate-650 leading-relaxed font-light">
                    Host PHP source structures directly inside sandboxed cloud engine containers (like where we run right now!).
                    Best for large programmatic architectures.
                  </p>
                  <ul className="text-[11px] text-slate-650 space-y-1.5 pt-1 font-light">
                    <li className="flex gap-1.5"><span className="text-emerald-600 font-extrabold">✓</span> Highly secure isolated networks</li>
                    <li className="flex gap-1.5"><span className="text-emerald-600 font-extrabold">✓</span> Auto-scaling database infrastructure</li>
                    <li className="flex gap-1.5"><span className="text-emerald-600 font-extrabold">✓</span> Secure Firebase API binding supported</li>
                  </ul>
                  <div className="bg-white border border-slate-200 p-2.5 rounded font-mono text-[10px] text-brand-blue font-bold shadow-sm">
                    Host: cloud.google.com
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </main>

      {/* Styled Footer bar */}
      <footer className="border-t border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-400 space-y-2">
        <p className="font-sans text-slate-500">© 2026 <b>Britishce44=Online</b> Digital Platform. Dynamic Web Engine &amp; Conversion Workspace Porting Utility.</p>
        <p className="font-sans text-xs">Current System Path Target: <span className="bg-white border border-slate-200 px-2.5 py-1 rounded text-brand-red font-mono select-all text-[11px] font-bold shadow-inner">{localTargetDirectory}</span></p>
      </footer>
    </div>
  );
}
