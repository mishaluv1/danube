import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays, X } from 'lucide-react';

const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function startOfDay(d) {
    const c = new Date(d);
    c.setHours(0, 0, 0, 0);
    return c;
}

function isSameDay(a, b) {
    return a && b &&
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate();
}

function isInRange(day, start, end) {
    if (!start || !end) return false;
    const t = day.getTime();
    return t > start.getTime() && t < end.getTime();
}

function buildMonth(year, month) {
    const first = new Date(year, month, 1);
    const startOffset = first.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
        cells.push(new Date(year, month, d));
    }
    const trailing = (7 - (cells.length % 7)) % 7;
    for (let i = 0; i < trailing; i++) cells.push(null);
    return cells;
}

function fmtDate(d) {
    if (!d) return '';
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function fmtDisplay(d) {
    if (!d) return '';
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function fmtDisplayLong(d) {
    if (!d) return '';
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function addDays(d, n) {
    const c = startOfDay(d);
    c.setDate(c.getDate() + n);
    return c;
}

function nextSaturday(d) {
    const c = startOfDay(d);
    const day = c.getDay();
    const diff = (6 - day + 7) % 7 || 7;
    c.setDate(c.getDate() + diff);
    return c;
}

/**
 * Modern premium date-range calendar picker.
 * Props:
 *  - value: { start: Date|null, end: Date|null }
 *  - onChange: ({ start, end }) => void
 *  - minDate: Date (default today)
 *  - onClose: () => void
 */
export default function Calendar({ value, onChange, minDate, onClose }) {
    const today = startOfDay(minDate || new Date());

    const [view, setView] = useState(() => {
        const base = value?.start || today;
        return { year: base.getFullYear(), month: base.getMonth() };
    });
    const [pendingStart, setPendingStart] = useState(value?.start || null);
    const [pendingEnd, setPendingEnd] = useState(value?.end || null);
    const [hoverDay, setHoverDay] = useState(null);
    const wrapRef = useRef(null);

    useEffect(() => {
        setPendingStart(value?.start || null);
        setPendingEnd(value?.end || null);
    }, [value]);

    useEffect(() => {
        const handler = (e) => {
            if (wrapRef.current && !wrapRef.current.contains(e.target)) onClose?.();
        };
        const esc = (e) => e.key === 'Escape' && onClose?.();
        document.addEventListener('mousedown', handler);
        document.addEventListener('keydown', esc);
        return () => {
            document.removeEventListener('mousedown', handler);
            document.removeEventListener('keydown', esc);
        };
    }, [onClose]);

    const prevMonth = () => {
        setView((v) => {
            const m = v.month - 1;
            return m < 0 ? { year: v.year - 1, month: 11 } : { ...v, month: m };
        });
    };

    const nextMonth = () => {
        setView((v) => {
            const m = v.month + 1;
            return m > 11 ? { year: v.year + 1, month: 0 } : { ...v, month: m };
        });
    };

    const canGoPrev = () => {
        if (view.year > today.getFullYear()) return true;
        if (view.year === today.getFullYear() && view.month > today.getMonth()) return true;
        return false;
    };

    const handleDayClick = (day) => {
        if (!pendingStart || (pendingStart && pendingEnd)) {
            setPendingStart(day);
            setPendingEnd(null);
            onChange?.({ start: day, end: null });
        } else if (day < pendingStart) {
            setPendingStart(day);
            onChange?.({ start: day, end: null });
        } else {
            setPendingEnd(day);
            onChange?.({ start: pendingStart, end: day });
        }
    };

    const applyPreset = (start, end) => {
        setPendingStart(start);
        setPendingEnd(end);
        onChange?.({ start, end });
    };

    const nights = (() => {
        if (pendingStart && pendingEnd) {
            return Math.round((pendingEnd - pendingStart) / 86400000);
        }
        return 0;
    })();

    // For hover preview of range
    const previewEnd = pendingStart && !pendingEnd && hoverDay && hoverDay > pendingStart ? hoverDay : pendingEnd;

    const presets = [
        { label: 'Today', get: () => [today, today] },
        { label: 'Tomorrow', get: () => [addDays(today, 1), addDays(today, 1)] },
        { label: 'This weekend', get: () => [nextSaturday(today), addDays(nextSaturday(today), 1)] },
        { label: '1 week', get: () => [today, addDays(today, 7)] },
    ];

    const renderMonth = (offset) => {
        const m = view.month + offset;
        const year = m < 0 ? view.year - 1 : m > 11 ? view.year + 1 : view.year;
        const month = ((m % 12) + 12) % 12;
        const cells = buildMonth(year, month);
        return (
            <div className="cal-month" key={`${year}-${month}`}>
                <div className="cal-month-label">{MONTHS[month]} {year}</div>
                <div className="cal-weekdays">
                    {WEEKDAYS.map((w) => <span key={w} className="cal-weekday">{w}</span>)}
                </div>
                <div className="cal-grid">
                    {cells.map((day, i) => {
                        if (!day) return <span key={`b${i}`} className="cal-cell cal-blank" />;
                        const isPast = day < today;
                        const isStart = isSameDay(day, pendingStart);
                        const isEnd = isSameDay(day, previewEnd);
                        const inRange = isInRange(day, pendingStart, previewEnd);
                        const isHoverBridge = pendingStart && !pendingEnd && hoverDay && hoverDay > pendingStart &&
                            day > pendingStart && day <= hoverDay;
                        return (
                            <div
                                key={fmtDate(day)}
                                className={`cal-cell ${isStart ? 'is-start' : ''} ${isEnd ? 'is-end' : ''} ${(inRange || isHoverBridge) ? 'in-range' : ''}`}
                                onMouseEnter={() => setHoverDay(day)}
                            >
                                <button
                                    type="button"
                                    className="cal-day"
                                    onClick={() => !isPast && handleDayClick(day)}
                                    disabled={isPast}
                                    aria-label={day.toDateString()}
                                >
                                    {day.getDate()}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <div className="cal" ref={wrapRef}>
            <div className="cal-backdrop" onClick={onClose} />
            <div className="cal-panel" role="dialog" aria-label="Date range picker">
                <button type="button" className="cal-close" onClick={onClose} aria-label="Close calendar">
                    <X size={18} />
                </button>

                <div className="cal-header">
                    <div className="cal-title">
                        <CalendarDays size={18} />
                        <span>{pendingStart ? fmtDisplayLong(pendingStart) : 'Select check-in'}</span>
                    </div>
                    {pendingStart && (
                        <div className="cal-range-display">
                            <span className="cal-range-arrow">→</span>
                            <span>{pendingEnd ? fmtDisplayLong(pendingEnd) : 'Select check-out'}</span>
                        </div>
                    )}
                    {nights > 0 && <span className="cal-nights">{nights} night{nights > 1 ? 's' : ''}</span>}
                </div>

                <div className="cal-presets">
                    {presets.map((p) => {
                        const [s, e] = p.get();
                        const active = isSameDay(pendingStart, s) && isSameDay(pendingEnd, e);
                        return (
                            <button
                                key={p.label}
                                type="button"
                                className={`cal-preset ${active ? 'active' : ''}`}
                                onClick={() => applyPreset(s, e)}
                            >
                                {p.label}
                            </button>
                        );
                    })}
                </div>

                <div className="cal-months">
                    <button
                        type="button"
                        className="cal-nav-btn cal-nav-prev"
                        onClick={prevMonth}
                        disabled={!canGoPrev()}
                        aria-label="Previous month"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    {renderMonth(0)}
                    <div className="cal-month-divider" />
                    {renderMonth(1)}
                    <button
                        type="button"
                        className="cal-nav-btn cal-nav-next"
                        onClick={nextMonth}
                        aria-label="Next month"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>

                <div className="cal-footer">
                    <button
                        type="button"
                        className="cal-clear"
                        onClick={() => { setPendingStart(null); setPendingEnd(null); onChange?.({ start: null, end: null }); }}
                    >
                        Clear dates
                    </button>
                    <button type="button" className="cal-done" onClick={onClose}>
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
}

export { fmtDate, fmtDisplay };
