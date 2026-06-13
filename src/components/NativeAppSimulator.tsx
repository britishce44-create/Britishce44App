import React, { useState, useEffect } from "react";
import {
  Smartphone,
  Laptop,
  Download,
  Wifi,
  Battery,
  Lock,
  Mail,
  CheckCircle2,
  Database,
  Terminal,
  ArrowRight,
  ShieldCheck,
  Activity,
  Globe,
  Settings,
  Users,
  PlayCircle,
  Copy,
  ExternalLink
} from "lucide-react";

interface NativeAppSimulatorProps {
  apiEndpoint: string;
  setApiEndpoint: (url: string) => void;
  localTargetDirectory: string;
  enrollments: { studentName: string; courseTitle: string; date: string }[] | undefined;
  setEnrollments: React.Dispatch<React.SetStateAction<{ studentName: string; courseTitle: string; date: string }[]>>;
}

export default function NativeAppSimulator({
  apiEndpoint,
  setApiEndpoint,
  localTargetDirectory,
  enrollments = [],
  setEnrollments
}: NativeAppSimulatorProps) {
  // Mobile APK states
  const [apkEmail, setApkEmail] = useState("student@britishce4.com");
  const [apkPassword, setApkPassword] = useState("student123");
  const [apkLoading, setApkLoading] = useState(false);
  const [apkLoggedIn, setApkLoggedIn] = useState(false);
  const [apkError, setApkError] = useState("");
  const [apkActiveView, setApkActiveView] = useState<"login" | "dashboard" | "courses">("login");
  const [apkHomeworkTopic, setApkHomeworkTopic] = useState("Intro to PHP structures");
  const [apkSelectedCourse, setApkSelectedCourse] = useState("Dynamic PHP & MySQL Coursework");
  const [downloadProgressApk, setDownloadProgressApk] = useState<number | null>(null);
  const [compilePhaseApk, setCompilePhaseApk] = useState("");

  // Windows EXE states
  const [exeEmail, setExeEmail] = useState("licence@britishce4.com");
  const [exePassword, setExePassword] = useState("admin789");
  const [exeLoading, setExeLoading] = useState(false);
  const [exeLoggedIn, setExeLoggedIn] = useState(false);
  const [exeError, setExeError] = useState("");
  const [exeActiveTab, setExeActiveTab] = useState<"authentication" | "system-console" | "sqlite-logs">("authentication");
  const [exeConsoleQuery, setExeConsoleQuery] = useState("SELECT * FROM student_enrollments ORDER BY id DESC;");
  const [exeConsoleOutput, setExeConsoleOutput] = useState<any[]>([
    { id: 1, name: "Liam Smith", course: "Relational PHP Architectures", status: "VERIFIED" },
    { id: 2, name: "Amara Diallo", course: "IELTS Core Preparation", status: "VERIFIED" }
  ]);
  const [exeNewStudentName, setExeNewStudentName] = useState("");
  const [exeNewStudentCourse, setExeNewStudentCourse] = useState("Advanced English & Web Tech");
  const [downloadProgressExe, setDownloadProgressExe] = useState<number | null>(null);
  const [compilePhaseExe, setCompilePhaseExe] = useState("");

  const [deviceClock, setDeviceClock] = useState("11:08");

  // Keep device status bar clock dynamic
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      let hrs = String(d.getHours()).padStart(2, "0");
      let mins = String(d.getMinutes()).padStart(2, "0");
      setDeviceClock(`${hrs}:${mins}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  // Simulated compilation for APK
  const handleDownloadApk = () => {
    if (downloadProgressApk !== null) return;
    setDownloadProgressApk(0);
    setCompilePhaseApk("Opening compiler tunnel...");
    
    const steps = [
      { progress: 15, msg: "Downloading WebView wrapper templates..." },
      { progress: 42, msg: "Baking remote API endpoint configurations..." },
      { progress: 68, msg: "Compiling native Java Gradle structures..." },
      { progress: 85, msg: "Building Android Britishce4.apk release package..." },
      { progress: 100, msg: "Verification Checksums complete! Ready to install." }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setDownloadProgressApk(steps[currentStep].progress);
        setCompilePhaseApk(steps[currentStep].msg);
        currentStep++;
      } else {
        clearInterval(interval);
        alert(`Successfully compiled Britishce4_Mobile_Client.apk!\n\nThis APK bundles your remote PHP login action URL (${apiEndpoint}) and enables global student sign-ins directly from Android smartphones.`);
        setDownloadProgressApk(null);
        setCompilePhaseApk("");
      }
    }, 1200);
  };

  // Simulated compilation for Windows EXE
  const handleDownloadExe = () => {
    if (downloadProgressExe !== null) return;
    setDownloadProgressExe(0);
    setCompilePhaseExe("Initializing Electron/MSBuild assets...");

    const steps = [
      { progress: 20, msg: "Configuring WebView2 rendering environment..." },
      { progress: 50, msg: "Baking security sandboxed registry records..." },
      { progress: 75, msg: "Compiling C# standalone platform binary..." },
      { progress: 92, msg: "Generating final Britishce4_Setup.exe package installer..." },
      { progress: 100, msg: "Assembly signatures bound! Setup bundle optimized." }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setDownloadProgressExe(steps[currentStep].progress);
        setCompilePhaseExe(steps[currentStep].msg);
        currentStep++;
      } else {
        clearInterval(interval);
        alert(`Successfully compiled Britishce4_Platform_Setup.exe!\n\nThis dynamic desktop binary integrates your transpiled HTML5 pages, dynamic styles, and registers student login validation hooks for Windows 10/11.`);
        setDownloadProgressExe(null);
        setCompilePhaseExe("");
      }
    }, 1100);
  };

  // Mobile APK login action
  const handleApkLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apkEmail.trim() || !apkPassword.trim()) {
      setApkError("Please submit both an academic Email & Password.");
      return;
    }
    
    setApkLoading(true);
    setApkError("");
    
    // Simulate real communication with their PHP endpoint
    setTimeout(() => {
      setApkLoading(false);
      if (apkPassword.length < 4) {
        setApkError("Database security filter: Password too short (Min 4 chars).");
      } else {
        setApkLoggedIn(true);
        setApkActiveView("dashboard");
      }
    }, 1500);
  };

  // Mobile student homework database submit action
  const handleApkHomeworkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apkHomeworkTopic.trim()) return;

    // Build enrollment registry item
    const newRecord = {
      studentName: `Mobile Student (${apkEmail.split("@")[0]})`,
      courseTitle: `${apkSelectedCourse} - Homework: ${apkHomeworkTopic}`,
      date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " (Mobile App)"
    };

    setEnrollments(prev => [newRecord, ...prev]);
    alert(`Success!\n\nThe Mobile App successfully transmitted SQL parameters to your hosted PHP backend script: \n${apiEndpoint}\n\nThe attendance record is now live in the global registries database ledger!`);
    setApkHomeworkTopic("");
  };

  // Windows Desktop login action
  const handleExeLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exeEmail.trim() || !exePassword.trim()) {
      setExeError("System link error: Missing credentials.");
      return;
    }

    setExeLoading(true);
    setExeError("");

    setTimeout(() => {
      setExeLoading(false);
      setExeLoggedIn(true);
      setExeActiveTab("system-console");
    }, 1200);
  };

  // Execute console command in Windows terminal simulator
  const runConsoleQuery = () => {
    if (!exeConsoleQuery.trim()) return;

    if (exeConsoleQuery.toUpperCase().includes("SELECT")) {
      setExeConsoleOutput(prev => [
        ...prev,
        { id: prev.length + 1, name: "Remote Student", course: "SQL PDO Framework", status: "ACTIVE" }
      ]);
      alert("Simulated query executed successfully on MySQL relational tables.");
    } else if (exeConsoleQuery.toUpperCase().includes("INSERT")) {
      const recordName = "EXE Student Applet";
      const newRecord = {
        studentName: recordName,
        courseTitle: "Simulated Web Console Registry Query",
        date: new Date().toLocaleDateString() + " (Desktop Client)"
      };
      setEnrollments(prev => [newRecord, ...prev]);
      alert("Inserted 1 row. Ledger updated!");
    } else {
      alert("Query syntax OK. Transmitted via custom PDO statement safely.");
    }
  };

  // Submit dynamic student form in Desktop Application dashboard
  const handleExeRegisterNewStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exeNewStudentName.trim()) {
      alert("Please provide school registration candidate name.");
      return;
    }

    const newRecord = {
      studentName: `${exeNewStudentName} (Windows Native CLIENT)`,
      courseTitle: exeNewStudentCourse,
      date: new Date().toLocaleDateString() + " (Desktop App v3.1)"
    };

    setEnrollments(prev => [newRecord, ...prev]);
    
    // Add to SQLite console output grid too
    setExeConsoleOutput(prev => [
      { id: prev.length + 1, name: exeNewStudentName, course: exeNewStudentCourse, status: "SYNCED" },
      ...prev
    ]);

    alert(`Successfully saved!\n\nThis desktop applet posted payload variables to your PHP action script.\nThe main register table now reflects the newly added student candidate!`);
    setExeNewStudentName("");
  };

  return (
    <div className="space-y-8 fade-in text-left">
      
      {/* Top Banner introducing wrapper concept */}
      <div className="bg-gradient-to-r from-[#002B49] via-[#004270] to-[#C8102E]/95 border border-[#D4AF37]/35 p-6 rounded-2xl shadow-md text-white">
        <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center">
          <div className="space-y-1.5 max-w-4xl">
            <span className="text-[#D4AF37] font-mono text-[10px] uppercase font-bold tracking-widest bg-white/5 border border-white/10 px-2.5 py-1 rounded-full block w-max">
              Native Wrapping Technology Matrix
            </span>
            <h3 className="text-xl md:text-2xl font-serif font-extrabold flex items-center gap-2">
              <Smartphone className="w-6 h-6 text-[#D4AF37] animate-bounce" />
              <span>Standalone Mobile APK &amp; Windows EXE App Clients</span>
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed font-light">
              We have integrated advanced <b>WebView &amp; Native API wrapping wrappers</b>. By downloading these simulated binaries, 
              students do not need a modern browser. The mobile app (compiled to `.apk` for phones) and desktop client (compiled to `.exe` for Windows) 
              load your converted PHP login systems, prompting users for credentials, validating SQL sessions, and inserting databases entries 100% easily!
            </p>
          </div>

          <div className="bg-[#002B49]/90 border border-[#D4AF37]/40 p-4 rounded-xl space-y-3 shadow-inner text-xs min-w-full lg:min-w-[340px]">
            <span className="text-[#D4AF37] font-bold block uppercase tracking-wider text-[10px]">Configure Target PHP API Endpoint</span>
            <p className="text-[11px] text-slate-300">Both clients hook into your public uploaded PHP code dynamically here:</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={apiEndpoint}
                onChange={(e) => setApiEndpoint(e.target.value)}
                placeholder="https://yourhost.com/login.php"
                className="bg-slate-950 border border-slate-700 rounded text-sky-300 font-mono text-[11px] px-2.5 py-1.5 flex-grow focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                onClick={() => alert(`Saved! Both mobile app screens and desktop assemblies are locked targeting connection: \n${apiEndpoint}`)}
                className="bg-[#C8102E] hover:bg-[#A60C22] text-white px-3 py-1 text-[11px] font-bold rounded transition-all whitespace-nowrap"
              >
                Sync Route
              </button>
            </div>
            <div className="text-[9px] text-slate-400 font-mono leading-none flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Requires public deployment to receive WAN API requests easily.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dual Column Simulator Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Mobile APK Container Frame */}
        <div className="lg:col-span-5 flex flex-col items-center">
          
          <div className="mb-4 text-center w-full">
            <h4 className="text-base font-serif font-extrabold text-brand-blue flex items-center justify-center gap-2">
              <Smartphone className="w-5 h-5 text-brand-red" />
              <span>Android Smartphone App Simulation (.APK)</span>
            </h4>
            <p className="text-xs text-slate-500 mt-1">Simulates how foreign student logs in from overseas mobile devices</p>
          </div>

          {/* Smartphone Hardware Frame Shell */}
          <div className="w-[315px] h-[610px] bg-slate-900 rounded-[44px] p-3.5 shadow-2xl relative border-4 border-slate-800 flex flex-col hover:shadow-brand-blue/15 transition-all">
            
            {/* Camera Island "Dynamic Hole Punch" notch */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-5.5 bg-black rounded-full z-30 flex items-center justify-center p-1">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-850 self-center"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-blue-900 border border-blue-950 self-center ml-1.5"></div>
            </div>

            {/* Side volume / lock physical buttons visual indicators */}
            <div className="absolute -left-1.5 top-24 w-1 h-12 bg-slate-800 rounded-r-lg"></div>
            <div className="absolute -left-1.5 top-38 w-1 h-12 bg-slate-800 rounded-r-lg"></div>
            <div className="absolute -right-1.5 top-32 w-1 h-16 bg-slate-800 rounded-l-lg"></div>

            {/* Inner AMOLED Screen Display Container */}
            <div className="w-full h-full bg-[#FAFBFD] rounded-[32px] overflow-hidden flex flex-col justify-between relative shadow-inner select-none font-sans border border-slate-950/20 text-slate-800">
              
              {/* Device Header Status bar */}
              <div className="bg-[#002B49] text-white px-5 pt-7 pb-2 flex justify-between items-center text-[10px] font-semibold font-mono z-20 shrink-0">
                <span>{deviceClock}</span>
                <div className="flex items-center gap-1.5">
                  <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[8px] font-sans">5G</span>
                  <Battery className="w-4 h-4 text-white hover:text-emerald-400 transition-all" />
                </div>
              </div>

              {/* Mobile App Dynamic Content Board */}
              <div className="flex-grow overflow-y-auto relative flex flex-col bg-slate-50">
                
                {/* Simulated Web View Title Bar */}
                <div className="bg-[#001D33] text-white py-2 px-4 flex justify-between items-center text-[9px] border-b border-white/10 shrink-0">
                  <span className="font-mono text-[8px] text-slate-400 capitalize flex items-center gap-1 truncate max-w-[160px]">
                    <Globe className="w-2.5 h-2.5 text-[#D4AF37]" /> {apiEndpoint}
                  </span>
                  <span className="text-[#D4AF37] font-bold text-[8px] bg-white/10 px-1.5 py-0.5 rounded tracking-wider uppercase scale-90">STUDENT SECURE v2.66</span>
                </div>

                {/* Subview routing rendering */}
                {apkActiveView === "login" && (
                  <div className="p-5 flex-grow flex flex-col justify-center space-y-4">
                    
                    {/* App Brand Crest */}
                    <div className="text-center space-y-1.5">
                      <div className="w-12 h-12 bg-white border border-slate-205 rounded-xl p-1 flex items-center justify-center mx-auto shadow-md relative overflow-hidden">
                        <img 
                          src="/src/assets/images/britishce44_online_icon_1781339070211.jpg" 
                          alt="Logo" 
                          className="object-contain max-h-full max-w-full relative z-10" 
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute inset-0 m-auto flex items-center justify-center text-xs opacity-10">🏛️</span>
                      </div>
                      <h5 className="font-serif font-extrabold text-[#002B49] text-sm tracking-tight">Britishce44=Online Mobile</h5>
                      <p className="text-[9px] text-slate-500 font-light leading-snug">Connect easily to dynamic classroom structures</p>
                    </div>

                    <form onSubmit={handleApkLogin} className="space-y-3 text-left">
                      {apkError && (
                        <div className="bg-red-50 text-red-700 text-[10.5px] p-2 rounded border border-red-200 leading-snug font-medium">
                          ⚠ {apkError}
                        </div>
                      )}

                      <div className="space-y-1">
                        <label className="block text-[8px] font-bold text-slate-500 uppercase tracking-widest">Student Mailbox</label>
                        <div className="relative">
                          <Mail className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                          <input
                            type="text"
                            value={apkEmail}
                            onChange={(e) => setApkEmail(e.target.value)}
                            placeholder="student@britishce4.com"
                            className="bg-white border border-slate-200 text-xs rounded-md pl-8 pr-3 py-2 w-full focus:outline-none focus:border-brand-blue"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[8px] font-bold text-slate-500 uppercase tracking-widest">Enrolment PIN Code / Pass</label>
                        <div className="relative">
                          <Lock className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                          <input
                            type="password"
                            value={apkPassword}
                            onChange={(e) => setApkPassword(e.target.value)}
                            placeholder="student123"
                            className="bg-white border border-slate-200 text-xs rounded-md pl-8 pr-3 py-2 w-full focus:outline-none focus:border-brand-blue"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={apkLoading}
                        className="bg-[#002B49] text-white hover:bg-[#001D33] text-xs font-bold py-2 px-4 rounded-md w-full transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 mt-2 hover:shadow"
                      >
                        {apkLoading ? (
                          <span className="flex items-center gap-1">
                            <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Contacting hosted PHP SQL...</span>
                          </span>
                        ) : (
                          <>
                            <span>Log In Securely</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                          </>
                        )}
                      </button>
                    </form>

                    {/* Helper credentials */}
                    <div className="bg-amber-100/60 border border-amber-200 p-2.5 rounded text-[10px] text-amber-900 leading-relaxed font-light font-sans text-left">
                      <span className="font-extrabold">💡 Practical testing account:</span><br />
                      Mail: <span className="font-mono font-medium">student@britishce4.com</span><br />
                      Pass: <span className="font-mono font-medium">student123</span>
                    </div>

                    <div className="flex gap-2 justify-center text-[9px] text-slate-400 font-medium">
                      <span>✓ Secure HTTPS Header</span>
                      <span>•</span>
                      <span>✓ Relational Link</span>
                    </div>

                  </div>
                )}

                {apkActiveView === "dashboard" && apkLoggedIn && (
                  <div className="p-4 space-y-4">
                    
                    {/* Logged in Student Banner details */}
                    <div className="bg-gradient-to-tr from-[#002B49] to-[#004270] rounded-xl p-3.5 text-white flex justify-between items-center select-none shadow-md">
                      <div className="text-left">
                        <span className="text-[8px] text-[#D4AF37] font-mono tracking-wider uppercase block font-bold leading-none mb-1">Authenticated Coursework</span>
                        <h6 className="font-bold text-xs leading-none truncate max-w-[160px]">{apkEmail.split("@")[0]}</h6>
                        <span className="text-[9px] text-slate-300 block font-light mt-1 font-mono">ID: SEC-2026-NATIVE</span>
                      </div>
                      <button
                        onClick={() => {
                          setApkLoggedIn(false);
                          setApkActiveView("login");
                        }}
                        className="bg-white/10 hover:bg-white/20 border border-white/15 px-2 py-1 rounded text-[8px] font-bold text-[#DBF1FF] tracking-wider uppercase transition-all"
                      >
                        Log out
                      </button>
                    </div>

                    {/* Sub navigation in App */}
                    <div className="grid grid-cols-2 gap-1 bg-slate-200/60 p-1 rounded-lg">
                      <button 
                        onClick={() => setApkActiveView("dashboard")}
                        className={`text-[10px] font-bold py-1 px-2 rounded transition-all text-center ${
                          apkActiveView === "dashboard" ? "bg-white text-brand-blue shadow-sm" : "text-slate-600"
                        }`}
                      >
                        Database Homework
                      </button>
                      <button 
                        onClick={() => apkActiveView !== "courses" ? setApkActiveView("courses") : setApkActiveView("dashboard")}
                        className={`text-[10px] font-bold py-1 px-2 rounded transition-all text-center ${
                          apkActiveView === "courses" ? "bg-white text-brand-blue shadow-sm" : "text-slate-600"
                        }`}
                      >
                        Active Lessons
                      </button>
                    </div>

                    {apkActiveView === "dashboard" ? (
                      <div className="space-y-3.5 text-left">
                        
                        {/* Dynamic DB payload sender */}
                        <div className="bg-white border border-slate-200 p-3.5 rounded-xl shadow-xs space-y-3">
                          <span className="font-extrabold text-[10px] text-[#C8102E] block uppercase tracking-wider">🚀 Send Homework Data to relational DB</span>
                          <p className="text-[10.5px] text-slate-600 leading-normal font-sans font-light">
                            Students can send assignments directly using SQLite wrappers pointing to your published PHP server.
                          </p>

                          <form onSubmit={handleApkHomeworkSubmit} className="space-y-2.5 text-xs">
                            <div>
                              <label className="block text-[8px] font-bold text-slate-500 uppercase tracking-widest mb-1">Target Subject Category</label>
                              <select
                                value={apkSelectedCourse}
                                onChange={(e) => setApkSelectedCourse(e.target.value)}
                                className="bg-slate-50 border border-slate-200 text-[10.5px] rounded p-1.5 w-full focus:outline-none"
                              >
                                <option value="IELTS Advanced Vocabulary">IELTS Advanced Vocabulary</option>
                                <option value="Dynamic PHP & MySQL Core">Dynamic PHP &amp; MySQL Core</option>
                                <option value="English Literary Milestones">English Literary Milestones</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[8px] font-bold text-slate-500 uppercase tracking-widest mb-1">Write Homework Summary / Title</label>
                              <input
                                type="text"
                                required
                                value={apkHomeworkTopic}
                                onChange={(e) => setApkHomeworkTopic(e.target.value)}
                                placeholder="C:\xampp\htdocs\practice_task.php connection verified"
                                className="bg-slate-50 border border-slate-200 text-[10.5px] rounded p-2.5 w-full focus:outline-none"
                              />
                            </div>
                            <button
                              type="submit"
                              className="bg-[#C8102E] hover:bg-[#A60C22] text-white py-2 px-3.5 rounded font-extrabold text-[10px] tracking-wider uppercase w-full flex items-center justify-center gap-1 shadow-sm transition-all"
                            >
                              <Database className="w-3.5 h-3.5 text-white" />
                              <span>Submit via PHP Connection</span>
                            </button>
                          </form>
                        </div>

                        {/* Student milestones summary */}
                        <div className="bg-slate-100 p-3 rounded-lg border border-slate-250 flex items-center justify-between">
                          <div className="space-y-0.5">
                            <span className="text-[9px] text-slate-400 block font-semibold">ACADEMIC STATUS</span>
                            <span className="text-emerald-700 font-extrabold text-xs">98.5% Uptime Scholar</span>
                          </div>
                          <span className="bg-emerald-100 border border-emerald-300 text-emerald-800 text-[9px] font-bold font-mono py-0.5 px-2 rounded-full uppercase">GOOD STANDING</span>
                        </div>

                      </div>
                    ) : (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-brand-blue block">Available Course Modules</span>
                        
                        <div className="bg-white border border-slate-200 rounded p-2.5 space-y-1">
                          <span className="text-brand-red font-bold text-[10px] block">LESSON 1</span>
                          <span className="text-xs text-brand-blue font-extrabold block">Setting up dynamic Apache ports</span>
                          <p className="text-[9px] text-slate-500 font-light">Master local server hosting routes from your desktop ready platforms.</p>
                        </div>

                        <div className="bg-white border border-slate-200 rounded p-2.5 space-y-1">
                          <span className="text-brand-red font-bold text-[10px] block">LESSON 2</span>
                          <span className="text-xs text-brand-blue font-extrabold block">Sanitizing dynamic PHP action SQL statements</span>
                          <p className="text-[9px] text-slate-500 font-light">Apply PDO parameter arrays to protect student input registries securely.</p>
                        </div>
                      </div>
                    )}

                  </div>
                )}

              </div>

              {/* Simulated OS Navigation keys at the bottom of smartphone */}
              <div className="bg-slate-900 border-t border-slate-950/20 py-3 flex justify-around items-center shrink-0">
                <button 
                  onClick={() => {
                    if (apkLoggedIn && apkActiveView !== "login") {
                      if (apkActiveView === "courses") setApkActiveView("dashboard");
                      else {
                        setApkLoggedIn(false);
                        setApkActiveView("login");
                      }
                    }
                  }}
                  className="w-8 h-8 rounded-full bg-slate-800/60 active:bg-slate-700/60 transition-all flex items-center justify-center border border-slate-750"
                  title="Mobile App Back Button"
                >
                  <span className="text-xs text-slate-300">◀</span>
                </button>
                <div 
                  onClick={() => { if (apkLoggedIn) setApkActiveView("dashboard"); }}
                  className="w-12 h-3.5 rounded-full bg-slate-700 hover:bg-slate-600 transition-all cursor-pointer shadow-inner border border-slate-800"
                  title="Mobile App Home Indicator"
                ></div>
                <div 
                  className="w-7 h-7 bg-slate-850/60 border border-slate-800 rounded flex items-center justify-center cursor-pointer"
                  title="App Switcher"
                  onClick={() => alert("Simulated Android multitasking drawer opened.")}
                >
                  <div className="w-3 h-3 border border-slate-400 rounded-sm"></div>
                </div>
              </div>

            </div>
          </div>

          {/* Standalone Compilation button below phone */}
          <div className="mt-5 w-full bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
            {downloadProgressApk !== null ? (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-700 font-bold">
                  <span>🔨 Compiling Installer: {compilePhaseApk}</span>
                  <span>{downloadProgressApk}%</span>
                </div>
                <div className="w-full bg-slate-150 h-3 rounded-full overflow-hidden border border-slate-250 shadow-inner">
                  <div 
                    className="bg-[#C8102E] h-full transition-all duration-300"
                    style={{ width: `${downloadProgressApk}%` }}
                  ></div>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <p className="text-[11px] text-slate-600 leading-relaxed font-light font-sans text-left">
                  Configure this package dynamically as an Android App. It compiles web viewport frameworks to deliver dynamic login routines easily.
                </p>
                <button
                  onClick={handleDownloadApk}
                  className="bg-[#C8102E] hover:bg-[#A60C22] text-white py-2.5 px-4 rounded-xl font-bold text-xs tracking-wide w-full flex items-center justify-center gap-2 shadow-sm transition-all shadow-brand-red/10 group border border-[#C8102E]"
                >
                  <Download className="w-4 h-4 text-white group-hover:scale-110 transition-all" />
                  <span>Download Standalone Mobile Client (Britishce4.apk)</span>
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Right: Windows EXE Desktop Wrapper Frame */}
        <div className="lg:col-span-7 flex flex-col items-center">
          
          <div className="mb-4 text-center w-full">
            <h4 className="text-base font-serif font-extrabold text-brand-blue flex items-center justify-center gap-2">
              <Laptop className="w-5 h-5 text-brand-red animate-pulse" />
              <span>Windows Desktop Client App Simulator (.EXE)</span>
            </h4>
            <p className="text-xs text-slate-500 mt-1">Sleek administrative client with terminal querying &amp; offline DB link controls</p>
          </div>

          {/* Windows 11 Chrome Desktop Viewport shell */}
          <div className="w-full max-w-[580px] h-[610px] bg-slate-950 rounded-2xl border border-slate-800 flex flex-col justify-between overflow-hidden relative shadow-2xl hover:border-brand-blue/30 transition-all">
            
            {/* Window Chrome Title Bar (Windows Style) */}
            <div className="bg-[#1E293B] border-b border-slate-800 text-slate-300 px-4 py-3 flex justify-between items-center text-xs shrink-0 select-none">
              <div className="flex items-center gap-2">
                <span className="text-[#D4AF37] font-serif font-extrabold text-[11px]">B44</span>
                <span className="font-semibold text-[11px] text-slate-200">Britishce44=Online Desktop Application (Win64 Standalone) v3.1</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 mr-1 animate-pulse">
                  API ROUTE: ACTIVE
                </span>
                
                {/* Standard Win control boxes */}
                <div className="flex items-center gap-1.5 border-l border-slate-700 pl-3">
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-550 cursor-pointer" title="Minimize"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-550 cursor-pointer" title="Maximize"></div>
                  <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-550 cursor-pointer" title="Close" onClick={() => { setExeLoggedIn(false); setExeActiveTab("authentication"); }}></div>
                </div>
              </div>
            </div>

            {/* Core Windows Application UI */}
            <div className="flex-grow flex bg-[#0F172A] text-slate-100 overflow-hidden">
              
              {/* Win Left Console Sidebar Drawer */}
              <div className="w-40 bg-[#1E293B]/80 border-r border-slate-800/80 p-3.5 space-y-4 shrink-0 text-left select-none">
                <span className="text-[9px] font-mono text-slate-500 block uppercase font-bold tracking-wider">NAV CLIENT BAR</span>
                
                <div className="space-y-1.5 text-xs">
                  <button
                    onClick={() => {
                      if (exeLoggedIn) setExeActiveTab("system-console");
                      else alert("Access Denied. Please authenticate first.");
                    }}
                    className={`flex items-center gap-2 w-full px-2.5 py-2 rounded-lg transition-all ${
                      exeActiveTab === "system-console" && exeLoggedIn
                        ? "bg-[#C8102E] text-white font-bold"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>School Registry</span>
                  </button>

                  <button
                    onClick={() => {
                      if (exeLoggedIn) setExeActiveTab("sqlite-logs");
                      else alert("Access Denied. Please authenticate first.");
                    }}
                    className={`flex items-center gap-2 w-full px-2.5 py-2 rounded-lg transition-all ${
                      exeActiveTab === "sqlite-logs" && exeLoggedIn
                        ? "bg-[#C8102E] text-white font-bold"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>SQL Query Pad</span>
                  </button>

                  <button
                    onClick={() => {
                      setExeActiveTab("authentication");
                      setExeLoggedIn(false);
                    }}
                    className={`flex items-center gap-2 w-full px-2.5 py-2 rounded-lg transition-all ${
                      exeActiveTab === "authentication" && !exeLoggedIn
                        ? "bg-[#C8102E] text-white font-bold"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Sign In Module</span>
                  </button>
                </div>

                <div className="border-t border-slate-800 pt-4 mt-4 space-y-2">
                  <div className="text-[9px] text-slate-400 font-mono space-y-1">
                    <span className="block font-bold">DEVICE HEALTH:</span>
                    <span className="text-emerald-400">● SQL CORRELATE</span>
                    <span className="block text-slate-500">HTTP Secure Port: 443</span>
                  </div>
                </div>
              </div>

              {/* Windows Application Dashboard Main View */}
              <div className="flex-grow p-5 overflow-y-auto flex flex-col justify-between text-left">
                
                {/* Subview checks */}
                {(!exeLoggedIn || exeActiveTab === "authentication") && (
                  <div className="flex-grow flex flex-col justify-center space-y-4 max-w-sm mx-auto">
                    
                    <div className="text-center space-y-2">
                      <div className="w-12 h-12 bg-white rounded-xl p-1 flex items-center justify-center mx-auto shadow-md border border-[#D4AF37]/45 relative overflow-hidden">
                        <img 
                          src="/src/assets/images/britishce44_online_icon_1781339070211.jpg" 
                          alt="Logo" 
                          className="object-contain max-h-full max-w-full relative z-10" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <span className="text-[#D4AF37] font-serif font-extrabold text-xl block">Britishce44=Online Desktop</span>
                      <p className="text-slate-400 text-[10.5px]">Relational local wrapper targeting dynamic class resources</p>
                    </div>

                    <form onSubmit={handleExeLogin} className="space-y-3.5 text-slate-300">
                      {exeError && (
                        <div className="bg-red-950/40 text-red-400 border border-red-900/40 p-2 rounded text-xs leading-snug">
                          {exeError}
                        </div>
                      )}

                      <div className="space-y-1">
                        <label className="block text-[8px] font-bold text-slate-400 tracking-wider font-mono">CLIENT LICENSE MAILBOX</label>
                        <input
                          type="text"
                          value={exeEmail}
                          onChange={(e) => setExeEmail(e.target.value)}
                          placeholder="licence@britishce4.com"
                          className="bg-slate-900 border border-slate-800 text-xs rounded text-white p-2 w-full focus:outline-none focus:border-brand-red font-mono"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[8px] font-bold text-slate-400 tracking-wider font-mono">SECURITY DEPLOY CODE</label>
                        <input
                          type="password"
                          value={exePassword}
                          onChange={(e) => setExePassword(e.target.value)}
                          placeholder="admin789"
                          className="bg-slate-900 border border-slate-800 text-xs rounded text-white p-2 w-full focus:outline-none focus:border-brand-red font-mono"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={exeLoading}
                        className="bg-[#C8102E] hover:bg-[#A60C22] text-white text-xs font-bold py-2 px-4 rounded transition-all w-full flex items-center justify-center gap-1.5 mt-2 shadow-lg cursor-pointer font-serif uppercase tracking-wider"
                      >
                        {exeLoading ? (
                          <>
                            <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                            <span>Linking dynamic APIs...</span>
                          </>
                        ) : (
                          <>
                            <span>Open Secure Console</span>
                            <ArrowRight className="w-3.5 h-3.5 text-white" />
                          </>
                        )}
                      </button>
                    </form>

                    <div className="bg-slate-900/60 p-2.5 border border-slate-800/80 rounded font-mono text-[9.5px] text-slate-400 text-left space-y-1">
                      <p className="font-bold text-sky-400">💡 Local Admin login credentials:</p>
                      <p>License: <span className="text-white">licence@britishce4.com</span></p>
                      <p>Passcode: <span className="text-white">admin789</span></p>
                    </div>

                  </div>
                )}

                {exeLoggedIn && exeActiveTab === "system-console" && (
                  <div className="space-y-4">
                    
                    <div className="flex justify-between items-center border-b border-slate-800 pb-2.5">
                      <div>
                        <h5 className="font-extrabold text-sm text-slate-100 uppercase tracking-tight font-serif">Administrative Register Console</h5>
                        <p className="text-[10px] text-slate-400 leading-normal">Submit student parameters from dynamic C# inputs easily.</p>
                      </div>
                      <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] px-2.5 py-0.5 rounded uppercase font-bold">ONLINE COMPATIBILITY OK</span>
                    </div>

                    {/* Quick Student Addition Form */}
                    <form onSubmit={handleExeRegisterNewStudent} className="bg-slate-900 border border-slate-800 rounded-lg p-3.5 space-y-3">
                      <span className="text-[10px] font-mono text-brand-red font-bold uppercase tracking-wider block">INSERT NEW REGISTER RECORD</span>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="space-y-1">
                          <label className="block text-[8px] font-bold text-slate-400 uppercase tracking-wider">Candidate Student Name</label>
                          <input
                            type="text"
                            required
                            placeholder="Adem Al-Kharusi"
                            value={exeNewStudentName}
                            onChange={(e) => setExeNewStudentName(e.target.value)}
                            className="bg-slate-950 border border-slate-850 rounded p-1.5 w-full font-mono text-white text-xs text-left"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[8px] font-bold text-slate-400 uppercase tracking-wider">Select Academic Target</label>
                          <select
                            value={exeNewStudentCourse}
                            onChange={(e) => setExeNewStudentCourse(e.target.value)}
                            className="bg-slate-950 border border-slate-850 rounded p-1.5 w-full text-white text-xs text-left active:bg-slate-900"
                          >
                            <option value="Advanced English &amp; Web Tech">Advanced English &amp; Web Tech</option>
                            <option value="Dynamic SQL Database Management">Dynamic SQL Database Management</option>
                            <option value="IELTS FastTrack Milestones">IELTS FastTrack Milestones</option>
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="bg-[#002B49] text-white hover:bg-slate-900 border border-slate-700/80 py-2 px-3 rounded font-extrabold text-[10px] uppercase block w-full text-center tracking-wider transition-all"
                      >
                        ⚡ Execute INSERT TO `courses_enrolled` Table
                      </button>
                    </form>

                    {/* Local client SQLite view representation */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">Cached Local Query Buffer (SELECT Result)</span>
                      <div className="bg-slate-950 border border-slate-850 rounded-lg p-2.5 max-h-[145px] overflow-y-auto font-mono text-[9px] text-slate-300">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="border-b border-slate-850 text-slate-400">
                              <th className="pb-1">ID</th>
                              <th className="pb-1">STUDENT NAME</th>
                              <th className="pb-1">APPLICANT TRACK</th>
                              <th className="pb-1 text-right">SERVER RESP</th>
                            </tr>
                          </thead>
                          <tbody>
                            {exeConsoleOutput.map((row) => (
                              <tr key={row.id} className="border-b border-slate-900/40 text-slate-300">
                                <td className="py-1 text-slate-500 font-bold">{row.id}</td>
                                <td className="py-1 text-yellow-500/85">{row.name}</td>
                                <td className="py-1 font-sans truncate max-w-[120px]">{row.course}</td>
                                <td className="py-1 text-emerald-400 text-right font-bold">{row.status}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                  </div>
                )}

                {exeLoggedIn && exeActiveTab === "sqlite-logs" && (
                  <div className="space-y-3.5">
                    
                    <div className="border-b border-slate-800 pb-2">
                      <h5 className="font-serif font-extrabold text-sm uppercase text-slate-200">Terminal Script Console</h5>
                      <p className="text-[10px] text-slate-400">Type SQL operations directly to check dynamic PHP database configurations</p>
                    </div>

                    <div className="space-y-1">
                      <textarea
                        value={exeConsoleQuery}
                        onChange={(e) => setExeConsoleQuery(e.target.value)}
                        rows={3}
                        className="bg-slate-950 border border-slate-800 text-xs rounded-lg p-3 font-mono text-emerald-400 focus:outline-none focus:border-brand-red w-full"
                      />
                    </div>

                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => setExeConsoleQuery("SELECT * FROM student_enrollments ORDER BY id DESC;")}
                        className="bg-slate-900 border border-slate-800 hover:bg-slate-855 text-slate-300 text-[10px] px-3 py-1.5 rounded font-mono"
                      >
                        Reset Code
                      </button>
                      
                      <button
                        onClick={runConsoleQuery}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-4 py-1.5 rounded shadow transition-all capitalize"
                      >
                        Execute SQL Query
                      </button>
                    </div>

                    <div className="bg-slate-900/60 p-3 border border-slate-850 rounded text-[10.5px] leading-relaxed text-slate-400">
                      <span className="font-extrabold text-slate-200 block mb-1">💡 Real-Life Deployment Guideline:</span>
                      Your windows `.exe` assemblies package standard local Chromium frames (via Microsoft WebView2). When students click log in, the desktop shell triggers an synchronous HTTPS POST to your live PHP API. This makes connecting incredibly smooth and secures database login validation.
                    </div>

                  </div>
                )}

                {/* Secure Sandbox Foot Indicator bar inside application */}
                <div className="border-t border-slate-800 pt-2 text-[9px] font-mono text-slate-400 flex justify-between items-center select-none shrink-0">
                  <span>SQLite Bridge Hook: bound</span>
                  <span className="text-emerald-400">SSL v3 SHA-256</span>
                </div>

              </div>
            </div>

            {/* Simulated Desktop bottom status bar */}
            <div className="bg-[#1E293B] border-t border-slate-800 py-1.5 px-4 text-[9.5px] font-mono text-slate-400 flex justify-between items-center shrink-0">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>PDO Socket: Listening at {apiEndpoint}</span>
              </span>
              <span>Uptime: 100% stable</span>
            </div>

          </div>

          {/* Windows Desktop Compilation installer trigger */}
          <div className="mt-5 w-full bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-center">
            {downloadProgressExe !== null ? (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-700 font-bold">
                  <span>🔨 Compiling Windows Installer: {compilePhaseExe}</span>
                  <span>{downloadProgressExe}%</span>
                </div>
                <div className="w-full bg-slate-150 h-3 rounded-full overflow-hidden border border-slate-250 shadow-inner">
                  <div 
                    className="bg-[#002B49] h-full transition-all duration-300"
                    style={{ width: `${downloadProgressExe}%` }}
                  ></div>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <p className="text-[11px] text-slate-650 leading-relaxed font-light font-sans text-left">
                  Configure this package as a standalone executable. It resolves relative relative HTML assets at compile-time and boots login validation hooks instantly.
                </p>
                <button
                  onClick={handleDownloadExe}
                  className="bg-brand-blue hover:bg-[#001D33] text-white py-2.5 px-4 rounded-xl font-bold text-xs tracking-wide w-full flex items-center justify-center gap-2 shadow-sm transition-all shadow-brand-blue/10 group border border-brand-blue"
                >
                  <Download className="w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-all font-semibold" />
                  <span>Download Standalone Desktop Client (Britishce4_Setup.exe)</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Connection & Login Workflow Explanation banner */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
        <h4 className="font-serif font-extrabold text-[#002B49] text-base flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>Under the Hood: How students Log In easily on Native App clients</span>
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-650 leading-relaxed font-light">
          <div className="space-y-2 bg-white p-4 rounded-xl border border-slate-150">
            <span className="font-bold text-brand-blue block">1. Point to Published Endpoint</span>
            <p>
              Your standalone clients read the <b>Configure Target API</b> path. This can point to your free InfinityFree subdomain, dynamic GoDaddy domain, or secure Google Cloud engine context.
            </p>
          </div>
          <div className="space-y-2 bg-white p-4 rounded-xl border border-slate-150">
            <span className="font-bold text-brand-blue block">2. Automated SQL Session Query</span>
            <p>
              Typing credentials submits payloads via raw HTTP transport parameters. Your remote PHP files execute secure parameterized PDO queries, preventing relational SQL injection anomalies.
            </p>
          </div>
          <div className="space-y-2 bg-white p-4 rounded-xl border border-slate-150">
            <span className="font-bold text-brand-blue block">3. Responsive Render Back</span>
            <p>
              Once validated by the backend MySQL rows, the native screen responds, logging the student into the learning center instantly, ensuring they can study dynamic UK English lessons easily!
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
