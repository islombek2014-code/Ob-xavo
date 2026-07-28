import React, { useState } from 'react';

export default function App() {
  const [shahar, setShahar] = useState('');
  const [obHavo, setObHavo] = useState(null);
  const [yuklanmoqda, setYuklanmoqda] = useState(false);
  const [xatolik, setXatolik] = useState('');

  // 1. Ob-havoni ochiq API orqali yuklab olish mantiqi
  const obHavoQidirish = async (e) => {
    e.preventDefault();
    if (!shahar.trim()) return;

    setYuklanmoqda(true);
    setXatolik('');
    setObHavo(null);

    try {
      const response = await fetch(https://wttr.in{shahar}?format=j1);
      if (!response.ok) throw new Error("Shahar topilmadi");
      
      const data = await response.json();
      const temp = parseInt(data.current_condition[0].temp_C);
      const holat = data.current_condition[0].weatherDesc[0].value;
      
      setObHavo({ shahar, temp, holat });
    } catch (err) {
      setXatolik("Shahar nomini to'g'ri kiritganingizga ishonch hosil qiling!");
    } finally {
      setYuklanmoqda(false);
    }
  };

  // 2. Ob-havo darajasiga qarab kiyim tavsiya qilish funksiyasi
  const kiyimTavsiyasi = (temp) => {
    if (temp < 10) return "❄️ Kun juda sovuq! Qalin palto, sharf va issiq etik kiyishni tavsiya qilaman.";
    if (temp >= 10 && temp < 20) return "🍂 Salqin havo. Yengil kurtka, sviter yoki svitshot kiyganingiz ma'qul.";
    if (temp >= 20 && temp < 30) return "🌤 Iliq va yoqimli havo. Futbolka va jinsi shim sizga juda mos keladi.";
    return "🔥 Kun juda issiq! Shortik, yengil kiyimlar kiying va quyoshdan saqlaning.";
  };

  return (
    // HTML va Inline CSS (Bootstrap uslubida jozibali dizayn)
    <div style={styles.konteyner}>
      <div style={styles.karta}>
        <h2 style={styles.sarlavha}>🌤 AI Weather & Outfit Advisor</h2>
        <p style={styles.matn}>Shahar nomini kiriting va aqlli kiyim tavsiyasini oling</p>
        
        {/* Qidiruv formasi */}
        <form onSubmit={obHavoQidirish} style={styles.forma}>
          <input 
            type="text" 
            placeholder="Masalan: Tashkent, London..." 
            value={shahar}
            onChange={(e) => setShahar(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.tugma}>
            {yuklanmoqda ? 'Yuklanmoqda...' : 'Tekshirish 🚀'}
          </button>
        </form>

        {/* Xatolik holati */}
        {xatolik && <div style={styles.xatoBlok}>{xatolik}</div>}

        {/* Natija ko'rsatiladigan blok */}
        {obHavo && (
          <div style={styles.natijaBlok}>
            <h3 style={{ margin: '0 0 5px 0', color: '#2c3e50' }}>📍 {obHavo.shahar.toUpperCase()}</h3>
            <h1 style={styles.gradus}>{obHavo.temp}°C</h1>
            <p style={{ color: '#7f8c8d', fontStyle: 'italic' }}>Havo: {obHavo.holat}</p>
            
            <div style={styles.tavsiyaKarta}>
              <h4 style={{ margin: '0 0 5px 0', color: '#27ae60' }}>💡 Kiyim tavsiyasi:</h4>
              <p style={{ margin: 0, fontSize: '15px', color: '#34495e' }}>{kiyimTavsiyasi(obHavo.temp)}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 3. CSS Obyekti (Dizayn qismi)
const styles = {
  konteyner: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#eef2f3', fontFamily: 'Arial, sans-serif' },
  karta: { background: '#ffffff', padding: '30px', borderRadius: '15px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', width: '100%', maxWidth: '420px', textAlign: 'center' },
  sarlavha: { margin: '0 0 10px 0', color: '#2c3e50', fontSize: '24px' },
  matn: { color: '#7f8c8d', margin: '0 0 20px 0', fontSize: '14px' },
  forma: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' },
  input: { padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '16px', outline: 'none' },
  tugma: { padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: '#2ecc71', color: 'white', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s' },
  xatoBlok: { color: '#e74c3c', backgroundColor: '#fde8e7', padding: '10px', borderRadius: '8px', fontSize: '14px', marginBottom: '15px' },
  natijaBlok: { marginTop: '20px', padding: '15px', borderTop: '1px solid #eee', textAlign: 'left' },
  gradus: { fontSize: '48px', margin: '5px 0', color: '#2980b9' },
  tavsiyaKarta: { marginTop: '15px', padding: '12px', backgroundColor: '#ebf5fb', borderRadius: '8px', borderLeft: '4px solid #3498db' }
};
