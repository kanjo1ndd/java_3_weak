import React from 'react';


export default function DeleteDialog({ open, onClose, onConfirm, item }) {
    if (!open) return null;
    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ background: '#fff', padding: 20, borderRadius: 8, width: 420 }}>
                <h3>Підтвердження видалення</h3>
                <p>Ви дійсно хочете видалити "{item?.title}"?</p>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                    <button onClick={onClose}>Скасувати</button>
                    <button onClick={onConfirm}>Видалити</button>
                </div>
            </div>
        </div>
    );
}