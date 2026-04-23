import { useState, FormEvent, useEffect, useRef } from 'react';
import { Search, Sparkles, Loader2, BookOpen, Layers, GraduationCap, Globe, Library, Clock, FileText, Quote, ChevronRight, FileDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateEssay } from './services/gemini';
import { EssayContent, EssayRequest, Country, AcademicLevel, CitationStyle, DocType } from './types';
import { cn } from './lib/utils';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function App() {
  const paperRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [content, setContent] = useState<EssayContent | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [docType, setDocType] = useState<DocType>('Assignment');
  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState('');
  const [country, setCountry] = useState<Country>('USA');
  const [level, setLevel] = useState<AcademicLevel>('Undergraduate');
  const [wordCount, setWordCount] = useState(1500);
  const [citationStyle, setCitationStyle] = useState<CitationStyle>('APA');
  const [urgency, setUrgency] = useState('Standard (48h)');

  const loadingSteps = [
    "Analyzing academic requirements...",
    "Structuring document hierarchy...",
    "Synthesizing research content...",
    "Generating citation matrix...",
    "Finalizing manuscript draft..."
  ];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (loading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || !subject.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const params: EssayRequest = {
        docType,
        topic,
        subject,
        country,
        level,
        wordCount,
        citationStyle,
        urgency
      };
      const data = await generateEssay(params);
      setContent(data);
      // Scroll to result
      setTimeout(() => {
        window.scrollTo({ top: 800, behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error(err);
      setError('Failed to generate your academic paper. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    if (!paperRef.current) return;
    setExporting(true);
    
    try {
      const canvas = await html2canvas(paperRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#FFFFFF',
        ignoreElements: (element) => {
          return element.classList.contains('no-export');
        }
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`StudyMateAI_${docType}_${topic.replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error('PDF Export Error:', err);
      setError('Failed to export PDF. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-app-bg pb-20 selection:bg-app-accent/20 selection:text-app-ink">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-4 pt-10 pb-6 flex flex-col md:flex-row justify-between items-end border-b border-app-border gap-6">
        <div className="space-y-1">
          <p className="text-app-accent uppercase tracking-[0.08em] text-[13px] font-bold">
            StudyMate AI
          </p>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-serif text-app-ink font-medium tracking-tight">
              Academic Draft <span className="italic font-normal opacity-50">Generator</span>
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-widest text-app-accent">
          <div className="px-4 py-2 bg-white rounded-[12px] border border-app-border shadow-sm">
            Scholar Engine
          </div>
          <div className={cn(
            "px-4 py-2 rounded-[12px] transition-colors flex items-center gap-2",
            loading ? "bg-amber-100 text-amber-700" : "bg-app-accent text-white"
          )}>
            {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <div className="w-2 h-2 rounded-full bg-emerald-400" />}
            {loading ? "Processing..." : "System Online"}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-12">
        {/* Welcome Message */}
        <section className="mb-12 max-w-3xl mx-auto bg-white/60 rounded-[16px] border border-app-border p-6 shadow-sm">
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-full bg-app-accent flex items-center justify-center text-white shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <p className="font-serif italic text-app-ink">"Welcome to StudyMate AI! I will generate your academic document in seconds."</p>
              <p className="text-[11px] text-app-label font-bold uppercase tracking-widest">Assistant initialized</p>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className={cn(
          "bg-white rounded-[16px] border border-app-border p-8 md:p-12 mb-16 shadow-sm transition-all duration-500",
          content && "opacity-90 grayscale-[0.5] scale-95"
        )}>
          <div className="max-w-3xl mx-auto space-y-10">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-serif text-app-ink font-medium tracking-tight">Research & Content Creation</h2>
              <p className="text-app-label text-[13px] tracking-wide">Enter your topic details for specialized generation</p>
            </div>

            <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Document Type Selection */}
              <div className="md:col-span-2 space-y-2">
                <label className="field-label text-[11px] font-bold uppercase tracking-[0.07em] text-app-label ml-1">Document Format</label>
                <div className="flex flex-wrap gap-2">
                  {['Assignment', 'Essay', 'Research Paper', 'Case Study', 'Literature Review', 'Dissertation'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setDocType(type as DocType)}
                      className={cn(
                        "px-4 py-2 rounded-full border text-[11px] font-bold uppercase tracking-wider transition-all",
                        docType === type 
                          ? "bg-app-accent border-app-accent text-white shadow-md shadow-app-accent/20" 
                          : "bg-white border-app-border text-app-label hover:border-app-accent"
                      )}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject & Topic */}
              <div className="md:col-span-2 space-y-4">
                <div className="space-y-2">
                  <label className="field-label text-[11px] font-bold uppercase tracking-[0.07em] text-app-label ml-1">Research Field</label>
                  <div className="relative group">
                    <Library className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-app-label/40 focus-within:text-app-accent" />
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g., Quantum Physics, Literature Review"
                      className="w-full h-12 pl-12 pr-4 rounded-[12px] bg-white border border-app-border focus:border-app-accent focus:ring-4 focus:ring-app-accent/5 transition-all outline-none font-serif text-[14px] text-app-ink placeholder:text-app-placeholder"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="field-label text-[11px] font-bold uppercase tracking-[0.07em] text-app-label ml-1">Specific Prompt</label>
                  <div className="relative group">
                    <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-app-label/40 focus-within:text-app-accent" />
                    <input
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="Define your research goals..."
                      className="w-full h-12 pl-12 pr-4 rounded-[12px] bg-white border border-app-border focus:border-app-accent focus:ring-4 focus:ring-app-accent/5 transition-all outline-none font-serif text-[14px] text-app-ink placeholder:text-app-placeholder"
                    />
                  </div>
                </div>
              </div>

              {/* Country Selection */}
              <div className="space-y-2">
                <label className="field-label text-[11px] font-bold uppercase tracking-[0.07em] text-app-label ml-1">
                  Region Standard
                </label>
                <select 
                  value={country} 
                  onChange={(e) => setCountry(e.target.value as Country)}
                  className="w-full h-12 px-4 rounded-[12px] bg-white border border-app-border focus:border-app-accent outline-none font-medium text-[14px] text-app-ink cursor-pointer"
                >
                  <option value="USA">USA Standard</option>
                  <option value="UK">UK Standard</option>
                  <option value="Canada">Canada Standard</option>
                  <option value="Australia">Australia Standard</option>
                  <option value="India">India Standard</option>
                  <option value="Other">Other (Default)</option>
                </select>
              </div>

              {/* Level Selection */}
              <div className="space-y-2">
                <label className="field-label text-[11px] font-bold uppercase tracking-[0.07em] text-app-label ml-1">
                  Education Level
                </label>
                <select 
                  value={level} 
                  onChange={(e) => setLevel(e.target.value as AcademicLevel)}
                  className="w-full h-12 px-4 rounded-[12px] bg-white border border-app-border focus:border-app-accent outline-none font-medium text-[14px] text-app-ink cursor-pointer"
                >
                  <option value="High School">High School</option>
                  <option value="Undergraduate">Undergraduate</option>
                  <option value="Masters">Masters Degree</option>
                  <option value="PhD">PhD / Doctorate</option>
                </select>
              </div>

              {/* Word Count */}
              <div className="space-y-2 md:col-span-2">
                <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-[0.07em] text-app-label ml-1">
                  <label className="flex items-center gap-2">
                    Assignment Length
                  </label>
                  <span>{wordCount} Words</span>
                </div>
                <div className="px-2">
                  <input 
                    type="range"
                    min="500"
                    max="5000"
                    step="100"
                    value={wordCount}
                    onChange={(e) => setWordCount(parseInt(e.target.value))}
                    className="w-full accent-app-accent h-1 bg-app-border rounded-full appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Citation Style */}
              <div className="space-y-2">
                <label className="field-label text-[11px] font-bold uppercase tracking-[0.07em] text-app-label ml-1">
                  Citation Reference
                </label>
                <select 
                  value={citationStyle} 
                  onChange={(e) => setCitationStyle(e.target.value as CitationStyle)}
                  className="w-full h-12 px-4 rounded-[12px] bg-white border border-app-border focus:border-app-accent outline-none font-medium text-[14px] text-app-ink cursor-pointer"
                >
                  <option value="APA">APA Formatting</option>
                  <option value="MLA">MLA Formatting</option>
                  <option value="Harvard">Harvard Referencing</option>
                  <option value="Chicago">Chicago Style</option>
                  <option value="IEEE">IEEE Reference</option>
                </select>
              </div>

              {/* Urgency */}
              <div className="space-y-2">
                <label className="field-label text-[11px] font-bold uppercase tracking-[0.07em] text-app-label ml-1">
                  Completion Timeline
                </label>
                <select 
                  value={urgency} 
                  onChange={(e) => setUrgency(e.target.value)}
                  className="w-full h-12 px-4 rounded-[12px] bg-white border border-app-border focus:border-app-accent outline-none font-medium text-[14px] text-app-ink cursor-pointer"
                >
                  <option value="Standard (48h)">Standard Processing</option>
                  <option value="Priority (24h)">Priority Processing</option>
                  <option value="Express (12h)">Express Turnaround</option>
                  <option value="Urgent (ASAP)">ASAP Delivery</option>
                </select>
              </div>

              <div className="md:col-span-2 pt-6">
                <button
                  type="submit"
                  disabled={loading || !topic.trim()}
                  className="w-full h-20 rounded-[12px] bg-app-accent text-white font-serif text-[15px] font-semibold hover:bg-app-accent-hover disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-[0.98] shadow-md shadow-app-accent/10 flex flex-col items-center justify-center p-4 relative overflow-hidden"
                >
                  {loading ? (
                    <div className="flex flex-col items-center gap-2">
                       <div className="flex items-center gap-3">
                          <Loader2 className="w-5 h-5 animate-spin" /> 
                          <span>{loadingSteps[loadingStep]}</span>
                       </div>
                       <div className="w-48 h-1 bg-white/20 rounded-full mt-2 relative overflow-hidden">
                          <motion.div 
                            initial={{ width: "0%" }}
                            animate={{ width: `${(loadingStep + 1) * 20}%` }}
                            className="absolute top-0 left-0 h-full bg-white rounded-full"
                          />
                       </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-4 h-4" /> 
                      <span>Synthesize Academic Content</span>
                    </div>
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>

        {error && (
          <div className="max-w-2xl mx-auto mb-12 p-6 rounded-[12px] bg-red-50 border border-red-100 text-red-600 text-center font-medium shadow-sm">
            {error}
          </div>
        )}

        {/* Paper Display */}
        <AnimatePresence>
          {content && (
            <motion.div
              ref={paperRef}
              initial={{ opacity: 0, scale: 0.98, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-white rounded-[16px] p-10 md:p-16 shadow-2xl border border-app-border relative overflow-hidden print-container"
            >
              {/* Paper Watermark Texture Effect */}
              <div 
                className="absolute inset-0 pointer-events-none select-none overflow-hidden text-[12px] leading-none uppercase font-bold flex flex-wrap gap-8 p-10"
                style={{ opacity: 0.03, color: 'rgb(27, 79, 216)' }}
              >
                {Array.from({ length: 40 }).map((_, i) => (
                  <span key={i} className="rotate-[-25deg]">STUDYMATE AI - {country} - {citationStyle} - {level}</span>
                ))}
              </div>

              <div className="max-w-4xl mx-auto relative space-y-16 text-app-muted">
                {/* Title Page */}
                <section className="min-h-[600px] flex flex-col items-center justify-center text-center space-y-12 border-b border-app-border pb-20">
                  <div className="space-y-4">
                    <h2 className="text-4xl font-serif text-app-ink font-medium leading-[1.3] max-w-2xl mx-auto">
                      {content.titlePage.title}
                    </h2>
                    <div className="w-16 h-px mx-auto" style={{ backgroundColor: 'rgba(27, 79, 216, 0.2)' }} />
                  </div>
                  
                  <div className="space-y-8 text-app-label font-sans tracking-[0.1em] text-[11px] uppercase font-bold">
                    <div className="space-y-1">
                      <p style={{ opacity: 0.4 }}>Prepared by</p>
                      <p className="text-app-accent tracking-[0.2em]">{content.titlePage.studentName}</p>
                    </div>
                    <div className="space-y-1">
                      <p style={{ opacity: 0.4 }}>Institution</p>
                      <p className="text-app-accent tracking-[0.2em]">{content.titlePage.institution}</p>
                    </div>
                    <div className="space-y-1">
                      <p style={{ opacity: 0.4 }}>Course Category</p>
                      <p className="text-app-accent tracking-[0.2em]">{content.titlePage.course}</p>
                    </div>
                    <div className="space-y-1">
                      <p style={{ opacity: 0.4 }}>Academic Supervisor</p>
                      <p className="text-app-accent tracking-[0.2em]">{content.titlePage.instructor}</p>
                    </div>
                    <div className="space-y-1">
                      <p style={{ opacity: 0.4 }}>Registry Date</p>
                      <p className="text-app-accent tracking-[0.2em]">{content.titlePage.date}</p>
                    </div>
                  </div>
                </section>

                {/* Meta Header (for following pages) */}
                <div className="pt-12 flex justify-between items-start">
                  <div className="space-y-4">
                    <div className="flex gap-2">
                       <span className="px-3 py-1 bg-app-bg text-[#0C447C] text-[10px] font-bold uppercase tracking-[0.05em] rounded-full">{level}</span>
                       <span className="px-3 py-1 bg-app-bg text-[#0C447C] text-[10px] font-bold uppercase tracking-[0.05em] rounded-full">{citationStyle}</span>
                    </div>
                    <h2 className="text-5xl font-serif text-app-ink tracking-tight font-medium leading-[1.1]">
                      {topic}
                    </h2>
                  </div>
                  <div className="text-right text-[10px] uppercase font-bold text-app-label tracking-[0.2em] space-y-1">
                    <p>Draft generated on</p>
                    <p>{new Date().toLocaleDateString(
                      country === 'USA' ? 'en-US' : 
                      country === 'UK' ? 'en-GB' : 
                      country === 'Canada' ? 'en-CA' : 
                      country === 'Australia' ? 'en-AU' : 
                      country === 'India' ? 'en-IN' : 'en-US', 
                      { dateStyle: 'long' }
                    )}</p>
                  </div>
                </div>

                {/* Abstract (Masters/PhD only) */}
                {content.abstract && (
                  <section className="space-y-4 p-10 rounded-[16px] border border-app-border" style={{ backgroundColor: 'rgba(238, 242, 255, 0.3)' }}>
                    <h3 className="text-[11px] uppercase font-bold tracking-[0.3em] text-app-label">Abstract</h3>
                    <p className="font-serif italic text-lg leading-relaxed text-app-muted">
                      {content.abstract}
                    </p>
                  </section>
                )}

                {/* Introduction */}
                <section className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="h-px bg-app-border flex-1" />
                    <h3 className="text-[11px] uppercase font-bold tracking-[0.3em] text-app-label">Introduction</h3>
                    <div className="h-px bg-app-border flex-1" />
                  </div>
                  <div className="font-serif text-lg leading-relaxed text-app-muted first-letter:text-5xl first-letter:font-serif first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-app-accent whitespace-pre-wrap">
                    {content.introduction}
                  </div>
                </section>

                {/* Body Sections */}
                {content.bodySections.map((section, idx) => (
                  <section key={idx} className="space-y-6">
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif italic text-3xl" style={{ color: 'rgba(27, 79, 216, 0.3)' }}>{idx + 1}.</span>
                      <h3 className="text-3xl font-serif text-app-ink tracking-tight">{section.heading}</h3>
                    </div>
                    <div className="font-serif text-lg leading-relaxed text-app-muted whitespace-pre-wrap pl-10">
                      {section.content}
                    </div>
                  </section>
                ))}

                {/* Conclusion */}
                <section className="space-y-6 pt-12">
                   <div className="flex items-center gap-4">
                    <div className="h-px bg-app-border flex-1" />
                    <h3 className="text-[11px] uppercase font-bold tracking-[0.3em] text-app-label">Conclusion</h3>
                    <div className="h-px bg-app-border flex-1" />
                  </div>
                  <div className="font-serif text-lg leading-relaxed text-app-muted italic p-8 rounded-[12px] border-l-4 whitespace-pre-wrap" style={{ backgroundColor: 'rgba(238, 242, 255, 0.2)', borderLeftColor: 'rgba(27, 79, 216, 0.2)' }}>
                    {content.conclusion}
                  </div>
                </section>

                {/* References */}
                <section className="space-y-8 pt-20 border-t border-app-border">
                  <div className="text-center">
                    <h3 className="text-[11px] uppercase font-bold tracking-[0.4em] text-app-label">References & Bibliography</h3>
                  </div>
                  <div className="space-y-4">
                    {content.references.map((ref, idx) => (
                      <div key={idx} className="flex gap-4 group">
                        <ChevronRight className="w-4 h-4 shrink-0 mt-1 transition-colors group-hover:text-app-accent" style={{ color: 'rgba(27, 79, 216, 0.2)' }} />
                        <p className="text-[13px] font-serif text-app-muted leading-relaxed font-medium">
                          {ref}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Appendix */}
                {content.appendix && (
                  <section className="space-y-8 pt-20 border-t border-app-border">
                     <div className="text-center">
                        <h3 className="text-[11px] uppercase font-bold tracking-[0.4em] text-app-label">Appendix</h3>
                     </div>
                     <div className="font-serif text-[14px] leading-relaxed text-app-muted whitespace-pre-wrap italic">
                        {content.appendix}
                     </div>
                  </section>
                )}

                {/* Generation Note */}
                <div className="pt-12 text-center">
                   <p className="text-[11px] font-bold italic text-app-label" style={{ opacity: 0.4 }}>
                      {content.generationNote}
                   </p>
                </div>
                
                {/* Print/Export Simulation */}
                <div className="pt-20 flex flex-col md:flex-row items-center justify-center gap-4 no-export">
                  <button 
                    onClick={handleExportPDF} 
                    disabled={exporting}
                    className="flex items-center gap-2 px-8 py-4 rounded-full bg-app-accent text-white text-[11px] uppercase font-bold tracking-widest hover:bg-app-accent-hover transition-all shadow-lg shadow-app-accent/20 disabled:opacity-50"
                  >
                    {exporting ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Generating High-Fidelity PDF...</>
                    ) : (
                      <><FileDown className="w-4 h-4" /> Export Professional PDF</>
                    )}
                  </button>
                  <button 
                    onClick={handlePrint} 
                    className="px-8 py-4 rounded-full border border-app-border text-[11px] uppercase font-bold tracking-widest text-app-label hover:bg-app-bg transition-all"
                  >
                    Print Document
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Informational State */}
        {!content && !loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: BookOpen, title: "Specialized Formats", text: "Expert drafting for Essays, Dissertations, Case Studies, and more." },
              { icon: GraduationCap, title: "Global Compliance", text: "Adheres to regional rules for UK, USA, Canada, Australia, and India." },
              { icon: Library, title: "Bibliographic Master", text: "Precise APA, Harvard, MLA, IEEE, and Chicago citations." }
            ].map((tip, i) => (
              <div key={i} className="p-10 rounded-[16px] bg-white border border-app-border text-center flex flex-col items-center shadow-sm">
                <div className="w-12 h-12 rounded-full bg-app-accent/5 text-app-accent flex items-center justify-center mb-6">
                  <tip.icon className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-medium text-app-ink mb-3">{tip.title}</h4>
                <p className="text-[13px] text-app-label leading-relaxed font-medium tracking-wide opacity-60">{tip.text}</p>
              </div>
            ))}
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-40 py-20 bg-white border-t border-app-border">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-8">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-[12px] bg-app-accent flex items-center justify-center text-white shadow-lg">
                <GraduationCap className="w-5 h-5" />
             </div>
             <span className="font-serif italic text-xl text-app-ink">StudyMate AI System</span>
          </div>
          <div className="flex flex-wrap justify-center gap-10 text-[11px] uppercase font-bold tracking-[0.08em] text-app-label/40">
            <span>Global Academic Registry</span>
            <span>Synthesized Research</span>
            <span>Writing Integrity Suite</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
