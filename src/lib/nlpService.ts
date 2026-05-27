import { SocialPost, Language } from './mockData';

const TRANSLATIONS: Record<string, Record<Language, string>> = {
  // Simple mocked translations for demonstration
  'Just submitted my passport application online. The new portal is surprisingly smooth!': {
    en: 'Just submitted my passport application online. The new portal is surprisingly smooth!',
    hi: 'मैंने अभी अपना पासपोर्ट आवेदन ऑनलाइन जमा किया है। नया पोर्टल आश्चर्यजनक रूप से सुचारू है!',
    pa: 'ਮੈਂ ਹੁਣੇ ਆਪਣੀ ਪਾਸਪੋਰਟ ਅਰਜ਼ੀ ਆਨਲਾਈਨ ਜਮ੍ਹਾਂ ਕਰਵਾਈ ਹੈ। ਨਵਾਂ ਪੋਰਟਲ ਹੈਰਾਨੀਜਨਕ ਤੌਰ ਤੇ ਨਿਰਵਿਘਨ ਹੈ!',
    es: 'Acabo de enviar mi solicitud de pasaporte en línea. ¡El nuevo portal es sorprendentemente fluido!',
    fr: 'Je viens de soumettre ma demande de passeport en ligne. Le nouveau portail est étonnamment fluide !',
    de: 'Ich habe gerade meinen Reisepassantrag online eingereicht. Das neue Portal ist erstaunlich reibungslos!',
    ar: 'لقد قدمت للتو طلب جواز السفر الخاص بي عبر الإنترنت. البوابة الجديدة سلسة بشكل مدهش!',
    zh: '刚在网上提交了护照申请。新门户网站出奇地顺畅！',
    ru: 'Только что подал заявку на паспорт онлайн. Новый портал удивительно удобен!',
    ja: 'オンラインでパスポート申請を提出しました。新しいポータルは驚くほどスムーズです！'
  }
};

export async function translatePost(post: SocialPost, targetLanguage: Language): Promise<SocialPost> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  let translatedContent = post.originalContent;
  
  if (post.originalLanguage !== targetLanguage) {
    if (TRANSLATIONS[post.originalContent] && TRANSLATIONS[post.originalContent][targetLanguage]) {
       translatedContent = TRANSLATIONS[post.originalContent][targetLanguage];
    } else {
       // Mock translation by appending language code
       translatedContent = `[Translated to ${targetLanguage}]: ${post.originalContent}`;
    }
  }

  return {
    ...post,
    translatedContent: {
      ...post.translatedContent,
      [targetLanguage]: translatedContent
    }
  };
}
