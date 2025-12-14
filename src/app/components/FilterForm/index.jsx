import React, { useState, useEffect } from 'react';


export default function FilterForm({ authors = [], value = {}, onChange }) {
    const [local, setLocal] = useState({ authorId: '', title: '' });

    useEffect(() => setLocal(value || {}), [value]);

    function apply() {
        onChange(local);
    }

    function reset() {
        const empty = { authorId: '', title: '' };
        setLocal(empty);
        onChange(empty);
    }

    return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <select value={local.authorId || ''} onChange={e => setLocal(s => ({ ...s, authorId: e.target.value }))}>
            <option value="">Всі автори</option>
            {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
            <input placeholder="Назва" value={local.title || ''} onChange={e => setLocal(s => ({ ...s, title: e.target.value }))} />
            <button onClick={apply}>Фільтр</button>
            <button onClick={reset}>Скинути</button>
        </div>
    );
}