import React, { useEffect } from 'react';


export default function Notification({ open, message, type = 'success', onClose }) {
    useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => onClose && onClose(), 3000);
    return () => clearTimeout(t);
}, [open]);


if (!open) return null;
    const bg = type === 'error' ? '#ffdddd' : '#ddffdd';
    return (
        <div style={{ position: 'fixed', right: 20, bottom: 20, background: bg, padding: 12, borderRadius: 8 }}>
        {message}
        </div>
    );
}