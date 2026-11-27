'use client';
// src/components/wedding/OrderForm.jsx
//
// Form đặt thiệp dùng chung cho popup (Header), section "Đặt thiệp" và trang Liên hệ.
//   initial   - điền sẵn { template, plan } (vd khách bấm "Chọn mẫu này" ở một mẫu thiệp)
//   onSuccess - gọi sau khi gửi thành công (popup dùng để tự đóng)
import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useI18n } from '../../i18n';
import { useProjects } from '../../hooks/useProjects';
import { submitOrder } from '../../utils/submitConsultation';

const EMPTY = { customer_name: '', phone: '', couple: '', wedding_date: '', template: '', plan: '', note: '', website: '' };

const fieldClass =
    'w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-[14px] text-ink placeholder:text-ink-muted/70 transition focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200';
const labelClass = 'mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-soft';

const OrderForm = ({ initial, onSuccess, idPrefix = 'order', className = '' }) => {
    const { t, tm } = useI18n();
    const templates = useProjects();
    const plans = tm('home.pricing.plans');
    const [form, setForm] = useState({ ...EMPTY, ...initial });
    const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

    const initialTemplate = initial?.template || '';
    const initialPlan = initial?.plan || '';
    // Popup mở lại với mẫu / gói khác -> cập nhật lựa chọn, giữ nguyên phần khách đã gõ
    useEffect(() => {
        setForm((prev) => ({ ...prev, template: initialTemplate || prev.template, plan: initialPlan || prev.plan }));
    }, [initialTemplate, initialPlan]);

    const templateNames = useMemo(() => {
        const names = templates.map((item) => item.name).filter(Boolean);
        // Mẫu được điền sẵn nhưng không còn trong danh sách vẫn phải chọn được
        return form.template && !names.includes(form.template) ? [form.template, ...names] : names;
    }, [templates, form.template]);

    const update = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (status === 'sending') return;
        setStatus('sending');
        try {
            const response = await submitOrder(form);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            setStatus('success');
            setForm({ ...EMPTY });
            onSuccess?.();
        } catch (error) {
            console.error('Không gửi được form đặt thiệp:', error);
            setStatus('error');
        }
    };

    const sending = status === 'sending';

    return (
        <form onSubmit={handleSubmit} className={`space-y-4 ${className}`} noValidate={false}>
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${idPrefix}-name`} className={labelClass}>{t('form.name')}</label>
                    <input id={`${idPrefix}-name`} name="customer_name" type="text" required autoComplete="name"
                        value={form.customer_name} onChange={update} placeholder={t('form.namePlaceholder')} className={fieldClass} />
                </div>
                <div>
                    <label htmlFor={`${idPrefix}-phone`} className={labelClass}>{t('form.phone')}</label>
                    <input id={`${idPrefix}-phone`} name="phone" type="tel" required autoComplete="tel" inputMode="tel"
                        pattern="[0-9+ .\(\)\-]{8,20}" value={form.phone} onChange={update}
                        placeholder={t('form.phonePlaceholder')} className={fieldClass} />
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${idPrefix}-couple`} className={labelClass}>{t('form.couple')}</label>
                    <input id={`${idPrefix}-couple`} name="couple" type="text" value={form.couple} onChange={update}
                        placeholder={t('form.couplePlaceholder')} className={fieldClass} />
                </div>
                <div>
                    <label htmlFor={`${idPrefix}-date`} className={labelClass}>{t('form.weddingDate')}</label>
                    <input id={`${idPrefix}-date`} name="wedding_date" type="date" value={form.wedding_date} onChange={update}
                        className={`${fieldClass} ${form.wedding_date ? '' : 'text-ink-muted/70'}`} />
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${idPrefix}-template`} className={labelClass}>{t('form.template')}</label>
                    <select id={`${idPrefix}-template`} name="template" value={form.template} onChange={update} className={`${fieldClass} cursor-pointer`}>
                        <option value="">{t('form.templateAny')}</option>
                        {templateNames.map((name) => <option key={name} value={name}>{name}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${idPrefix}-plan`} className={labelClass}>{t('form.plan')}</label>
                    <select id={`${idPrefix}-plan`} name="plan" value={form.plan} onChange={update} className={`${fieldClass} cursor-pointer`}>
                        <option value="">{t('form.planAny')}</option>
                        {plans.map((plan) => <option key={plan.key} value={plan.name}>{plan.name}</option>)}
                    </select>
                </div>
            </div>

            <div>
                <label htmlFor={`${idPrefix}-note`} className={labelClass}>{t('form.note')}</label>
                <textarea id={`${idPrefix}-note`} name="note" rows={3} value={form.note} onChange={update}
                    placeholder={t('form.notePlaceholder')} className={`${fieldClass} resize-none`} />
            </div>

            {status === 'success' && (
                <p role="status" className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[14px] text-emerald-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none" />{t('form.success')}
                </p>
            )}
            {status === 'error' && (
                <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 flex-none" />{t('form.error')}
                </p>
            )}

            <button type="submit" disabled={sending}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-[15px] font-semibold text-white shadow-soft transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60">
                {sending && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
                {sending ? t('form.submitting') : t('form.submitNow')}
            </button>
            <p className="text-center text-[12px] text-ink-muted">{t('form.privacyNote')}</p>

            {/* Ô bẫy bot spam: người thật không thấy và không điền; server bỏ qua form nào có điền ô này */}
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor={`${idPrefix}-website`}>Website</label>
                <input id={`${idPrefix}-website`} name="website" type="text" tabIndex={-1} autoComplete="off"
                    value={form.website} onChange={update} />
            </div>
        </form>
    );
};

export default OrderForm;
