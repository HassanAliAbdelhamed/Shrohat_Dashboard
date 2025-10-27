import React, { useEffect, useState } from 'react';
import { subscribeCollection, addItem, updateItem, deleteItem } from '../firebase';

export default function EntityList({ collectionName }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', image: '', link: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeCollection(collectionName, (data) => {
      setItems(data);
      setLoading(false);
    });
    return () => unsub && unsub();
  }, [collectionName]);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  

  const handleAdd = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await addItem(collectionName, { ...form });
      setForm({ name: '', description: '', image: '', link: '' });
    } catch (err) {
      console.error('handleAdd error', err);
      setError(err?.message || 'فشل إضافة العنصر');
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({ name: item.name || '', description: item.description || '', image: item.image || '', link: item.link || '' });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingId) return;
    setError(null);
    try {
      await updateItem(collectionName, editingId, { ...form });
      setEditingId(null);
      setForm({ name: '', description: '', image: '', link: '' });
    } catch (err) {
      console.error('handleUpdate error', err);
      setError(err?.message || 'فشل تعديل العنصر');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('هل أنت متأكد أنك تريد حذف هذا العنصر؟')) return;
    try {
      await deleteItem(collectionName, id);
    } catch (err) {
      console.error('handleDelete error', err);
      setError(err?.message || 'فشل حذف العنصر');
    }
  };

  return (
    <div className="entity-root">
      <h2>{collectionName === 'Apps' ? 'التطبيقات' : 'المواقع'}</h2>

      <form onSubmit={editingId ? handleUpdate : handleAdd} className="entity-form">
        <input name="name" value={form.name} onChange={handleChange} placeholder="الاسم" required />

        <input name="image" value={form.image} onChange={handleChange} placeholder="رابط الصورة (https://...)" />
        <input name="link" value={form.link} onChange={handleChange} placeholder="الرابط (https://...)" />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="الوصف" rows={3} />
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit">{editingId ? 'حفظ التغيير' : 'إضافة'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', description: '', image: '', link: '' }); setImageFile(null); setImagePreview(''); }}>إلغاء</button>}
        </div>
      </form>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="muted">جارٍ تحميل...</div>
      ) : (
        <div className="list">
          {items.map(item => (
            <div key={item.id} className="list-item">
              {item.image && <img src={item.image} alt={item.name} style={{width:"90px"}} className="thumb" />}
              <div className="meta">
                <strong>{item.name}</strong>
                <div className="desc">{item.description}</div>
                <div className="link">{item.link}</div>
              </div>
              <div className="actions">
                <button onClick={() => startEdit(item)}>تعديل</button>
                <button onClick={() => handleDelete(item.id)} className="danger">حذف</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
