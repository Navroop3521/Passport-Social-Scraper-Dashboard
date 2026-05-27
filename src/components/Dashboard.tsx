'use client';

import { useState, useEffect } from 'react';
import { SocialPost, Language } from '@/lib/mockData';
import PostCard from './PostCard';
import { Download, Filter, Search, Loader2, Globe } from 'lucide-react';
import Papa from 'papaparse';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function Dashboard() {
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [platform, setPlatform] = useState('');
  const [category, setCategory] = useState('');
  const [targetLanguage, setTargetLanguage] = useState<Language | 'original'>('original');
  
  const fetchPosts = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (search) query.append('q', search);
      if (platform) query.append('platform', platform);
      if (category) query.append('category', category);
      
      const res = await fetch(`/api/posts?${query.toString()}`);
      const data = await res.json();
      setPosts(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPosts();
    }, 300);
    return () => clearTimeout(timer);
  }, [search, platform, category]);

  const exportCSV = () => {
    const csv = Papa.unparse(posts.map(p => ({
      Platform: p.platform,
      Category: p.category,
      Sentiment: p.sentiment,
      Content: p.originalContent,
      Summary: p.summary,
      Date: new Date(p.createdAt).toLocaleString()
    })));
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'passport_posts.csv';
    link.click();
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text('Passport Posts Report', 14, 15);
    
    const tableData = posts.map(p => [
      p.platform,
      p.category,
      p.sentiment,
      p.originalContent.substring(0, 50) + '...'
    ]);
    
    autoTable(doc, {
      head: [['Platform', 'Category', 'Sentiment', 'Content Snippet']],
      body: tableData,
      startY: 20
    });
    
    doc.save('passport_posts.pdf');
  };

  return (
    <div className="container">
      <header className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', color: 'var(--primary-accent)' }}>Passport Social Scraper</h1>
          <p style={{ fontSize: '0.875rem' }}>Real-time NLP dashboard for passport-related social media posts</p>
        </div>
        <div className="flex" style={{ gap: '1rem' }}>
          <button onClick={exportCSV} className="btn btn-outline"><Download size={16}/> Export CSV</button>
          <button onClick={exportPDF} className="btn btn-outline"><Download size={16}/> Export PDF</button>
        </div>
      </header>

      <div className="grid" style={{ gridTemplateColumns: '250px 1fr', alignItems: 'start' }}>
        {/* Sidebar Filters */}
        <div className="glass-panel" style={{ padding: '1.5rem', position: 'sticky', top: '2rem' }}>
          <h3 className="flex items-center" style={{ gap: '0.5rem', marginBottom: '1rem' }}><Filter size={18}/> Filters</h3>
          
          <div className="flex-col" style={{ gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.25rem', display: 'block' }}>Search Keyword</label>
              <div style={{ position: 'relative' }}>
                <Search size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Search posts..." 
                  style={{ paddingLeft: '2rem' }}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.25rem', display: 'block' }}>Platform</label>
              <select className="select-field" value={platform} onChange={e => setPlatform(e.target.value)}>
                <option value="">All Platforms</option>
                <option value="Twitter">Twitter</option>
                <option value="Facebook">Facebook</option>
                <option value="Instagram">Instagram</option>
                <option value="Reddit">Reddit</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="YouTube">YouTube</option>
                <option value="TikTok">TikTok</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.25rem', display: 'block' }}>Category</label>
              <select className="select-field" value={category} onChange={e => setCategory(e.target.value)}>
                <option value="">All Categories</option>
                <option value="Application">Application</option>
                <option value="Renewal">Renewal</option>
                <option value="Appointments">Appointments</option>
                <option value="Tatkal">Tatkal</option>
                <option value="Visa">Visa</option>
                <option value="Travel Issues">Travel Issues</option>
                <option value="Government Announcements">Government Announcements</option>
                <option value="Scams/Fraud">Scams/Fraud</option>
                <option value="News">News</option>
                <option value="Personal Experiences">Personal Experiences</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Globe size={12} /> Translate All Posts To
              </label>
              <select className="select-field" value={targetLanguage} onChange={e => setTargetLanguage(e.target.value as Language | 'original')}>
                <option value="original">Original Language</option>
                <option value="en">English</option>
                <option value="hi">Hindi (हिन्दी)</option>
                <option value="pa">Punjabi (ਪੰਜਾਬੀ)</option>
                <option value="es">Spanish (Español)</option>
                <option value="fr">French (Français)</option>
                <option value="de">German (Deutsch)</option>
                <option value="ar">Arabic (العربية)</option>
                <option value="zh">Chinese (中文)</option>
                <option value="ru">Russian (Русский)</option>
                <option value="ja">Japanese (日本語)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Feed */}
        <div className="flex-col" style={{ gap: '1.5rem' }}>
          {loading ? (
             <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                <Loader2 size={32} style={{ animation: 'spin 1s linear infinite' }} />
             </div>
          ) : (
            <>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Showing {posts.length} posts</div>
              {posts.map(post => (
                <div key={post.id} className="animate-fade-in">
                  <PostCard post={post} targetLanguage={targetLanguage} />
                </div>
              ))}
              {posts.length === 0 && (
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No posts found matching the current filters.
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}} />
    </div>
  );
}
