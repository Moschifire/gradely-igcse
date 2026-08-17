// app/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import {
  Sparkles, Calendar, ArrowRight, Bot, Users, CheckCircle2,
  User, Building, Check, ChevronDown, X, Loader2
} from 'lucide-react';

export default function IGCSELandingPage() {
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [userType, setUserType] = useState<'individual' | 'school'>('individual');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form Fields State
  const [nameOrSchool, setNameOrSchool] = useState('');
  const [extraInfo, setExtraInfo] = useState('Year 10');
  const [subjects, setSubjects] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('');
  const [todayDate, setTodayDate] = useState('');

  // FAQ Accordion State
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    setTodayDate(new Date().toISOString().split('T')[0]);
  }, []);

  const openModal = (type: 'individual' | 'school' = 'individual') => {
    setUserType(type);
    setExtraInfo(type === 'individual' ? 'Year 10' : 'Principal / Head of Secondary');
    setCurrentStep(1);
    setIsModalOpen(true);
  };

  const toggleSubject = (subject: string) => {
    setSubjects(prev =>
      prev.includes(subject) ? prev.filter(s => s !== subject) : [...prev, subject]
    );
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      userType,
      nameOrSchool,
      extraInfo,
      subjects,
      email,
      phone,
      preferredDate,
      preferredTimeSlot,
    };

    try {
      const response = await fetch('/api/zoho-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      console.log('Zoho Response:', data);
    } catch (err) {
      console.error('Submission failed:', err);
    } finally {
      setIsSubmitting(false);
      setCurrentStep(5);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F9FE] text-[#08142E] antialiased">

      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-40 w-full border-b border-gradely-100 bg-white/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center">
            <img
              src="https://i.postimg.cc/7bS47zqk/gradely-logo.png"
              alt="Gradely Logo"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#how-it-works" className="hover:text-gradely-500 transition-colors">How It Works</a>
            <a href="#for-who" className="hover:text-gradely-500 transition-colors">Individuals & Schools</a>
            <a href="#tutors" className="hover:text-gradely-500 transition-colors">Expert Tutors</a>
            <a href="#pricing" className="hover:text-gradely-500 transition-colors">Pricing</a>
            <a href="#faqs" className="hover:text-gradely-500 transition-colors">FAQs</a>
          </nav>

          <button
            onClick={() => openModal('individual')}
            className="inline-flex items-center justify-center gap-2 bg-gradely-500 hover:bg-gradely-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-gradely-500/25 transition-all hover:scale-105"
          >
            <span>Book a Call</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden bg-gradient-to-b from-[#EDF4FF] via-[#F6F9FE] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
          {/*<div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gradely-200 bg-white text-gradely-600 text-xs font-bold uppercase tracking-wider mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-accent-500" />
            Cambridge & Edexcel IGCSE Mastery
          </div>*/}

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gradely-900 tracking-tight leading-[1.15] mb-6">
            Ace Your IGCSEs with <span className="text-transparent bg-clip-text bg-gradient-to-r from-gradely-500 to-blue-700">24/7 AI Prep</span> + Weekly Masterclasses
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 mb-8 leading-relaxed">
            The hybrid learning model engineered for top grades. Students practice round-the-clock with an adaptive AI tutor and tackle high-yield exam techniques in weekly live group sessions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <button
              onClick={() => openModal('individual')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradely-500 hover:bg-gradely-600 text-white font-bold text-base px-8 py-4 rounded-xl shadow-xl shadow-gradely-500/30 transition-all hover:scale-105"
            >
              <span>Book a Free Call</span>
              <Calendar className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-slate-700 px-5 py-3.5 bg-white border border-gradely-200 rounded-xl shadow-sm">
              <span className="text-xs font-bold uppercase text-slate-400">All-Inclusive</span>
              <span className="text-2xl font-black text-gradely-600">£40</span>
              <span className="text-xs font-semibold text-slate-500">/ month</span>
            </div>
          </div>

          <div className="pt-8 border-t border-gradely-100 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-3 bg-white/80 rounded-xl border border-gradely-100">
              <p className="text-2xl font-extrabold text-gradely-900">24/7</p>
              <p className="text-xs text-slate-500 font-medium">On-Demand AI Tutor</p>
            </div>
            <div className="p-3 bg-white/80 rounded-xl border border-gradely-100">
              <p className="text-2xl font-extrabold text-gradely-900">1x / wk</p>
              <p className="text-xs text-slate-500 font-medium">Live Masterclasses</p>
            </div>
            <div className="p-3 bg-white/80 rounded-xl border border-gradely-100">
              <p className="text-2xl font-extrabold text-gradely-900">94%</p>
              <p className="text-xs text-slate-500 font-medium">A* – B Grade Rate</p>
            </div>
            <div className="p-3 bg-white/80 rounded-xl border border-gradely-100">
              <p className="text-2xl font-extrabold text-gradely-900">CAIE & Edexcel</p>
              <p className="text-xs text-slate-500 font-medium">Aligned Syllabuses</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="how-it-works" className="py-20 bg-white border-y border-gradely-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase text-gradely-500 tracking-widest mb-2">The Hybrid Formula</h2>
            <p className="text-3xl font-extrabold text-gradely-900">Continuous AI Practice Meets Expert Live Mentorship</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="p-8 rounded-3xl bg-[#F8FAFF] border border-gradely-100 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-gradely-100 text-gradely-600 flex items-center justify-center mb-6">
                <Bot className="w-6 h-6" />
              </div>
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-gradely-50 text-gradely-700 border border-gradely-200">Monday to Sunday</span>
              <h3 className="text-2xl font-bold text-gradely-900 mt-2 mb-3">24/7 AI Personal Exam Tutor</h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                Never get stuck on past paper questions or revisions again. Our AI analyzes your learning gaps instantly and adapts in real time.
              </p>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-gradely-500 shrink-0 mt-0.5" /> Cambridge & Edexcel past paper repository.</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-gradely-500 shrink-0 mt-0.5" /> Instant step-by-step working and automated mark-scheme grading.</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-gradely-500 shrink-0 mt-0.5" /> Personalized revision pathways targeting weak topics.</li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-[#F8FAFF] border border-gradely-100 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-accent-600 flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-accent-600 border border-amber-200">Once a Week</span>
              <h3 className="text-2xl font-bold text-gradely-900 mt-2 mb-3">Live Specialist Group Classes</h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                Join interactive masterclasses led by elite educators who specialize in breaking through high grade boundaries.
              </p>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" /> Exam technique walkthroughs & mark-scheme secrets.</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" /> Live Q&A, active problem solving, and peer accountability.</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" /> Access to session recordings, model answers, and summaries.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOR INDIVIDUALS & SCHOOLS ================= */}
      <section id="for-who" className="py-20 bg-[#F6F9FE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase text-gradely-500 tracking-widest mb-2">Designed For Success</h2>
            <p className="text-3xl font-extrabold text-gradely-900">Tailored For Students, Parents & Schools</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-gradely-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gradely-50 text-gradely-600 text-xs font-bold mb-4 border border-gradely-100">
                  <User className="w-3.5 h-3.5" /> For Students & Parents
                </div>
                <h3 className="text-2xl font-bold text-gradely-900 mb-3">Individual IGCSE Mastery</h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  Get elite private-tutor quality at a fraction of standard UK rates (£40/month instead of £40/hour). Parents receive weekly progress reports on diagnostics and estimated grades.
                </p>
              </div>
              <button
                onClick={() => openModal('individual')}
                className="w-full py-3.5 px-4 bg-gradely-900 hover:bg-black text-white rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
              >
                <span>Book for Individual</span>
                <ArrowRight className="w-4 h-4 text-accent-400" />
              </button>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gradely-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-50 text-accent-600 text-xs font-bold mb-4 border border-amber-100">
                  <Building className="w-3.5 h-3.5" /> For Schools & Educators
                </div>
                <h3 className="text-2xl font-bold text-gradely-900 mb-3">Institutional Grade Uplift</h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  Empower your teachers without overburdening them. Deploy our AI diagnostics and weekly expert intervention sessions across entire cohorts with central admin reporting.
                </p>
              </div>
              <button
                onClick={() => openModal('school')}
                className="w-full py-3.5 px-4 bg-gradely-500 hover:bg-gradely-600 text-white rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-md shadow-gradely-500/20"
              >
                <span>Book School Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TUTORS SECTION ================= */}
      <section id="tutors" className="py-20 bg-white border-t border-gradely-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase text-gradely-500 tracking-widest mb-2">Faculty of Specialists</h2>
            <p className="text-3xl font-extrabold text-gradely-900">Meet Our Specialist IGCSE Tutors</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#F8FAFF] rounded-2xl p-6 border border-gradely-100 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradely-500 text-white font-bold text-xl flex items-center justify-center mb-4">MP</div>
              <h4 className="text-lg font-bold text-gradely-900">Meghana Prakash</h4>
              <p className="text-xs font-semibold text-gradely-600 mb-3">Maths & English Specialist</p>
              <p className="text-xs text-slate-500">Core/Extended Maths mastery & analytical English frameworks.</p>
            </div>
            <div className="bg-[#F8FAFF] rounded-2xl p-6 border border-gradely-100 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradely-700 text-white font-bold text-xl flex items-center justify-center mb-4">MA</div>
              <h4 className="text-lg font-bold text-gradely-900">Muhammad Akanji</h4>
              <p className="text-xs font-semibold text-gradely-600 mb-3">Maths & Economics Specialist</p>
              <p className="text-xs text-slate-500">Quantitative problem-solving and micro/macroeconomic essays.</p>
            </div>
            <div className="bg-[#F8FAFF] rounded-2xl p-6 border border-gradely-100 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradely-600 text-white font-bold text-xl flex items-center justify-center mb-4">AI</div>
              <h4 className="text-lg font-bold text-gradely-900">Afolashade Imoyera</h4>
              <p className="text-xs font-semibold text-gradely-600 mb-3">Maths & Economics Specialist</p>
              <p className="text-xs text-slate-500">Data-response breakdown, exam timing, and mark schemes.</p>
            </div>
            <div className="bg-[#F8FAFF] rounded-2xl p-6 border border-gradely-100 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradely-900 text-white font-bold text-xl flex items-center justify-center mb-4">EO</div>
              <h4 className="text-lg font-bold text-gradely-900">Emmanuel Olaoye</h4>
              <p className="text-xs font-semibold text-gradely-600 mb-3">English & Literature Specialist</p>
              <p className="text-xs text-slate-500">Unseen prose/poetry, critical commentary, and A* vocabulary.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section id="pricing" className="py-20 bg-[#F6F9FE] border-t border-gradely-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border-2 border-gradely-500 p-8 sm:p-12 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradely-500 text-white text-xs font-bold px-5 py-1.5 rounded-bl-xl uppercase tracking-wider">
              Best Value
            </div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-100">
              <div>
                <h3 className="text-2xl font-bold text-gradely-900">All-Inclusive IGCSE Prep</h3>
                <p className="text-sm text-slate-500 mt-1">Full 24/7 AI Tutor Access + Weekly Live Masterclasses</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black text-gradely-900">£40</span>
                <span className="text-slate-500 font-medium">/ month</span>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 my-8">
              {['Unlimited 24/7 AI tutor access', 'Weekly live group masterclass', 'Cambridge & Edexcel past paper bank', 'Instant automated marking & explanations', 'Full masterclass video replays & notes', 'Cancel or change subjects anytime'].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-gradely-500" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => openModal('individual')}
              className="w-full py-4 bg-gradely-500 hover:bg-gradely-600 text-white font-bold text-base rounded-xl shadow-lg shadow-gradely-500/30 transition-all text-center"
            >
              Book a Free Call to Get Started
            </button>
          </div>
        </div>
      </section>

      {/* ================= FAQS ================= */}
      <section id="faqs" className="py-20 bg-white border-t border-gradely-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold uppercase text-gradely-500 tracking-widest mb-2">Got Questions?</h2>
            <p className="text-3xl font-extrabold text-gradely-900">Frequently Asked Questions</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How does the AI tutor complement the weekly live classes?",
                a: "The AI tutor is available 24/7 to solve homework blockers, explain mistakes, and drill past papers daily. During the weekly live session, your human specialist brings everything together, resolves tricky concepts, and teaches exam techniques and mark schemes."
              },
              {
                q: "Which exam boards are covered?",
                a: "Our curriculum and AI question banks specifically support both Cambridge Assessment International Education (CAIE) and Pearson Edexcel IGCSE syllabuses."
              },
              {
                q: "Can schools enroll entire cohorts?",
                a: "Yes! We provide schools with custom class schedules, teacher administration portals, and centralized progress tracking to monitor student performance across all classes."
              }
            ].map((faq, index) => (
              <div key={index} className="border border-gradely-100 rounded-2xl overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full p-5 text-left font-semibold text-gradely-900 flex justify-between items-center bg-[#F8FAFF] hover:bg-gradely-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${activeFaq === index ? 'rotate-180 text-gradely-500' : ''}`} />
                </button>
                {activeFaq === index && (
                  <div className="p-5 text-sm text-slate-600 bg-white border-t border-gradely-100 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-16 bg-gradely-900 text-white text-center relative overflow-hidden">
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-gradely-500/20 blur-[90px] rounded-full pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Start Your Journey to Straight A*s Today</h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Book a 10-minute call with an Expert Learning Advisor to pick your subjects and schedule your first session.
          </p>
          <button
            onClick={() => openModal('individual')}
            className="inline-flex items-center gap-2 bg-gradely-500 hover:bg-gradely-400 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-gradely-500/40 transition-all hover:scale-105"
          >
            <span>Book a Call</span>
            <ArrowRight className="w-5 h-5 text-accent-400" />
          </button>
        </div>
      </section>

      {/* ================= MULTI-STEP LEAD CAPTURE MODAL ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-gradely-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-gradely-100 overflow-hidden relative animate-in fade-in zoom-in-95">

            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="p-6 border-b border-gradely-100 bg-[#F8FAFF]">
              <span className="text-xs font-bold uppercase text-gradely-600 tracking-wider">Book a Strategy Call</span>
              <h3 className="text-lg font-bold text-gradely-900 mt-1">
                {currentStep === 1 && 'Step 1: Who is this booking for?'}
                {currentStep === 2 && (userType === 'individual' ? 'Step 2: Student Details' : 'Step 2: School Details')}
                {currentStep === 3 && 'Step 3: Choose IGCSE Subjects'}
                {currentStep === 4 && 'Step 4: Contact & Preferred Slot'}
                {currentStep === 5 && 'Booking Confirmed'}
              </h3>
              <div className="w-full bg-slate-200 h-1.5 rounded-full mt-4 overflow-hidden">
                <div
                  className="bg-gradely-500 h-full transition-all duration-300"
                  style={{ width: `${(currentStep / 4) * 100}%` }}
                />
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {currentStep === 1 && (
                <div className="space-y-4">
                  <p className="text-sm text-slate-600 font-medium">Who are you booking this session for?</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div
                      onClick={() => setUserType('individual')}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all text-center ${userType === 'individual' ? 'border-gradely-500 bg-gradely-50/60' : 'border-slate-200'}`}
                    >
                      <User className={`w-6 h-6 mx-auto mb-2 ${userType === 'individual' ? 'text-gradely-600' : 'text-slate-700'}`} />
                      <span className="block text-xs font-bold text-slate-900">Individual / Parent</span>
                    </div>
                    <div
                      onClick={() => setUserType('school')}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all text-center ${userType === 'school' ? 'border-gradely-500 bg-gradely-50/60' : 'border-slate-200'}`}
                    >
                      <Building className={`w-6 h-6 mx-auto mb-2 ${userType === 'school' ? 'text-gradely-600' : 'text-slate-700'}`} />
                      <span className="block text-xs font-bold text-slate-900">School / Institution</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="w-full py-3.5 bg-gradely-500 hover:bg-gradely-600 text-white rounded-xl font-bold text-sm shadow-md transition-all mt-4"
                  >
                    Continue
                  </button>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  {userType === 'individual' ? (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Your Full Name (or Parent's Name)</label>
                        <input
                          type="text"
                          value={nameOrSchool}
                          onChange={(e) => setNameOrSchool(e.target.value)}
                          placeholder="e.g. Sarah Jenkins"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-gradely-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Current Student Year</label>
                        <select
                          value={extraInfo}
                          onChange={(e) => setExtraInfo(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-gradely-500"
                        >
                          <option value="Year 10">Year 10 (IGCSE)</option>
                          <option value="Year 11">Year 11 (IGCSE Exam Year)</option>
                          <option value="Private Candidate">Private Candidate</option>
                        </select>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">School Name</label>
                        <input
                          type="text"
                          value={nameOrSchool}
                          onChange={(e) => setNameOrSchool(e.target.value)}
                          placeholder="e.g. St. Andrews International School"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-gradely-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Your Role / Designation</label>
                        <input
                          type="text"
                          value={extraInfo}
                          onChange={(e) => setExtraInfo(e.target.value)}
                          placeholder="e.g. Principal / Head of Secondary"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-gradely-500"
                        />
                      </div>
                    </>
                  )}
                  <div className="flex gap-2 pt-2">
                    <button onClick={() => setCurrentStep(1)} className="w-1/3 py-2.5 border border-slate-300 rounded-xl text-slate-700 font-semibold text-sm">Back</button>
                    <button onClick={() => setCurrentStep(3)} className="w-2/3 py-2.5 bg-gradely-500 hover:bg-gradely-600 text-white rounded-xl font-bold text-sm">Continue</button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <p className="text-sm text-slate-600 font-medium">Select subjects you need tutoring in:</p>
                  <div className="grid grid-cols-1 gap-2 text-sm">
                    {[
                      'IGCSE Mathematics (Core & Extended)',
                      'IGCSE English Language & Literature',
                      'IGCSE Economics & Business',
                      'IGCSE Sciences (Physics, Chemistry, Biology)'
                    ].map(subj => (
                      <label key={subj} className="flex items-center gap-3 p-2.5 border border-slate-200 rounded-xl hover:bg-[#F8FAFF] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={subjects.includes(subj)}
                          onChange={() => toggleSubject(subj)}
                          className="rounded text-gradely-600 focus:ring-gradely-500 w-4 h-4"
                        />
                        <span>{subj}</span>
                      </label>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button onClick={() => setCurrentStep(2)} className="w-1/3 py-2.5 border border-slate-300 rounded-xl text-slate-700 font-semibold text-sm">Back</button>
                    <button onClick={() => setCurrentStep(4)} className="w-2/3 py-2.5 bg-gradely-500 hover:bg-gradely-600 text-white rounded-xl font-bold text-sm">Continue</button>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <form onSubmit={handleFormSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-gradely-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+44 7123 456789"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-gradely-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Preferred Date</label>
                      <input
                        type="date"
                        required
                        min={todayDate}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-gradely-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Preferred Time Slot</label>
                      <select
                        required
                        value={preferredTimeSlot}
                        onChange={(e) => setPreferredTimeSlot(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-gradely-500"
                      >
                        <option value="" disabled>Select time</option>
                        <option value="09:00 AM - 10:00 AM">09:00 AM - 10:00 AM</option>
                        <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                        <option value="11:00 AM - 12:00 PM">11:00 AM - 12:00 PM</option>
                        <option value="12:00 PM - 01:00 PM">12:00 PM - 01:00 PM</option>
                        <option value="01:00 PM - 02:00 PM">01:00 PM - 02:00 PM</option>
                        <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                        <option value="03:00 PM - 04:00 PM">03:00 PM - 04:00 PM</option>
                        <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                        <option value="05:00 PM - 06:00 PM">05:00 PM - 06:00 PM</option>
                        <option value="06:00 PM - 07:00 PM">06:00 PM - 07:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3">
                    <button type="button" onClick={() => setCurrentStep(3)} className="w-1/3 py-2.5 border border-slate-300 rounded-xl text-slate-700 font-semibold text-sm">Back</button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-2/3 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <span>Confirm & Book Call</span>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {currentStep === 5 && (
                <div className="text-center py-6">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-gradely-900 mb-2">Call Scheduled!</h4>
                  <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                    Thank you! We have reserved your call for <strong>{preferredDate} ({preferredTimeSlot})</strong>. An advisor will reach out to you via WhatsApp/Email to confirm your session.
                  </p>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-2.5 bg-gradely-900 text-white rounded-xl text-sm font-semibold hover:bg-black"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}