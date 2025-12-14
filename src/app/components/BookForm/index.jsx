import React, { useState, useEffect } from 'react';


export default function BookForm({ mode = 'view', book = {}, authors = [], onEdit, onSave, onCancel }) {
    const [local, setLocal] = useState({ title: '', year_published: '', genre: '', authorId: '' });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        setLocal({
            title: book.title || '',
            year_published: book.year_published || '',
            genre: book.genre || '',
            authorId: book.author?.id || ''
        });
    }, [book]);


    function validate() {
        const e = {};
        if (!local.title || local.title.trim().length < 2) e.title = 'Мінімум 2 символи';
        if (!local.authorId) e.authorId = 'Оберіть автора';
        setErrors(e);
        return Object.keys(e).length === 0;
    }


    function submit() {
        if (!validate()) return;
        onSave({ title: local.title, year_published: local.year_published ? Number(local.year_published) : null, genre: local.genre, authorId: Number(local.authorId) });
    }


    if (mode === 'view') {
        return (
        <div>
            <div><strong>Назва:</strong> {book.title}</div>
            <div><strong>Автор:</strong> {book.author?.name}</div>
            <div><strong>Рік:</strong> {book.year_published}</div>
            <div><strong>Жанр:</strong> {book.genre}</div>
            <div style={{ marginTop: 12 }}>
                <button onClick={onEdit}>Редагувати</button>
            </div>
        </div>
        );
    }


    return (
        <div>
            <div>
            <label>Назва</label>
            <input value={local.title} onChange={e => setLocal(s => ({ ...s, title: e.target.value }))} />
            {errors.title && <div style={{ color: 'red' }}>{errors.title}</div>}
        </div>


        <div>
            <label>Автор</label>
            <select value={local.authorId} onChange={e => setLocal(s => ({ ...s, authorId: e.target.value }))}>
                <option value="">-- Оберіть --</option>
                {authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
            {errors.authorId && <div style={{ color: 'red' }}>{errors.authorId}</div>}
        </div>


        <div>
            <label>Рік публікації</label>
            <input type="number" value={local.year_published} onChange={e => setLocal(s => ({ ...s, year_published: e.target.value }))} />
        </div>

        <div>
            <label>Жанр</label>
            <input value={local.genre} onChange={e => setLocal(s => ({ ...s, genre: e.target.value }))} />
        </div>

        <div style={{ marginTop: 12 }}>
            <button onClick={submit}>{mode === 'edit' ? 'Зберегти' : 'Створити'}</button>
            <button onClick={onCancel}>Скасувати</button>
        </div>
        </div>
    );
}