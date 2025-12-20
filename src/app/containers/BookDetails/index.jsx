import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from "react-router-dom";
import { fetchAuthors } from "../../../api/authorApi";
import { getBook, createBook, updateBook } from "../../../api/bookApi";
import BookForm from '../../components/BookForm';
import Notification from '../../components/Notification';


export default function BookDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isNew = id === 'new' || id == null;
    const [book, setBook] = useState(null);
    const [authors, setAuthors] = useState([]);
    const [mode, setMode] = useState(isNew ? 'edit' : 'view');
    const [notif, setNotif] = useState({ open: false, message: '', type: 'success' });


    useEffect(() => {
        fetchAuthors().then(r => setAuthors(r.data)).catch(() => {});
        if (!isNew) {
            getBook(id).then(r => setBook(r.data)).catch(() => setNotif({ open: true, message: 'Не знайдено', type: 'error' }));
        } else {
            setBook({ title: '', year_published: '', genre: '', author: null });
        }
    }, [id]);


    function onSave(values) {
        const payload = { title: values.title, year_published: values.year_published || null, genre: values.genre, authorId: values.authorId };
        if (isNew) {
            createBook(payload).then(r => {
                setNotif({ open: true, message: 'Успішно створено', type: 'success' });
                const newId = r.data.id;
                navigate(`/books/${newId}`);
            }).catch(err => setNotif({ open: true, message: err?.response?.data || 'Помилка', type: 'error' }));
        } else {
            updateBook(id, payload).then(r => {
                setNotif({ open: true, message: 'Успішно збережено', type: 'success' });
                setMode('view');
                getBook(id).then(rr => setBook(rr.data));
            }).catch(err => setNotif({ open: true, message: err?.response?.data || 'Помилка', type: 'error' }));
        }
    }

    function onCancel() {
        if (isNew) return navigate('/books');
        setMode('view');
    }


    if (!book) return <div style={{ padding: 20 }}>Завантаження...</div>;


    return (
        <div style={{ padding: 20 }}>
        <button onClick={() => navigate(-1)}>Назад</button>
        <h2>{isNew ? 'Створення книги' : 'Детальна інформація'}</h2>


        <BookForm
        mode={mode}
        authors={authors}
        book={book}
        onEdit={() => setMode('edit')}
        onSave={onSave}
        onCancel={onCancel}
        />


        <Notification {...notif} onClose={() => setNotif(s => ({ ...s, open: false }))} />
        </div>
    );
}