import React, { useState, useEffect, useMemo } from 'react';
import {
  Calendar, Plus, X, ChevronLeft, ChevronRight, MapPin, Clock, FileText,
  Edit2, Trash2, ExternalLink, Filter, Bell, Star, Upload, Download,
} from 'lucide-react';
import { Flag, GenreIcon, GenreSinger, GenreActor, GenreMusical, GenreModel, GenreMC } from './Icons';

// ========== localStorage Hook ==========
const useLocalStorage = (key, initial) => {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch { return initial; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.error(e); }
  }, [key, value]);
  return [value, setValue];
};

// ========== Constants ==========
const COUNTRIES = [
  { code: 'KR', name: '한국', color: '#FFD6E0' },
  { code: 'JP', name: '일본', color: '#FFE5D9' },
  { code: 'CN', name: '중국', color: '#FFF1B6' },
  { code: 'US', name: '미국', color: '#D6F0FF' },
  { code: 'UK', name: '영국', color: '#E0D6FF' },
  { code: 'FR', name: '프랑스', color: '#D6FFE5' },
];

const GENRES = [
  { id: 'singer', name: '가수', emoji: '🎤', bg: '#FFE5EC', text: '#BE5A8E' },
  { id: 'actor', name: '배우', emoji: '🎭', bg: '#E5E9F7', text: '#2E6B9E' },
  { id: 'musical', name: '뮤지컬', emoji: '🎼', bg: '#FFF1E5', text: '#C77B47' },
  { id: 'model', name: '모델', emoji: '📸', bg: '#FCE7F0', text: '#D67BAD' },
  { id: 'mc', name: 'MC', emoji: '📻', bg: '#E5E9F7', text: '#6B47B8' },
];

const CLASS_TYPES = [
  { id: 'song', name: '노래', emoji: '🎤', color: '#FFB6C1', bg: '#FFE5EC' },
  { id: 'dance', name: '춤', emoji: '💃', color: '#FFC8A2', bg: '#FFEEDC' },
  { id: 'acting', name: '연기', emoji: '🎭', color: '#B5EAD7', bg: '#E0F5EC' },
  { id: 'mc', name: 'MC', emoji: '📻', color: '#C7CEEA', bg: '#E5E9F7' },
  { id: 'model', name: '모델', emoji: '📸', color: '#F5C6E0', bg: '#FCE7F0' },
  { id: 'musical', name: '뮤지컬', emoji: '🎼', color: '#FFDAC1', bg: '#FFF1E5' },
];

const STATUS_FLOW = [
  { id: 'planned', label: '지원 예정', color: '#E5E7EB', text: '#6B7280' },
  { id: 'applied', label: '지원 완료', color: '#FCE7F0', text: '#BE5A8E' },
  { id: 'screening', label: '서류 통과', color: '#FFF1E5', text: '#C77B47' },
  { id: 'round1', label: '1차 합격', color: '#E0F5EC', text: '#3D8B6B' },
  { id: 'round2', label: '2차 합격', color: '#D6F0FF', text: '#2E6B9E' },
  { id: 'final', label: '최종 합격', color: '#E0D6FF', text: '#6B47B8' },
  { id: 'rejected', label: '불합격', color: '#F3F4F6', text: '#9CA3AF' },
];

// ========== Helpers ==========
const calcDday = (dateStr) => {
  if (!dateStr) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr); target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
};
const formatDday = (n) => {
  if (n === null) return '';
  if (n === 0) return 'D-DAY';
  if (n > 0) return `D-${n}`;
  return `D+${Math.abs(n)}`;
};
const ddayColor = (n) => {
  if (n === null) return '#9B8AAB';
  if (n < 0) return '#9CA3AF';
  if (n === 0) return '#FF4757';
  if (n <= 3) return '#FF6B81';
  if (n <= 7) return '#FFA94D';
  return '#7BB7E0';
};

// ========== Seed ==========
const seedAuditions = [
  { id: 'a1', title: 'SM 글로벌 오디션', country: 'KR', genre: 'singer', company: 'SM Entertainment',
    deadline: '', auditionDate: '', location: '서울 청담동', status: 'applied',
    notes: '자유곡 + 자유댄스 1분', link: '', portfolio: [], reviews: [] },
  { id: 'a2', title: '뮤지컬 〈위키드〉', country: 'KR', genre: 'musical', company: '에스앤코',
    deadline: '', auditionDate: '', location: '대학로', status: 'screening',
    notes: '뮤지컬 넘버 16마디', link: '', portfolio: [], reviews: [] },
];

const seedClasses = [
  { id: 'c1', type: 'song', teacher: '김선생', dayOfWeek: 1, time: '19:00', duration: 60, location: '강남 보컬학원', notes: '바이브레이션 연습' },
  { id: 'c2', type: 'dance', teacher: '박쌤', dayOfWeek: 2, time: '20:00', duration: 90, location: '홍대 댄스학원', notes: '안무 외우기' },
  { id: 'c3', type: 'acting', teacher: '이감독', dayOfWeek: 3, time: '18:00', duration: 120, location: '대학로 연기학원', notes: '독백 대본' },
  { id: 'c4', type: 'mc', teacher: '최아나', dayOfWeek: 4, time: '17:00', duration: 60, location: '여의도', notes: '발음 연습' },
  { id: 'c5', type: 'model', teacher: '한모델', dayOfWeek: 5, time: '19:30', duration: 60, location: '청담동', notes: '워킹 자세' },
];

// ========== Main App ==========
export default function App() {
  const [auditions, setAuditions] = useLocalStorage('auditions', seedAuditions);
  const [classes, setClasses] = useLocalStorage('classes', seedClasses);
  const [tab, setTab] = useState('calendar');
  const [calView, setCalView] = useState('month'); // month | week | list
  const [currentDate, setCurrentDate] = useState(new Date());
  const [weekOffset, setWeekOffset] = useState(0);
  const [modalType, setModalType] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [detailItem, setDetailItem] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [filterCountry, setFilterCountry] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterGenre, setFilterGenre] = useState('all');

  const getCountry = (code) => COUNTRIES.find(c => c.code === code) || COUNTRIES[0];
  const getGenre = (id) => GENRES.find(g => g.id === id) || GENRES[0];
  const getClassType = (id) => CLASS_TYPES.find(c => c.id === id) || CLASS_TYPES[0];
  const getStatus = (id) => STATUS_FLOW.find(s => s.id === id) || STATUS_FLOW[0];

  // D-day 알림
  const upcomingAlerts = useMemo(() => {
    return auditions
      .map(a => ({ ...a, deadlineDday: calcDday(a.deadline), auditionDday: calcDday(a.auditionDate) }))
      .filter(a =>
        (a.deadlineDday !== null && a.deadlineDday >= 0 && a.deadlineDday <= 7) ||
        (a.auditionDday !== null && a.auditionDday >= 0 && a.auditionDday <= 7)
      )
      .sort((a, b) => Math.min(a.deadlineDday ?? 999, a.auditionDday ?? 999) - Math.min(b.deadlineDday ?? 999, b.auditionDday ?? 999));
  }, [auditions]);

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const eventsForDate = (date) => {
    const events = [];
    const dateStr = date.toISOString().split('T')[0];
    const dow = date.getDay();
    auditions.forEach(a => {
      if (a.auditionDate === dateStr) events.push({ ...a, kind: 'audition', subKind: 'audition' });
      if (a.deadline === dateStr) events.push({ ...a, kind: 'audition', subKind: 'deadline' });
    });
    classes.forEach(c => { if (c.dayOfWeek === dow) events.push({ ...c, kind: 'class' }); });
    return events;
  };

  const saveAudition = (data) => {
    if (editingItem) setAuditions(auditions.map(a => a.id === editingItem.id ? { ...data, id: editingItem.id } : a));
    else setAuditions([...auditions, { ...data, id: 'a' + Date.now(), portfolio: data.portfolio || [], reviews: data.reviews || [] }]);
    setModalType(null); setEditingItem(null);
  };
  const saveClass = (data) => {
    if (editingItem) setClasses(classes.map(c => c.id === editingItem.id ? { ...data, id: editingItem.id } : c));
    else setClasses([...classes, { ...data, id: 'c' + Date.now() }]);
    setModalType(null); setEditingItem(null);
  };
  const deleteAudition = (id) => { if (confirm('정말 삭제할까요?')) setAuditions(auditions.filter(a => a.id !== id)); };
  const deleteClass = (id) => { if (confirm('정말 삭제할까요?')) setClasses(classes.filter(c => c.id !== id)); };

  const exportData = () => {
    const data = JSON.stringify({ auditions, classes, exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audition-diary-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };
  const importData = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data.auditions) setAuditions(data.auditions);
        if (data.classes) setClasses(data.classes);
        alert('가져오기 완료! ✿');
      } catch { alert('파일을 읽을 수 없어요'); }
    };
    reader.readAsText(file);
  };

  const calendarDays = useMemo(() => {
    const y = currentDate.getFullYear(), m = currentDate.getMonth();
    const firstDay = new Date(y, m, 1);
    const lastDay = new Date(y, m + 1, 0);
    const days = [];
    for (let i = 0; i < firstDay.getDay(); i++) days.push(null);
    for (let d = 1; d <= lastDay.getDate(); d++) days.push(new Date(y, m, d));
    return days;
  }, [currentDate]);

  const stats = useMemo(() => {
    const r = {}; STATUS_FLOW.forEach(s => r[s.id] = 0);
    auditions.forEach(a => r[a.status] = (r[a.status] || 0) + 1);
    return r;
  }, [auditions]);

  const filteredAuditions = useMemo(() => {
    return auditions.filter(a => {
      if (filterCountry !== 'all' && a.country !== filterCountry) return false;
      if (filterStatus !== 'all' && a.status !== filterStatus) return false;
      if (filterGenre !== 'all' && a.genre !== filterGenre) return false;
      return true;
    }).sort((a, b) => (a.auditionDate || '9999').localeCompare(b.auditionDate || '9999'));
  }, [auditions, filterCountry, filterStatus, filterGenre]);

  // 주간 뷰 데이터
  const weekDays = useMemo(() => {
    const today = new Date();
    const base = new Date(today);
    base.setDate(today.getDate() + (weekOffset * 7));
    const sunday = new Date(base);
    sunday.setDate(base.getDate() - base.getDay());
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(sunday); d.setDate(sunday.getDate() + i); return d;
    });
  }, [weekOffset]);

  // 리스트 뷰 데이터
  const listEvents = useMemo(() => {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const upcoming = [];
    const past = [];
    auditions.forEach(a => {
      if (a.auditionDate) {
        const d = new Date(a.auditionDate);
        const e = { ...a, kind: 'audition', subKind: 'audition', date: d };
        if (d >= today) upcoming.push(e); else past.push(e);
      }
      if (a.deadline) {
        const d = new Date(a.deadline);
        const e = { ...a, kind: 'audition', subKind: 'deadline', date: d };
        if (d >= today) upcoming.push(e); else past.push(e);
      }
    });
    upcoming.sort((a, b) => a.date - b.date);
    past.sort((a, b) => b.date - a.date);
    return { upcoming, past };
  }, [auditions]);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #FFF5F7 0%, #F0F4FF 50%, #F5F0FF 100%)', fontFamily: '"Pretendard", "Noto Sans KR", -apple-system, sans-serif', padding: '24px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <header style={{ marginBottom: '28px', textAlign: 'center', position: 'relative', padding: '12px 0' }}>
          {/* 핑크 마이크 + 보라 별 + 핑크 하트 SVG */}
          <svg width="200" height="56" viewBox="0 0 200 60" style={{ display: 'block', margin: '0 auto 8px' }}>
            <defs>
              <symbol id="header-pink-mic" viewBox="0 0 50 60">
                <ellipse cx="25" cy="20" rx="11" ry="14" fill="#FF6B81" />
                <ellipse cx="25" cy="20" rx="9" ry="12" fill="#FFB6C1" />
                <line x1="19" y1="11" x2="19" y2="29" stroke="#FF6B81" strokeWidth="0.7" />
                <line x1="22" y1="9" x2="22" y2="31" stroke="#FF6B81" strokeWidth="0.7" />
                <line x1="25" y1="8" x2="25" y2="32" stroke="#FF6B81" strokeWidth="0.7" />
                <line x1="28" y1="9" x2="28" y2="31" stroke="#FF6B81" strokeWidth="0.7" />
                <line x1="31" y1="11" x2="31" y2="29" stroke="#FF6B81" strokeWidth="0.7" />
                <ellipse cx="18" cy="20" rx="9" ry="12" fill="none" stroke="#FF6B81" strokeWidth="0.7" />
                <ellipse cx="32" cy="20" rx="9" ry="12" fill="none" stroke="#FF6B81" strokeWidth="0.7" />
                <ellipse cx="21" cy="15" rx="2.5" ry="4" fill="#fff" opacity="0.6" />
                <rect x="22.5" y="32" width="5" height="5" fill="#D67BAD" />
                <rect x="20.5" y="37" width="9" height="18" rx="2.5" fill="#5A4A6A" />
                <rect x="21.5" y="39" width="2" height="14" fill="#7B6A8B" />
                <circle cx="25" cy="53" r="1.8" fill="#A78BFA" />
              </symbol>
              <symbol id="header-purple-star" viewBox="0 0 40 40">
                <path d="M20 4 L24 15 L36 16 L27 24 L30 36 L20 30 L10 36 L13 24 L4 16 L16 15 Z" fill="#A78BFA" stroke="#6B47B8" strokeWidth="0.8" />
                <path d="M20 8 L23 16 L31 17 L25 22 L27 30 L20 26 L13 30 L15 22 L9 17 L17 16 Z" fill="#C7A3F0" opacity="0.7" />
                <circle cx="20" cy="20" r="2" fill="#FFD700" />
              </symbol>
              <symbol id="header-pink-heart" viewBox="0 0 40 40">
                <path d="M20 34 Q4 22 4 13 Q4 6 11 6 Q16 6 20 12 Q24 6 29 6 Q36 6 36 13 Q36 22 20 34 Z" fill="#FF6B81" stroke="#D6376A" strokeWidth="0.8" />
                <path d="M20 30 Q8 21 8 14 Q8 9 12 9 Q16 9 20 14 Q24 9 28 9 Q32 9 32 14 Q32 21 20 30 Z" fill="#FFB6C1" opacity="0.7" />
                <ellipse cx="14" cy="14" rx="2.5" ry="3" fill="#fff" opacity="0.7" />
              </symbol>
            </defs>
            <use href="#header-pink-mic" x="50" y="0" width="40" height="50" />
            <use href="#header-purple-star" x="95" y="8" width="34" height="34" />
            <use href="#header-pink-heart" x="135" y="10" width="32" height="32" />
            <text x="32" y="44" fontSize="10" fill="#FFD700">✦</text>
            <text x="172" y="20" fontSize="9" fill="#FF6B81">✦</text>
            <circle cx="40" cy="20" r="1.2" fill="#FFD700" />
            <circle cx="170" cy="42" r="1" fill="#A78BFA" />
          </svg>

          <h1 style={{
            fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif',
            fontSize: '30px',
            fontWeight: '500',
            fontStyle: 'italic',
            background: 'linear-gradient(135deg, #FF8FA3 0%, #A78BFA 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: '12px 0 8px',
            letterSpacing: '0.3px',
            lineHeight: 1.2,
          }}>
            Les Rêves de Marie<br />se Réalisent
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '8px' }}>
            <span style={{ height: '1px', width: '30px', background: 'linear-gradient(90deg, transparent, #C7A3F0)' }}></span>
            <span style={{ color: '#FFB6C1', fontSize: '11px' }}>✦</span>
            <span style={{ height: '1px', width: '30px', background: 'linear-gradient(90deg, #C7A3F0, transparent)' }}></span>
          </div>

          <p style={{
            fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif',
            color: '#9B8AAB',
            marginTop: '10px',
            fontSize: '13px',
            fontStyle: 'italic',
            letterSpacing: '0.2px',
            margin: '10px 0 0',
          }}>
            Un rêve finit toujours par se réaliser
          </p>

          <div style={{ position: 'absolute', top: 0, right: 0, display: 'flex', gap: '6px' }}>
            <button onClick={exportData} style={iconBtn} title="백업"><Download size={16} /></button>
            <label style={{ ...iconBtn, cursor: 'pointer' }} title="복원">
              <Upload size={16} />
              <input type="file" accept=".json" onChange={importData} style={{ display: 'none' }} />
            </label>
          </div>
        </header>

        {/* D-day 알림 배너 */}
        {upcomingAlerts.length > 0 && (
          <div style={{ background: 'linear-gradient(135deg, #FFE5EC 0%, #FFF1E5 100%)', borderRadius: '20px', padding: '14px 18px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px', border: '2px solid #FFD6E0' }}>
            <Bell size={20} color="#FF6B81" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '12px', fontWeight: '700', color: '#BE5A8E', marginBottom: '6px' }}>
                ⏰ 다가오는 일정 ({upcomingAlerts.length}개)
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {upcomingAlerts.slice(0, 4).map(a => {
                  const dday = a.deadlineDday !== null && a.deadlineDday >= 0 ? a.deadlineDday : a.auditionDday;
                  const label = a.deadlineDday !== null && a.deadlineDday >= 0 && a.deadlineDday <= 7 ? '마감' : '오디션';
                  return (
                    <div key={a.id} onClick={() => setDetailItem(a)} style={{ background: 'white', padding: '6px 10px', borderRadius: '10px', fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ color: ddayColor(dday), fontWeight: '800' }}>{formatDday(dday)}</span>
                      <Flag code={a.country} size={20} />
                      <span style={{ color: '#7B6A8B' }}>{a.title}</span>
                      <span style={{ color: '#9B8AAB', fontSize: '10px' }}>({label})</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginBottom: '20px' }}>
          {STATUS_FLOW.slice(0, 6).map(s => (
            <div key={s.id} style={{ background: 'white', borderRadius: '18px', padding: '14px', border: `2px solid ${s.color}`, boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
              <div style={{ fontSize: '11px', color: s.text, fontWeight: '600', marginBottom: '4px' }}>{s.label}</div>
              <div style={{ fontSize: '22px', fontWeight: '800', color: s.text }}>{stats[s.id] || 0}</div>
            </div>
          ))}
        </div>

        {/* Main Tabs */}
        <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', background: 'white', padding: '5px', borderRadius: '14px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          {[{ id: 'calendar', label: '📅 캘린더' }, { id: 'auditions', label: '🎬 오디션' }, { id: 'classes', label: '📚 수업' }].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, padding: '11px', border: 'none', borderRadius: '10px',
              background: tab === t.id ? 'linear-gradient(135deg, #FFD6E0 0%, #E0D6FF 100%)' : 'transparent',
              color: tab === t.id ? '#6B47B8' : '#9B8AAB',
              fontWeight: tab === t.id ? '700' : '500', fontSize: '13px', cursor: 'pointer',
            }}>{t.label}</button>
          ))}
        </div>

        {/* Calendar Tab */}
        {tab === 'calendar' && (
          <div>
            {/* View Toggle */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '14px', background: 'white', padding: '4px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              {[{ id: 'month', label: '📅 월간' }, { id: 'week', label: '🗓 주간' }, { id: 'list', label: '📋 리스트' }].map(v => (
                <button key={v.id} onClick={() => setCalView(v.id)} style={{
                  flex: 1, padding: '9px', border: 'none', borderRadius: '8px',
                  background: calView === v.id ? '#FFE5EC' : 'transparent',
                  color: calView === v.id ? '#6B47B8' : '#9B8AAB',
                  fontWeight: calView === v.id ? '700' : '500', fontSize: '12px', cursor: 'pointer',
                }}>{v.label}</button>
              ))}
            </div>

            {/* Month View */}
            {calView === 'month' && (
              <div style={{ background: 'white', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 24px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))} style={iconBtn}><ChevronLeft size={18} /></button>
                  <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#6B47B8', margin: 0 }}>
                    {currentDate.getFullYear()}년 {currentDate.getMonth() + 1}월
                  </h2>
                  <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))} style={iconBtn}><ChevronRight size={18} /></button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '6px' }}>
                  {['일', '월', '화', '수', '목', '금', '토'].map((d, i) => (
                    <div key={d} style={{ textAlign: 'center', padding: '8px 0', fontSize: '12px', fontWeight: '700', color: i === 0 ? '#FF8FA3' : i === 6 ? '#7BB7E0' : '#9B8AAB', boxSizing: 'border-box' }}>{d}</div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
                  {calendarDays.map((day, i) => {
                    if (!day) return <div key={i} style={{ minHeight: '80px', boxSizing: 'border-box' }} />;
                    const events = eventsForDate(day);
                    const isToday = day.toDateString() === new Date().toDateString();
                    const isSelected = selectedDate && selectedDate.toDateString() === day.toDateString();
                    const dayOfWeek = day.getDay();
                    return (
                      <div key={i} onClick={() => setSelectedDate(day)} style={{
                        minHeight: '80px', padding: '6px', borderRadius: '10px', boxSizing: 'border-box',
                        background: isToday ? 'linear-gradient(135deg, #FFE5EC, #E5E9F7)' : isSelected ? 'linear-gradient(135deg, #E0D6FF, #FCE7F0)' : '#FAFAFC',
                        border: isSelected ? '2px solid #A78BFA' : '2px solid transparent',
                        cursor: 'pointer', overflow: 'hidden',
                      }}>
                        <div style={{ fontSize: '12px', fontWeight: '600', color: dayOfWeek === 0 ? '#FF8FA3' : dayOfWeek === 6 ? '#7BB7E0' : '#6B47B8', marginBottom: '4px', textAlign: 'center' }}>{day.getDate()}</div>
                        {events.slice(0, 3).map((e, idx) => {
                          if (e.kind === 'audition') {
                            const c = getCountry(e.country);
                            return (
                              <div key={idx} style={{ fontSize: '9px', padding: '2px 4px', background: c.color, borderRadius: '4px', color: '#5A4A6A', fontWeight: '600', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: '2px' }}>
                                {e.subKind === 'deadline' ? '⏰' : '🎬'} {e.title}
                              </div>
                            );
                          }
                          const ct = getClassType(e.type);
                          return (
                            <div key={idx} style={{ fontSize: '9px', padding: '2px 4px', background: ct.bg, borderRadius: '4px', color: ct.color, fontWeight: '600', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: '2px' }}>
                              {ct.emoji} {ct.name}
                            </div>
                          );
                        })}
                        {events.length > 3 && <div style={{ fontSize: '9px', color: '#9B8AAB', fontWeight: '600' }}>+{events.length - 3}</div>}
                      </div>
                    );
                  })}
                </div>

                {selectedDate && (
                  <div style={{ marginTop: '16px', padding: '14px', background: 'linear-gradient(135deg, #FFF5F7, #F0F4FF)', borderRadius: '14px' }}>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: '#6B47B8', marginBottom: '10px' }}>
                      {selectedDate.getMonth() + 1}월 {selectedDate.getDate()}일 일정
                    </div>
                    {eventsForDate(selectedDate).length === 0 ? (
                      <div style={{ fontSize: '13px', color: '#9B8AAB' }}>일정이 없어요 ✿</div>
                    ) : eventsForDate(selectedDate).map((e, idx) => (
                      <div key={idx} onClick={() => e.kind === 'audition' && setDetailItem(e)} style={{ padding: '10px', background: 'white', borderRadius: '10px', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '10px', cursor: e.kind === 'audition' ? 'pointer' : 'default' }}>
                        {e.kind === 'audition' ? (
                          <>
                            <Flag code={e.country} size={28} />
                            <span style={{ fontSize: '13px', fontWeight: '600', color: '#5A4A6A', flex: 1 }}>
                              {e.subKind === 'deadline' ? '⏰ [마감] ' : '🎬 '}{e.title}
                            </span>
                            <span style={{ fontSize: '11px', color: '#9B8AAB' }}>{e.location}</span>
                          </>
                        ) : (
                          <>
                            <span style={{ fontSize: '20px' }}>{getClassType(e.type).emoji}</span>
                            <span style={{ fontSize: '13px', fontWeight: '600', color: '#5A4A6A', flex: 1 }}>{getClassType(e.type).name} 수업</span>
                            <span style={{ fontSize: '11px', color: '#9B8AAB' }}>{e.time} · {e.location}</span>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Week View */}
            {calView === 'week' && (
              <div style={{ background: 'white', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 24px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <button onClick={() => setWeekOffset(weekOffset - 1)} style={iconBtn}><ChevronLeft size={18} /></button>
                  <div style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#6B47B8', margin: 0 }}>
                      {weekDays[0].getMonth() + 1}월 {weekDays[0].getDate()}일 - {weekDays[6].getMonth() + 1}월 {weekDays[6].getDate()}일
                    </h2>
                    <div style={{ fontSize: '11px', color: '#9B8AAB', marginTop: '2px' }}>
                      {weekOffset === 0 ? '이번 주' : weekOffset > 0 ? `${weekOffset}주 후` : `${Math.abs(weekOffset)}주 전`}
                    </div>
                  </div>
                  <button onClick={() => setWeekOffset(weekOffset + 1)} style={iconBtn}><ChevronRight size={18} /></button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '50px repeat(7, 1fr)', gap: '2px', maxHeight: '600px', overflowY: 'auto' }}>
                  <div></div>
                  {weekDays.map((d, i) => {
                    const dow = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
                    const isToday = d.toDateString() === new Date().toDateString();
                    return (
                      <div key={i} style={{ textAlign: 'center', padding: '8px 4px', background: isToday ? 'linear-gradient(135deg, #FFE5EC, #E5E9F7)' : 'transparent', borderRadius: '8px' }}>
                        <div style={{ fontSize: '10px', color: d.getDay() === 0 ? '#FF8FA3' : d.getDay() === 6 ? '#7BB7E0' : '#6B47B8', fontWeight: '700' }}>{dow}</div>
                        <div style={{ fontSize: '18px', fontWeight: '700', color: d.getDay() === 0 ? '#FF8FA3' : d.getDay() === 6 ? '#7BB7E0' : '#6B47B8' }}>{d.getDate()}</div>
                      </div>
                    );
                  })}

                  {Array.from({ length: 16 }, (_, h) => h + 8).map(h => (
                    <React.Fragment key={h}>
                      <div style={{ fontSize: '10px', color: '#9B8AAB', textAlign: 'right', padding: '4px 6px 0 0', borderTop: '1px solid #F0F0F4' }}>
                        {h < 10 ? `0${h}` : h}:00
                      </div>
                      {weekDays.map((d, di) => {
                        const evs = eventsForDate(d).filter(e => {
                          if (e.kind === 'class') return parseInt(e.time?.split(':')[0]) === h;
                          return false;
                        });
                        return (
                          <div key={di} style={{ position: 'relative', minHeight: '32px', borderTop: '1px solid #F0F0F4', padding: '2px' }}>
                            {evs.map((e, ei) => {
                              const ct = getClassType(e.type);
                              const minutes = parseInt(e.time?.split(':')[1] || '0');
                              const heightPx = (e.duration / 60) * 32;
                              return (
                                <div key={ei} style={{
                                  position: 'absolute', top: `${(minutes / 60) * 32}px`, left: '2px', right: '2px',
                                  height: `${heightPx - 4}px`, background: ct.bg,
                                  borderLeft: `3px solid ${ct.color}`, borderRadius: '6px', padding: '3px 5px',
                                  overflow: 'hidden', cursor: 'pointer', zIndex: 2,
                                }} title={`${ct.name} · ${e.teacher} · ${e.location}`}>
                                  <div style={{ fontSize: '9px', fontWeight: '700', color: ct.color, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {ct.emoji} {ct.name}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {/* List View */}
            {calView === 'list' && (
              <div>
                <div style={{ background: 'linear-gradient(135deg, #FFE5EC, #FFF1E5)', borderRadius: '14px', padding: '12px 16px', marginBottom: '14px' }}>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#BE5A8E' }}>
                    ⏰ 다가오는 일정 {listEvents.upcoming.length}개
                  </div>
                </div>

                {listEvents.upcoming.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '40px', color: '#9B8AAB', fontSize: '14px' }}>
                    예정된 일정이 없어요 ✿
                  </div>
                ) : listEvents.upcoming.map(e => {
                  const c = getCountry(e.country);
                  const g = getGenre(e.genre);
                  const dday = calcDday(e.subKind === 'deadline' ? e.deadline : e.auditionDate);
                  const isToday = e.date.toDateString() === new Date().toDateString();
                  return (
                    <div key={e.id + e.subKind} onClick={() => setDetailItem(e)} style={{ background: 'white', borderRadius: '14px', padding: '14px 16px', marginBottom: '10px', borderLeft: `4px solid #FF8FA3`, display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer' }}>
                      <div style={{ position: 'relative', flex: '0 0 56px' }}>
                        <GenreIcon genre={e.genre} size={56} />
                        <div style={{ position: 'absolute', bottom: '-2px', right: '-4px' }}>
                          <Flag code={e.country} size={22} />
                        </div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '4px', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '14px', fontWeight: '700', color: '#5A4A6A' }}>
                            {e.subKind === 'deadline' ? '⏰ [마감] ' : '🎬 '}{e.title}
                          </span>
                          {dday !== null && (
                            <span style={{ background: ddayColor(dday), color: 'white', padding: '2px 8px', borderRadius: '10px', fontSize: '10px', fontWeight: '800' }}>
                              {isToday ? '오늘' : formatDday(dday)}
                            </span>
                          )}
                          <span style={{ fontSize: '10px', padding: '2px 8px', background: g.bg, color: g.text, borderRadius: '7px', fontWeight: '600' }}>
                            {g.emoji} {g.name}
                          </span>
                        </div>
                        <div style={{ fontSize: '11px', color: '#7B6A8B' }}>
                          {e.date.getMonth() + 1}월 {e.date.getDate()}일 · {e.location}
                        </div>
                        {e.notes && <div style={{ fontSize: '10px', color: '#9B8AAB', marginTop: '4px' }}>📝 {e.notes}</div>}
                      </div>
                    </div>
                  );
                })}

                {listEvents.past.length > 0 && (
                  <>
                    <div style={{ marginTop: '24px', padding: '0 4px', fontSize: '13px', fontWeight: '700', color: '#9B8AAB', marginBottom: '10px' }}>
                      📁 지난 일정 {listEvents.past.length}개
                    </div>
                    {listEvents.past.slice(0, 10).map(e => {
                      const g = getGenre(e.genre);
                      return (
                        <div key={e.id + e.subKind + 'p'} onClick={() => setDetailItem(e)} style={{ background: '#FAFAFC', borderRadius: '12px', padding: '10px 12px', marginBottom: '6px', opacity: 0.7, display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                          <Flag code={e.country} size={24} />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '12px', color: '#7B6A8B', fontWeight: '600' }}>{e.title}</div>
                            <div style={{ fontSize: '10px', color: '#9B8AAB' }}>
                              {e.date.getMonth() + 1}월 {e.date.getDate()}일 · {g.emoji} {g.name}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* Auditions Tab */}
        {tab === 'auditions' && (
          <div>
            <div style={{ background: 'white', borderRadius: '18px', padding: '14px', marginBottom: '14px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
              <Filter size={16} color="#9B8AAB" />
              <select value={filterCountry} onChange={e => setFilterCountry(e.target.value)} style={selectStyle}>
                <option value="all">🌍 모든 국가</option>
                {COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}
              </select>
              <select value={filterGenre} onChange={e => setFilterGenre(e.target.value)} style={selectStyle}>
                <option value="all">🎀 모든 장르</option>
                {GENRES.map(g => <option key={g.id} value={g.id}>{g.emoji} {g.name}</option>)}
              </select>
              <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={selectStyle}>
                <option value="all">전체 상태</option>
                {STATUS_FLOW.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
              <button onClick={() => { setEditingItem(null); setModalType('audition'); }} style={{ ...primaryBtn, marginLeft: 'auto' }}>
                <Plus size={16} /> 오디션 추가
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '14px' }}>
              {filteredAuditions.length === 0 ? (
                <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: '#9B8AAB' }}>
                  지원한 오디션이 없어요. + 버튼으로 추가해보세요 ✿
                </div>
              ) : filteredAuditions.map(a => {
                const c = getCountry(a.country);
                const g = getGenre(a.genre);
                const s = getStatus(a.status);
                const dday = calcDday(a.auditionDate);
                return (
                  <div key={a.id} onClick={() => setDetailItem(a)} style={{ background: 'white', borderRadius: '18px', padding: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.05)', borderTop: `4px solid ${c.color}`, cursor: 'pointer', position: 'relative', display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    {dday !== null && dday >= 0 && dday <= 30 && (
                      <div style={{ position: 'absolute', top: '12px', right: '12px', background: ddayColor(dday), color: 'white', padding: '4px 10px', borderRadius: '18px', fontSize: '11px', fontWeight: '800' }}>
                        {formatDday(dday)}
                      </div>
                    )}
                    <div style={{ flex: '0 0 64px', position: 'relative' }}>
                      <GenreIcon genre={a.genre} size={64} />
                      <div style={{ position: 'absolute', bottom: '-2px', right: '-4px', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}>
                        <Flag code={a.country} size={26} />
                      </div>
                    </div>
                    <div style={{ flex: 1, paddingRight: '50px' }}>
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontSize: '10px', padding: '2px 8px', background: g.bg, color: g.text, borderRadius: '7px', fontWeight: '600' }}>
                          {g.emoji} {g.name}
                        </span>
                        <span style={{ fontSize: '10px', color: '#9B8AAB' }}>{c.name}</span>
                      </div>
                      <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#5A4A6A', margin: 0 }}>{a.title}</h3>
                      <div style={{ fontSize: '11px', color: '#9B8AAB' }}>{a.company}</div>
                      <div style={{ display: 'inline-block', marginTop: '8px', padding: '3px 9px', background: s.color, color: s.text, borderRadius: '7px', fontSize: '10px', fontWeight: '700' }}>{s.label}</div>
                      <div style={{ fontSize: '11px', color: '#7B6A8B', marginTop: '8px' }}>
                        {a.deadline && <div>⏰ 마감: {a.deadline}</div>}
                        {a.auditionDate && <div>📅 오디션: {a.auditionDate}</div>}
                        {a.location && <div>📍 {a.location}</div>}
                      </div>
                      <div style={{ display: 'flex', gap: '4px', marginTop: '10px' }}>
                        {STATUS_FLOW.slice(0, 6).map((sf, idx) => {
                          const ci = STATUS_FLOW.findIndex(x => x.id === a.status);
                          return <div key={sf.id} style={{ flex: 1, height: '4px', borderRadius: '2px', background: idx <= ci && a.status !== 'rejected' ? sf.text : '#F0F0F4' }} />;
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Classes Tab */}
        {tab === 'classes' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '14px' }}>
              <button onClick={() => { setEditingItem(null); setModalType('class'); }} style={primaryBtn}>
                <Plus size={16} /> 수업 추가
              </button>
            </div>

            <div style={{ background: 'white', borderRadius: '18px', padding: '18px', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#6B47B8', marginTop: 0, marginBottom: '14px' }}>주간 시간표 ✿</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
                {['일', '월', '화', '수', '목', '금', '토'].map((d, idx) => {
                  const day = classes.filter(c => c.dayOfWeek === idx).sort((a, b) => a.time.localeCompare(b.time));
                  return (
                    <div key={d} style={{ minHeight: '120px', background: '#FAFAFC', borderRadius: '10px', padding: '8px' }}>
                      <div style={{ fontSize: '11px', fontWeight: '700', color: idx === 0 ? '#FF8FA3' : idx === 6 ? '#7BB7E0' : '#9B8AAB', textAlign: 'center', marginBottom: '8px' }}>{d}</div>
                      {day.map(c => {
                        const ct = getClassType(c.type);
                        return (
                          <div key={c.id} style={{ background: ct.bg, padding: '6px', borderRadius: '8px', borderLeft: `3px solid ${ct.color}`, marginBottom: '4px' }}>
                            <div style={{ fontSize: '10px', fontWeight: '700', color: ct.color }}>{ct.emoji} {ct.name}</div>
                            <div style={{ fontSize: '9px', color: '#7B6A8B', marginTop: '2px' }}>{c.time}</div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
              {classes.map(c => {
                const ct = getClassType(c.type);
                const dayName = ['일', '월', '화', '수', '목', '금', '토'][c.dayOfWeek];
                return (
                  <div key={c.id} style={{ background: 'white', borderRadius: '14px', padding: '14px', borderLeft: `4px solid ${ct.color}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: ct.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>{ct.emoji}</div>
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: '700', color: '#5A4A6A' }}>{ct.name}</div>
                          <div style={{ fontSize: '11px', color: '#9B8AAB' }}>{c.teacher} 선생님</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button onClick={() => { setEditingItem(c); setModalType('class'); }} style={miniBtn}><Edit2 size={12} /></button>
                        <button onClick={() => deleteClass(c.id)} style={miniBtn}><Trash2 size={12} /></button>
                      </div>
                    </div>
                    <div style={{ marginTop: '10px', fontSize: '12px', color: '#7B6A8B', lineHeight: 1.6 }}>
                      <div>📅 매주 {dayName}요일 {c.time} ({c.duration}분)</div>
                      {c.location && <div>📍 {c.location}</div>}
                      {c.notes && <div>📝 {c.notes}</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {modalType === 'audition' && <AuditionModal item={editingItem} onSave={saveAudition} onClose={() => { setModalType(null); setEditingItem(null); }} />}
      {modalType === 'class' && <ClassModal item={editingItem} onSave={saveClass} onClose={() => { setModalType(null); setEditingItem(null); }} />}
      {detailItem && <DetailModal item={detailItem} onClose={() => setDetailItem(null)}
        onEdit={() => { setEditingItem(detailItem); setDetailItem(null); setModalType('audition'); }}
        onDelete={() => { deleteAudition(detailItem.id); setDetailItem(null); }}
        onUpdate={(u) => { setAuditions(auditions.map(a => a.id === u.id ? u : a)); setDetailItem(u); }} />}
    </div>
  );
}

// ========== Detail Modal ==========
function DetailModal({ item, onClose, onEdit, onDelete, onUpdate }) {
  const [tab, setTab] = useState('info');
  const [newReview, setNewReview] = useState({ date: new Date().toISOString().split('T')[0], rating: 3, content: '', feedback: '' });
  const c = COUNTRIES.find(x => x.code === item.country) || COUNTRIES[0];
  const g = GENRES.find(x => x.id === item.genre) || GENRES[0];
  const s = STATUS_FLOW.find(x => x.id === item.status) || STATUS_FLOW[0];
  const dday = calcDday(item.auditionDate);

  const handleFile = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(f => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const att = { id: 'p' + Date.now() + Math.random(), name: f.name,
          type: f.type.startsWith('image') ? 'image' : f.type.startsWith('video') ? 'video' : 'file',
          data: ev.target.result, addedAt: new Date().toISOString() };
        onUpdate({ ...item, portfolio: [...(item.portfolio || []), att] });
      };
      reader.readAsDataURL(f);
    });
  };
  const addLink = () => {
    const url = prompt('영상 링크 (YouTube, Vimeo 등)');
    if (!url) return;
    onUpdate({ ...item, portfolio: [...(item.portfolio || []), { id: 'p' + Date.now(), name: url, type: 'link', data: url, addedAt: new Date().toISOString() }] });
  };
  const addReview = () => {
    if (!newReview.content.trim()) return alert('후기 내용을 입력해주세요');
    onUpdate({ ...item, reviews: [...(item.reviews || []), { ...newReview, id: 'r' + Date.now() }] });
    setNewReview({ date: new Date().toISOString().split('T')[0], rating: 3, content: '', feedback: '' });
  };

  return (
    <div style={modalOverlay}>
      <div style={{ ...modalContent, maxWidth: '600px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ position: 'relative' }}>
              <GenreIcon genre={item.genre} size={56} />
              <div style={{ position: 'absolute', bottom: '-2px', right: '-4px' }}>
                <Flag code={item.country} size={24} />
              </div>
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#6B47B8' }}>{item.title}</h2>
              <div style={{ fontSize: '12px', color: '#9B8AAB', marginTop: '2px' }}>{item.company} · {g.name}</div>
              <div style={{ marginTop: '6px', display: 'flex', gap: '6px' }}>
                <span style={{ padding: '3px 9px', background: s.color, color: s.text, borderRadius: '7px', fontSize: '11px', fontWeight: '700' }}>{s.label}</span>
                {dday !== null && dday >= 0 && (
                  <span style={{ padding: '3px 9px', background: ddayColor(dday), color: 'white', borderRadius: '7px', fontSize: '11px', fontWeight: '700' }}>{formatDday(dday)}</span>
                )}
              </div>
            </div>
          </div>
          <button onClick={onClose} style={iconBtn}><X size={18} /></button>
        </div>

        <div style={{ display: 'flex', gap: '4px', marginBottom: '14px', borderBottom: '2px solid #F5F0F8' }}>
          {[
            { id: 'info', label: '정보' },
            { id: 'portfolio', label: `📎 포트폴리오 (${item.portfolio?.length || 0})` },
            { id: 'reviews', label: `📝 후기 (${item.reviews?.length || 0})` },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: '10px 12px', border: 'none', background: 'transparent',
              borderBottom: tab === t.id ? '2px solid #A78BFA' : '2px solid transparent',
              color: tab === t.id ? '#6B47B8' : '#9B8AAB',
              fontWeight: tab === t.id ? '700' : '500', fontSize: '12px', cursor: 'pointer', marginBottom: '-2px',
            }}>{t.label}</button>
          ))}
        </div>

        {tab === 'info' && (
          <div style={{ fontSize: '13px', color: '#5A4A6A', lineHeight: 1.8 }}>
            {item.deadline && <div>⏰ <strong>마감:</strong> {item.deadline}</div>}
            {item.auditionDate && <div>📅 <strong>오디션:</strong> {item.auditionDate}</div>}
            {item.location && <div>📍 <strong>장소:</strong> {item.location}</div>}
            {item.notes && <div style={{ marginTop: '10px', padding: '10px', background: '#FAFAFC', borderRadius: '10px' }}>📝 {item.notes}</div>}
            {item.link && (
              <div style={{ marginTop: '10px' }}>
                <a href={item.link} target="_blank" rel="noreferrer" style={{ color: '#A78BFA', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <ExternalLink size={14} /> 공고 링크 열기
                </a>
              </div>
            )}
            <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
              <button onClick={onEdit} style={{ ...secondaryBtn, flex: 1 }}>수정</button>
              <button onClick={onDelete} style={{ ...secondaryBtn, flex: 1, color: '#FF6B81' }}>삭제</button>
            </div>
          </div>
        )}

        {tab === 'portfolio' && (
          <div>
            <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
              <label style={{ ...primaryBtn, cursor: 'pointer', flex: 1, justifyContent: 'center' }}>
                <Upload size={14} /> 파일 업로드
                <input type="file" multiple accept="image/*,video/*" onChange={handleFile} style={{ display: 'none' }} />
              </label>
              <button onClick={addLink} style={{ ...secondaryBtn, flex: 1 }}><ExternalLink size={14} style={{ marginRight: '6px' }} /> 링크 추가</button>
            </div>
            {(!item.portfolio || item.portfolio.length === 0) ? (
              <div style={{ textAlign: 'center', padding: '30px', color: '#9B8AAB', fontSize: '13px' }}>
                자기소개 영상, 사진을 추가해보세요 ✿
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                {item.portfolio.map(p => (
                  <div key={p.id} style={{ background: '#FAFAFC', borderRadius: '10px', padding: '6px', position: 'relative' }}>
                    <button onClick={() => onUpdate({ ...item, portfolio: item.portfolio.filter(x => x.id !== p.id) })}
                      style={{ ...miniBtn, position: 'absolute', top: '4px', right: '4px', background: 'rgba(255,255,255,0.9)', zIndex: 2 }}>
                      <X size={10} />
                    </button>
                    {p.type === 'image' && <img src={p.data} alt="" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />}
                    {p.type === 'video' && <video src={p.data} controls style={{ width: '100%', height: '120px', borderRadius: '8px', background: 'black' }} />}
                    {p.type === 'link' && (
                      <a href={p.data} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '120px', background: 'linear-gradient(135deg, #FFE5EC, #E0D6FF)', borderRadius: '8px', textDecoration: 'none', color: '#6B47B8' }}>
                        🎬
                      </a>
                    )}
                    <div style={{ fontSize: '10px', color: '#7B6A8B', marginTop: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'reviews' && (
          <div>
            <div style={{ background: '#FAFAFC', padding: '12px', borderRadius: '12px', marginBottom: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: '700', color: '#6B47B8', marginBottom: '8px' }}>새 후기 작성</div>
              <input type="date" value={newReview.date} onChange={e => setNewReview({ ...newReview, date: e.target.value })} style={{ ...inputStyle, marginBottom: '8px' }} />
              <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                {[1, 2, 3, 4, 5].map(n => (
                  <button key={n} onClick={() => setNewReview({ ...newReview, rating: n })} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}>
                    <Star size={20} fill={n <= newReview.rating ? '#FFB800' : 'none'} color={n <= newReview.rating ? '#FFB800' : '#D1D5DB'} />
                  </button>
                ))}
              </div>
              <textarea value={newReview.content} onChange={e => setNewReview({ ...newReview, content: e.target.value })} placeholder="현장 분위기, 내가 한 것, 느낀 점..." style={{ ...inputStyle, minHeight: '60px', resize: 'vertical', marginBottom: '8px' }} />
              <textarea value={newReview.feedback} onChange={e => setNewReview({ ...newReview, feedback: e.target.value })} placeholder="심사위원 피드백, 다음에 보완할 점..." style={{ ...inputStyle, minHeight: '50px', resize: 'vertical', marginBottom: '8px' }} />
              <button onClick={addReview} style={{ ...primaryBtn, width: '100%', justifyContent: 'center' }}>후기 저장</button>
            </div>
            {(!item.reviews || item.reviews.length === 0) ? (
              <div style={{ textAlign: 'center', padding: '20px', color: '#9B8AAB', fontSize: '13px' }}>아직 후기가 없어요 ✿</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[...item.reviews].reverse().map(r => (
                  <div key={r.id} style={{ background: 'white', border: '2px solid #F5F0F8', borderRadius: '12px', padding: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{ fontSize: '11px', color: '#9B8AAB' }}>{r.date}</span>
                        <div style={{ display: 'flex', gap: '1px' }}>
                          {[1, 2, 3, 4, 5].map(n => (
                            <Star key={n} size={12} fill={n <= r.rating ? '#FFB800' : 'none'} color={n <= r.rating ? '#FFB800' : '#D1D5DB'} />
                          ))}
                        </div>
                      </div>
                      <button onClick={() => onUpdate({ ...item, reviews: item.reviews.filter(x => x.id !== r.id) })} style={miniBtn}><Trash2 size={11} /></button>
                    </div>
                    {r.content && <div style={{ fontSize: '13px', color: '#5A4A6A', whiteSpace: 'pre-wrap', marginBottom: '6px' }}>{r.content}</div>}
                    {r.feedback && (
                      <div style={{ background: '#FFF1E5', padding: '8px', borderRadius: '8px', fontSize: '12px', color: '#C77B47' }}>
                        <strong>피드백:</strong> {r.feedback}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ========== Form Modals ==========
function AuditionModal({ item, onSave, onClose }) {
  const [form, setForm] = useState(item || {
    title: '', country: 'KR', genre: 'singer', company: '',
    deadline: '', auditionDate: '', location: '', status: 'planned', notes: '', link: '',
    portfolio: [], reviews: [],
  });

  return (
    <div style={modalOverlay}>
      <div style={modalContent}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#6B47B8' }}>{item ? '오디션 수정' : '오디션 추가 🎬'}</h2>
          <button onClick={onClose} style={iconBtn}><X size={18} /></button>
        </div>
        <Field label="오디션명"><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={inputStyle} placeholder="예: SM 글로벌 오디션" /></Field>
        <Field label="국가">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
            {COUNTRIES.map(c => (
              <button key={c.code} onClick={() => setForm({ ...form, country: c.code })} style={{
                padding: '10px', borderRadius: '10px', cursor: 'pointer',
                border: form.country === c.code ? `2px solid ${c.color}` : '2px solid #F0F0F4',
                background: form.country === c.code ? c.color : 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '12px',
              }}>
                <Flag code={c.code} size={22} /> {c.name}
              </button>
            ))}
          </div>
        </Field>
        <Field label="장르">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
            {GENRES.map(genre => {
              const active = form.genre === genre.id;
              return (
                <button key={genre.id} onClick={() => setForm({ ...form, genre: genre.id })} style={{
                  padding: '8px', borderRadius: '10px', cursor: 'pointer',
                  border: active ? `2px solid ${genre.text}` : '2px solid #F0F0F4',
                  background: active ? genre.bg : 'white',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px',
                  fontSize: '11px', fontWeight: '600', color: active ? genre.text : '#9B8AAB',
                }}>
                  <GenreIcon genre={genre.id} size={36} /> {genre.name}
                </button>
              );
            })}
          </div>
        </Field>
        <Field label="회사/주최"><input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} style={inputStyle} /></Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="지원 마감"><input type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} style={inputStyle} /></Field>
          <Field label="오디션 일자"><input type="date" value={form.auditionDate} onChange={e => setForm({ ...form, auditionDate: e.target.value })} style={inputStyle} /></Field>
        </div>
        <Field label="장소"><input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} style={inputStyle} /></Field>
        <Field label="상태">
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} style={inputStyle}>
            {STATUS_FLOW.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </Field>
        <Field label="공고 링크"><input value={form.link} onChange={e => setForm({ ...form, link: e.target.value })} style={inputStyle} placeholder="https://..." /></Field>
        <Field label="메모"><textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} style={{ ...inputStyle, minHeight: '70px', resize: 'vertical' }} /></Field>
        <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
          <button onClick={onClose} style={{ ...secondaryBtn, flex: 1 }}>취소</button>
          <button onClick={() => onSave(form)} style={{ ...primaryBtn, flex: 1, justifyContent: 'center' }}>저장</button>
        </div>
      </div>
    </div>
  );
}

function ClassModal({ item, onSave, onClose }) {
  const [form, setForm] = useState(item || { type: 'song', teacher: '', dayOfWeek: 1, time: '19:00', duration: 60, location: '', notes: '' });
  return (
    <div style={modalOverlay}>
      <div style={modalContent}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#6B47B8' }}>{item ? '수업 수정' : '수업 추가 📚'}</h2>
          <button onClick={onClose} style={iconBtn}><X size={18} /></button>
        </div>
        <Field label="수업 종류">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
            {CLASS_TYPES.map(ct => (
              <button key={ct.id} onClick={() => setForm({ ...form, type: ct.id })} style={{
                padding: '10px', borderRadius: '10px', cursor: 'pointer',
                border: form.type === ct.id ? `2px solid ${ct.color}` : '2px solid #F0F0F4',
                background: form.type === ct.id ? ct.bg : 'white',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                fontSize: '12px', fontWeight: '600', color: form.type === ct.id ? ct.color : '#9B8AAB',
              }}>
                <span style={{ fontSize: '20px' }}>{ct.emoji}</span> {ct.name}
              </button>
            ))}
          </div>
        </Field>
        <Field label="선생님"><input value={form.teacher} onChange={e => setForm({ ...form, teacher: e.target.value })} style={inputStyle} /></Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
          <Field label="요일">
            <select value={form.dayOfWeek} onChange={e => setForm({ ...form, dayOfWeek: parseInt(e.target.value) })} style={inputStyle}>
              {['일', '월', '화', '수', '목', '금', '토'].map((d, i) => <option key={i} value={i}>{d}요일</option>)}
            </select>
          </Field>
          <Field label="시간"><input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} style={inputStyle} /></Field>
          <Field label="시간(분)"><input type="number" value={form.duration} onChange={e => setForm({ ...form, duration: parseInt(e.target.value) || 60 })} style={inputStyle} /></Field>
        </div>
        <Field label="장소"><input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} style={inputStyle} /></Field>
        <Field label="메모"><textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }} /></Field>
        <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
          <button onClick={onClose} style={{ ...secondaryBtn, flex: 1 }}>취소</button>
          <button onClick={() => onSave(form)} style={{ ...primaryBtn, flex: 1, justifyContent: 'center' }}>저장</button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ fontSize: '12px', fontWeight: '600', color: '#7B6A8B', marginBottom: '6px' }}>{label}</div>
      {children}
    </div>
  );
}

// ========== Styles ==========
const inputStyle = { width: '100%', padding: '10px 12px', border: '2px solid #F0E5F0', borderRadius: '10px', fontSize: '13px', background: '#FFFAFC', color: '#5A4A6A', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' };
const selectStyle = { ...inputStyle, width: 'auto', padding: '8px 12px', fontSize: '12px', cursor: 'pointer' };
const primaryBtn = { padding: '10px 16px', background: 'linear-gradient(135deg, #FFB6C1 0%, #C7A3F0 100%)', color: 'white', border: 'none', borderRadius: '12px', fontSize: '13px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' };
const secondaryBtn = { padding: '10px 16px', background: '#F5F0F8', color: '#7B6A8B', border: 'none', borderRadius: '12px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' };
const iconBtn = { width: '34px', height: '34px', border: 'none', background: '#F5F0F8', borderRadius: '10px', cursor: 'pointer', color: '#7B6A8B', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const miniBtn = { width: '24px', height: '24px', border: 'none', background: '#F5F0F8', borderRadius: '6px', cursor: 'pointer', color: '#9B8AAB', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const modalOverlay = { position: 'fixed', inset: 0, background: 'rgba(91, 71, 184, 0.2)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '20px' };
const modalContent = { background: 'white', borderRadius: '24px', padding: '24px', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(91, 71, 184, 0.3)' };
