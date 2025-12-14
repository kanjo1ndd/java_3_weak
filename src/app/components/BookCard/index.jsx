import React from 'react';


export default function BookCard({ book, onClick, onDelete }) {
    return (
        <div
            onClick={onClick}
            style={{
                border: '1px solid #ddd',
                padding: 12,
                borderRadius: 6,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer'
            }}
        >
            <div>
                <div style={{ fontWeight: 600 }}>{book.title}</div>
                <div style={{ fontSize: 13, color: '#666' }}>{book.author?.name || '—'} • {book.year_published}</div>
            </div>
            <div>
                <button onClick={(e) => { e.stopPropagation(); onDelete(); }} title="Видалити">🗑</button>
            </div>
        </div>
    );
}