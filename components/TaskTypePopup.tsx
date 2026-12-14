'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { TASK_TYPE_STORAGE_KEY } from './Nav';

export interface TaskTypeOption {
  id: 'aim' | 'classic';
  label: string;
  description: string;
  href: '/' | '/classic';
}

interface TaskTypePopupProps {
  heading: string;
  subheading: string;
  options: TaskTypeOption[];
  switchHint: string;
}

export default function TaskTypePopup({ heading, subheading, options, switchHint }: TaskTypePopupProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [show, setShow] = useState(false);

  const currentId: 'aim' | 'classic' = pathname.startsWith('/classic') ? 'classic' : 'aim';

  useEffect(() => {
    try {
      if (!localStorage.getItem(TASK_TYPE_STORAGE_KEY)) setShow(true);
    } catch { /* ignore */ }
  }, []);

  const choose = (opt: TaskTypeOption) => {
    try { localStorage.setItem(TASK_TYPE_STORAGE_KEY, opt.id); } catch { /* ignore */ }
    setShow(false);
    if (opt.id !== currentId) router.push(opt.href);
  };

  // Dismiss without choosing: remember the task type of the page they're on.
  const dismiss = () => {
    try { localStorage.setItem(TASK_TYPE_STORAGE_KEY, currentId); } catch { /* ignore */ }
    setShow(false);
  };

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') dismiss(); }
    if (show) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tt-popup-heading"
      onClick={dismiss}
      style={{
        position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', padding: '20px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '560px', background: 'var(--color-bg-surface)',
          border: '1px solid var(--color-border-default)', borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-card)', padding: '28px', position: 'relative',
        }}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={dismiss}
          style={{ position: 'absolute', top: '14px', right: '14px', background: 'transparent', border: 'none', color: 'var(--color-text-muted)', fontSize: '1.25rem', cursor: 'pointer', lineHeight: 1 }}
        >
          ✕
        </button>
        <div style={{ fontSize: '2rem', marginBottom: '8px' }} aria-hidden="true">🐝</div>
        <h2 id="tt-popup-heading" style={{ margin: '0 0 6px', fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>
          {heading}
        </h2>
        <p style={{ margin: '0 0 20px', color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          {subheading}
        </p>

        <div style={{ display: 'grid', gap: '12px' }}>
          {options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => choose(opt)}
              style={{
                display: 'block', width: '100%', textAlign: 'left', cursor: 'pointer',
                background: 'var(--color-bg-base)', border: '1px solid var(--color-border-default)',
                borderRadius: 'var(--radius-md)', padding: '16px 18px', transition: 'border-color 0.15s, background 0.15s',
              }}
            >
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-amber-400)', marginBottom: '4px' }}>
                {opt.label} <span aria-hidden="true">→</span>
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                {opt.description}
              </div>
            </button>
          ))}
        </div>

        <p style={{ margin: '18px 0 0', color: 'var(--color-text-muted)', fontSize: '0.8125rem' }}>
          {switchHint}
        </p>
      </div>
    </div>
  );
}
