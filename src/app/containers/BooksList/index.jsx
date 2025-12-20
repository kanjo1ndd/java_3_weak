import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import queryString from 'query-string';
import { listBooks, deleteBook, reportBooks } from '../../../api/bookApi';
import { fetchAuthors } from '../../../api/authorApi';
import BookCard from '../../components/BookCard';
import FilterForm from '../../components/FilterForm';
import DeleteDialog from '../../components/DeleteDialog';
import Notification from '../../components/Notification';


const defaultPage = 1;
const defaultSize = 10;


function useQuery() {
const { search } = useLocation();
return React.useMemo(() => queryString.parse(search), [search]);
}

export default function BooksList() {
    const navigate = useNavigate();
    const query = useQuery();
    const [books, setBooks] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [page, setPage] = useState(Number(query.page) || defaultPage);
    const [size] = useState(Number(query.size) || defaultSize);
    const [filter, setFilter] = useState({ authorId: query.authorId || '', title: query.title || '' });
    const [authors, setAuthors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [notif, setNotif] = useState({ open: false, message: '', type: 'success' });


    useEffect(() => {
        fetchAuthors().then(r => setAuthors(r.data)).catch(() => {});
    }, []);


    useEffect(() => {
        load();
        const qs = queryString.stringify({ page, size, authorId: filter.authorId || undefined, title: filter.title || undefined });
        navigate({ search: qs }, { replace: true });
    }, [page, size, filter]);


    function load() {
        setLoading(true);
        listBooks({ authorId: filter.authorId ? Number(filter.authorId) : null, title: filter.title || null, page, size })
            .then(res => {
                const data = res.data;
                if (data.list) {
                setBooks(data.list);
                setTotalPages(data.totalPages || 1);
                } else if (data.content) {
                setBooks(data.content);
                setTotalPages(data.totalPages || 1);
                } else {
                setBooks([]);
                setTotalPages(1);
            }
            })
            .catch(err => {
                console.error(err);
                setNotif({ open: true, message: 'Помилка при завантаженні', type: 'error' });
            })
            .finally(() => setLoading(false));
    }

    function onDeleteConfirm() {
        if (!deleteTarget) return;
        deleteBook(deleteTarget.id).then(() => {
            setNotif({ open: true, message: 'Сутність успішно видалена', type: 'success' });
            setDeleteTarget(null);
            load();
        }).catch(e => {
            setNotif({ open: true, message: 'Помилка при видаленні', type: 'error' });
        });
    }


    function onDownloadReport() {
        reportBooks({ authorId: filter.authorId ? Number(filter.authorId) : null, title: filter.title || null })
        .then(res => {
            const blob = new Blob([res.data], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'report.csv';
            document.body.appendChild(a);
            a.click();
            a.remove();
        }).catch(() => setNotif({ open: true, message: 'Помилка при генерації звіту', type: 'error' }));
    }

    return (
        <div style={{ padding: 20 }}>
        <h2>Список книг</h2>
        <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
        <button onClick={() => navigate('/books/new')}>Додати сутність</button>
        <button onClick={onDownloadReport}>Завантажити звіт</button>
        </div>


        <FilterForm authors={authors} value={filter} onChange={setFilter} />


        <div style={{ marginTop: 12 }}>
        {books.map(b => (
        <div key={b.id} style={{ position: 'relative', marginBottom: 8 }}>
        <BookCard book={b} onClick={() => navigate(`/books/${b.id}`)} onDelete={() => setDeleteTarget(b)} />
        </div>
        ))}
        </div>


        <div style={{ marginTop: 12 }}>
        <button disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))}>Prev</button>
        <span style={{ margin: '0 8px' }}>{page} / {totalPages}</span>
        <button disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next</button>
        </div>


        <DeleteDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={onDeleteConfirm} item={deleteTarget} />
        <Notification {...notif} onClose={() => setNotif(s => ({ ...s, open: false }))} />
        </div>
    );
}