import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [people, setPeople] = useState([]);
  const [formData, setFormData] = useState({ full_name: '', email: '' });
  const [message, setMessage] = useState('');

  // 1. Listeyi Yükle (READ)
  const fetchPeople = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/people');
      setPeople(res.data);
    } catch (err) {
      console.error("Veri çekme hatasý:", err);
    }
  };

  useEffect(() => { fetchPeople(); }, []);

  // 2. Form Gönderimi (CREATE)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.full_name || !formData.email) {
      setMessage("Lütfen tüm alanlarý doldurun.");
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/people', formData);
      setMessage("Baþarýyla eklendi!");
      setFormData({ full_name: '', email: '' }); // Formu temizle
      fetchPeople(); // Listeyi güncelle
    } catch (err) {
      if (err.response && err.response.status === 409) {
        setMessage("Hata: Bu e-posta zaten kayýtlý!");
      } else {
        setMessage("Bir hata oluþtu.");
      }
    }
  };

  // 3. Silme Ýþlemi (DELETE)
const handleDelete = async (id) => {
  if (window.confirm("Bu kiþiyi silmek istediðinize emin misiniz?")) {
    await axios.delete(`http://localhost:5000/api/people/${id}`); // Týrnak yerine backtick (`) kullandýk, en güvenlisi budur.
    fetchPeople();
  }
};

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Kiþi Yönetim Sistemi</h1>
      
      {/* Kayýt Formu */}
      <div style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '15px' }}>
        <h3>Yeni Kayýt</h3>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" placeholder="Tam Ad" 
            value={formData.full_name}
            onChange={(e) => setFormData({...formData, full_name: e.target.value})}
          />
          <input 
            type="email" placeholder="E-posta" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <button type="submit">Kaydet</button>
        </form>
        {message && <p><b>{message}</b></p>}
      </div>

      {/* Liste */}
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Ad Soyad</th>
            <th>E-posta</th>
            <th>Ýþlemler</th>
          </tr>
        </thead>
        <tbody>
          {people.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.full_name}</td>
              <td>{p.email}</td>
              <td>
                <button onClick={() => handleDelete(p.id)}>Sil</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
