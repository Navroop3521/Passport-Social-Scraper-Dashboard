'use client';

import { SocialPost, Language } from '@/lib/mockData';
import { formatDistanceToNow } from 'date-fns';
import { ThumbsUp, MessageCircle, Share2, AlertTriangle, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';

interface PostCardProps {
  post: SocialPost;
  targetLanguage: Language | 'original';
}

export default function PostCard({ post, targetLanguage }: PostCardProps) {
  const [translations, setTranslations] = useState<Record<string, string>>({
    [post.originalLanguage || 'en']: post.originalContent
  });
  const [translating, setTranslating] = useState(false);

  useEffect(() => {
    if (targetLanguage === 'original' || targetLanguage === post.originalLanguage) {
      return;
    }

    if (translations[targetLanguage]) {
      return;
    }

    const fetchTranslation = async () => {
      setTranslating(true);
      try {
        const res = await fetch('/api/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: post.originalContent,
            targetLanguage: targetLanguage
          })
        });
        if (res.ok) {
          const data = await res.json();
          setTranslations(prev => ({
            ...prev,
            [targetLanguage]: data.translatedText
          }));
        }
      } catch (err) {
        console.error('Translation error:', err);
      } finally {
        setTranslating(false);
      }
    };

    fetchTranslation();
  }, [targetLanguage, post.originalContent, post.originalLanguage, translations]);

  const getPlatformColor = (platform: string) => {
    switch(platform) {
      case 'Twitter': return '#1DA1F2';
      case 'Facebook': return '#4267B2';
      case 'Instagram': return '#E1306C';
      case 'LinkedIn': return '#0077B5';
      case 'YouTube': return '#FF0000';
      case 'Reddit': return '#FF4500';
      case 'TikTok': return '#00ffff';
      default: return 'var(--text-secondary)';
    }
  };

  const getSentimentBadge = (sentiment: string) => {
    switch(sentiment) {
      case 'Positive': return 'badge-success';
      case 'Negative': return 'badge-danger';
      default: return 'badge-neutral';
    }
  };

  const displayContent = targetLanguage === 'original' 
    ? post.originalContent 
    : (translations[targetLanguage] || (translating ? '' : post.originalContent));

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="flex justify-between items-center">
        <div className="flex items-center" style={{ gap: '0.75rem' }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: getPlatformColor(post.platform), display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '0.75rem' }}>
            {post.platform.substring(0, 1)}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{post.creatorHandle}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })} • {post.region}
            </div>
          </div>
        </div>
        
        <div className="flex" style={{ gap: '0.5rem' }}>
           <span className={`badge ${getSentimentBadge(post.sentiment)}`}>{post.sentiment}</span>
           <span className="badge badge-primary">{post.category}</span>
        </div>
      </div>
      
      {post.isGibberish && (
        <div style={{ padding: '0.5rem', backgroundColor: 'rgba(245, 158, 11, 0.1)', borderLeft: '3px solid var(--warning)', color: 'var(--warning)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
           <AlertTriangle size={16} /> Flagged as potential gibberish/spam
        </div>
      )}

      <div style={{ position: 'relative' }}>
        {translating ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 0', color: 'var(--text-secondary)' }}>
            <Loader2 size={16} className="animate-spin" /> Translating...
          </div>
        ) : (
          <p style={{ color: 'var(--text-primary)', fontSize: '1rem', whiteSpace: 'pre-wrap' }}>
            {displayContent}
          </p>
        )}
      </div>
      
      <div style={{ backgroundColor: 'var(--bg-color-tertiary)', padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', fontSize: '0.875rem' }}>
         <div style={{ fontWeight: 600, marginBottom: '0.25rem', color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase' }}>AI Summary</div>
         <p>{post.summary}</p>
      </div>

      <div className="flex" style={{ gap: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
        <div className="flex items-center" style={{ gap: '0.3rem' }}><ThumbsUp size={16} /> {post.engagement.likes}</div>
        <div className="flex items-center" style={{ gap: '0.3rem' }}><MessageCircle size={16} /> {post.engagement.comments}</div>
        <div className="flex items-center" style={{ gap: '0.3rem' }}><Share2 size={16} /> {post.engagement.shares}</div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}} />
    </div>
  );
}
