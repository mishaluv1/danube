import { useState, useRef, useEffect } from 'react';
import { Check, ChevronDown } from 'lucide-react';

/**
 * Modern accessible custom select dropdown.
 * Replaces native <select> with a styled, animated list.
 *
 * Props:
 *  - value:    current selected value
 *  - onChange: (value) => void
 *  - options:   [{ value, label }]  (or array of strings)
 *  - placeholder: string
 *  - className: extra classes for the trigger
 *  - ariaLabel: accessibility label
 */
export default function CustomSelect({
    value,
    onChange,
    options = [],
    placeholder = 'Select…',
    className = '',
    ariaLabel = 'Select',
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    const opts = options.map((o) =>
        typeof o === 'string' ? { value: o, label: o } : o
    );

    const selected = opts.find((o) => String(o.value) === String(value));

    useEffect(() => {
        if (!open) return;
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        };
        const esc = (e) => e.key === 'Escape' && setOpen(false);
        document.addEventListener('mousedown', handler);
        document.addEventListener('keydown', esc);
        return () => {
            document.removeEventListener('mousedown', handler);
            document.removeEventListener('keydown', esc);
        };
    }, [open]);

    return (
        <div className={`cs ${className}`} ref={ref}>
            <button
                type="button"
                className={`cs-trigger ${open ? 'open' : ''}`}
                onClick={() => setOpen((o) => !o)}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label={ariaLabel}
            >
                <span className="cs-value">{selected ? selected.label : placeholder}</span>
                <ChevronDown size={16} className={`cs-caret ${open ? 'open' : ''}`} />
            </button>
            {open && (
                <>
                    <div className="cs-backdrop" onClick={() => setOpen(false)} />
                    <ul className="cs-menu" role="listbox">
                        {opts.map((o) => {
                            const active = String(o.value) === String(value);
                            return (
                                <li key={String(o.value)} role="option" aria-selected={active}>
                                    <button
                                        type="button"
                                        className={`cs-option ${active ? 'active' : ''}`}
                                        onClick={() => {
                                            onChange(o.value);
                                            setOpen(false);
                                        }}
                                    >
                                        <span>{o.label}</span>
                                        {active && <Check size={16} className="cs-check" />}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </>
            )}
        </div>
    );
}
