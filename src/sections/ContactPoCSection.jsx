import React, { useEffect, useRef, useState } from 'react';
import {
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Send,
  Building2,
  User,
  MessageCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/ui';
import { AutoTerms } from '../components/Term';

const INITIAL_FORM = {
  name: '',
  company: '',
  email: '',
  role: '',
  sector: '',
  interest: '',
  challenge: '',
  consent: false,
};

const INPUT_CLASS =
  'w-full bg-[#050507] border border-white/[0.12] rounded-md px-4 py-3 text-white placeholder-gray-500 focus:border-[#00e9fa] outline-none transition-colors';

const LABEL_CLASS = 'block text-xs font-mono uppercase tracking-[0.15em] text-gray-400 mb-2';

const COPY = {
  es: {
    subtitle: 'Respuesta clara, sin tecnicismos',
    title: 'Hablemos de tu proyecto',
    commitmentTitle: 'Qué pasa después de escribirnos',
    commitmentDesc: 'Leemos tu mensaje y te respondemos en menos de 24 horas hábiles con el siguiente paso: una llamada corta, una cotización o una propuesta clara.',
    channelLabel: 'Correo',
    channelValue: 'contacto@xlerion.com.co',
    hqLabel: 'Ubicación',
    hqValue: 'Bogotá, Colombia (atendemos todo el país)',
    slaLabel: 'Tiempo de respuesta',
    slaValue: 'Menos de 24 horas hábiles',
    ndaLabel: 'Confidencialidad',
    ndaValue: 'Si tu proyecto requiere confidencialidad, podemos firmar un acuerdo (NDA) antes de revisar información sensible.',
    formTitle: 'Cuéntanos qué necesitas',
    formSubtitle: 'Con esto nos basta para entender tu caso y responderte bien.',
    name: 'Nombre',
    company: 'Empresa (opcional)',
    email: 'Correo',
    challenge: '¿Qué necesitas o qué problema quieres resolver?',
    namePh: 'Tu nombre',
    companyPh: 'Nombre de tu empresa',
    emailPh: 'tu@correo.com',
    challengePh: 'Ej: Necesito una página web para mi negocio / Quiero automatizar un proceso / Quiero una cotización para una app...',
    consent: 'Autorizo el tratamiento de mis datos personales conforme a la Política de Tratamiento de Datos de Xlerion, en cumplimiento de la Ley 1581 de 2012 y el Decreto 1377 de 2013 de la República de Colombia.',
    submit: 'Enviar y agendar diagnóstico',
    submitting: 'Enviando...',
    successTicket: 'Mensaje recibido',
    successTitle: '¡Listo! Recibimos tu mensaje',
    successThanks: 'Gracias,',
    successArchitect: 'Te responderemos en menos de 24 horas hábiles con el siguiente paso.',
    contactEmail: 'contacto@xlerion.com.co',
    contactLocation: 'Bogotá, Colombia',
    contactSla: 'Menos de 24 horas hábiles',
    legalNotice: 'Política de Tratamiento de Datos (Ley 1581 de 2012) | © 2026 Xlerion',
    sendError: 'No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos a contacto@xlerion.com.co.',
    connectionError: 'Error de conexión. Revisa tu internet e intenta de nuevo.',
    whatsapp: 'Escribir por WhatsApp',
  },
  en: {
    subtitle: 'Clear answers, no jargon',
    title: "Let's talk about your project",
    commitmentTitle: 'What happens next',
    commitmentDesc: 'We read your message and reply within 24 business hours with the next step: a short call, a quote, or a clear proposal.',
    channelLabel: 'Email',
    channelValue: 'contacto@xlerion.com.co',
    hqLabel: 'Location',
    hqValue: 'Bogotá, Colombia (serving nationwide)',
    slaLabel: 'Response time',
    slaValue: 'Under 24 business hours',
    ndaLabel: 'Confidentiality',
    ndaValue: 'If your project requires confidentiality, we can sign an NDA before reviewing sensitive information.',
    formTitle: 'Tell us what you need',
    formSubtitle: 'This is enough for us to understand your case and reply properly.',
    name: 'Name',
    company: 'Company (optional)',
    email: 'Email',
    challenge: 'What do you need or what problem do you want to solve?',
    namePh: 'Your name',
    companyPh: 'Your company name',
    emailPh: 'you@email.com',
    challengePh: 'E.g.: I need a website for my business / I want to automate a process / I need a quote for an app...',
    consent: 'I authorize the processing of my personal data in accordance with Xlerion\'s Data Processing Policy, in compliance with Law 1581 of 2012 and Decree 1377 of 2013 of Colombia.',
    submit: 'Send and book a diagnostic',
    submitting: 'Sending...',
    successTicket: 'Message received',
    successTitle: 'Done! We received your message',
    successThanks: 'Thank you,',
    successArchitect: 'We will reply within 24 business hours with the next step.',
    contactEmail: 'contacto@xlerion.com.co',
    contactLocation: 'Bogotá, Colombia',
    contactSla: 'Under 24 business hours',
    legalNotice: 'Data Processing Policy (Law 1581 of 2012) | © 2026 Xlerion',
    sendError: 'We could not send your message. Try again or email contacto@xlerion.com.co.',
    connectionError: 'Connection error. Check your internet and try again.',
    whatsapp: 'Chat on WhatsApp',
  },
};

export default function ContactPoCSection() {
  const { lang } = useLanguage();
  const c = COPY[lang] || COPY.es;

  const [formData, setFormData] = useState(() => ({ ...INITIAL_FORM }));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [ticketId, setTicketId] = useState('');
  const timerRef = useRef(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    const applyPrefill = (detail) => {
      if (!detail) return;
      setFormData((prev) => ({
        ...prev,
        sector: detail.sector || prev.sector,
        challenge: detail.challenge ? String(detail.challenge) : prev.challenge,
      }));
    };
    const handler = (e) => applyPrefill(e.detail);
    window.addEventListener('xlerion:poc-prefill', handler);
    if (window.__xlerion_poc_prefill) {
      applyPrefill(window.__xlerion_poc_prefill);
      window.__xlerion_poc_prefill = null;
    }
    return () => window.removeEventListener('xlerion:poc-prefill', handler);
  }, [lang]);

  const setField = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setErrorMessage('');
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!formData.name.trim() || !formData.email.trim() || !formData.challenge.trim()) {
      setErrorMessage(lang === 'en' ? 'Please complete name, email and your need.' : 'Completa nombre, correo y lo que necesitas.');
      return;
    }
    if (!formData.consent) {
      setErrorMessage(lang === 'en' ? 'You must accept the data processing policy before sending.' : 'Debes aceptar la política de tratamiento de datos antes de enviar.');
      return;
    }
    setErrorMessage('');

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setTicketId(data.ticketId || 'XLR-' + Date.now());
        setIsSuccess(true);
      } else {
        setErrorMessage(lang === 'es' && data.error ? data.error : c.sendError);
      }
    } catch {
      setErrorMessage(c.connectionError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewQuery = () => {
    setFormData(INITIAL_FORM);
    setTicketId('');
    setIsSuccess(false);
  };

  return (
    <section id="contacto" className="relative py-24 md:py-32 lg:py-36 px-6 md:px-10 lg:px-14 max-w-[90rem] mx-auto overflow-hidden">
      <div data-reveal>
        <SectionHeader title={c.title} subtitle={c.subtitle} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div data-reveal className="stagger-1 lg:col-span-4 space-y-8">
          <div className="bg-white/[0.02] border border-white/[0.12] rounded-2xl p-6 md:p-8 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#00e9fa]/[0.06] border border-[#00e9fa]/20 flex items-center justify-center shrink-0">
                <ShieldCheck size={18} className="text-[#00e9fa]" />
              </div>
              <h3 className="text-sm font-semibold text-white">{c.commitmentTitle}</h3>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">{<AutoTerms text={c.commitmentDesc} />}</p>
          </div>

          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <Mail size={16} className="text-[#00e9fa] mt-0.5 shrink-0" />
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-[0.15em] text-gray-500 mb-1">{c.channelLabel}</span>
                <a href={`mailto:${c.contactEmail}`} className="text-sm text-white hover:text-[#00e9fa] transition-colors">{c.contactEmail}</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin size={16} className="text-[#00e9fa] mt-0.5 shrink-0" />
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-[0.15em] text-gray-500 mb-1">{c.hqLabel}</span>
                <span className="text-sm text-white">{c.contactLocation}</span>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Clock size={16} className="text-[#00e9fa] mt-0.5 shrink-0" />
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-[0.15em] text-gray-500 mb-1">{c.slaLabel}</span>
                <span className="text-sm text-white font-mono">{c.contactSla}</span>
              </div>
            </div>
            <a href="https://wa.me/573222550163?text=Hola%20Xlerion%2C%20quiero%20hablar%20sobre%20un%20proyecto" target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-[#00e9fa]/60 text-[#00e9fa] px-5 py-3 text-sm hover:bg-[#00e9fa] hover:text-black transition-colors">
              <MessageCircle size={16} /> {c.whatsapp}
            </a>
          </div>

          <div className="pt-6 border-t border-white/[0.08] space-y-3">
            <p className="text-[11px] text-gray-500 leading-relaxed"><strong className="text-gray-400">{c.ndaLabel}:</strong> {<AutoTerms text={c.ndaValue} />}</p>
            <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-gray-600 leading-relaxed">{c.legalNotice}</p>
          </div>
        </div>

        <div data-reveal className="stagger-2 lg:col-span-8">
          <div className="bg-white/[0.02] border border-white/[0.12] rounded-2xl p-6 md:p-10">
            <div className="mb-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00e9fa] mb-2">{c.formTitle}</p>
              <p className="text-sm text-gray-500">{c.formSubtitle}</p>
            </div>

            {isSuccess ? (
              <div className="py-10 text-center space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00e9fa]">{c.successTicket}: {ticketId}</p>
                <h3 className="text-2xl font-semibold text-white">{c.successTitle}</h3>
                <p className="text-gray-300">{c.successThanks} <span className="text-white font-medium">{formData.name}</span>.</p>
                <p className="text-gray-400 max-w-xl mx-auto">{c.successArchitect}</p>
                <button type="button" onClick={handleNewQuery} className="mt-4 inline-flex items-center justify-center rounded-full border border-[#00e9fa]/60 text-[#00e9fa] px-5 py-2.5 text-sm hover:bg-[#00e9fa] hover:text-black transition-colors">
                  {lang === 'en' ? 'Send another message' : 'Enviar otro mensaje'}
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={LABEL_CLASS}><User size={11} className="inline mr-2 -mt-0.5" />{c.name}</label>
                    <input type="text" required value={formData.name} onChange={setField('name')} placeholder={c.namePh} className={INPUT_CLASS} />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}><Building2 size={11} className="inline mr-2 -mt-0.5" />{c.company}</label>
                    <input type="text" value={formData.company} onChange={setField('company')} placeholder={c.companyPh} className={INPUT_CLASS} />
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}><Mail size={11} className="inline mr-2 -mt-0.5" />{c.email}</label>
                  <input type="email" required value={formData.email} onChange={setField('email')} placeholder={c.emailPh} className={INPUT_CLASS} />
                </div>

                <div>
                  <label className={LABEL_CLASS}>{c.challenge}</label>
                  <textarea rows={5} required value={formData.challenge} onChange={setField('challenge')} placeholder={c.challengePh} className={INPUT_CLASS + ' resize-y min-h-[140px]'} />
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <input id="poc-consent" type="checkbox" checked={formData.consent} onChange={setField('consent')} className="mt-1 h-4 w-4 accent-[#00e9fa]" />
                  <label htmlFor="poc-consent" className="text-[11px] font-mono text-gray-400 leading-relaxed cursor-pointer">
                    {c.consent}{' '}
                    <a href="/legal/privacidad" target="_blank" rel="noopener" className="text-[#00e9fa] underline underline-offset-2">
                      {lang === 'en' ? 'View policy' : 'Ver política'}
                    </a>
                  </label>
                </div>

                {errorMessage && <p className="text-sm text-red-400 bg-red-500/10 border border-red-400/20 rounded-lg px-3 py-2">{errorMessage}</p>}

                <button type="submit" disabled={isSubmitting} className="xl-btn-primary w-full flex justify-center items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed">
                  {isSubmitting ? c.submitting : c.submit} <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
