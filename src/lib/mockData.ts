export type SocialPlatform = 'Twitter' | 'Facebook' | 'Instagram' | 'LinkedIn' | 'YouTube' | 'Reddit' | 'TikTok';
export type PostCategory = 'Application' | 'Renewal' | 'Appointments' | 'Tatkal' | 'Visa' | 'Travel Issues' | 'Government Announcements' | 'Scams/Fraud' | 'News' | 'Personal Experiences';
export type Sentiment = 'Positive' | 'Neutral' | 'Negative';
export type Language = 'en' | 'hi' | 'pa' | 'es' | 'fr' | 'de' | 'ar' | 'zh' | 'ru' | 'ja';

export interface SocialPost {
  id: string;
  platform: SocialPlatform;
  creatorHandle: string;
  originalContent: string;
  originalLanguage: Language;
  createdAt: string; // ISO String
  region: string;
  engagement: {
    likes: number;
    shares: number;
    comments: number;
  };
  // NLP Processed Fields (simulated)
  category: PostCategory;
  sentiment: Sentiment;
  isGibberish: boolean;
  summary: string;
  translatedContent?: Partial<Record<Language, string>>; 
  clusterId?: string;
}

const SAMPLE_CONTENT: Record<PostCategory, string[]> = {
  'Application': [
    'Just submitted my passport application online. The new portal is surprisingly smooth!',
    'Can someone tell me what documents are required for a fresh passport application in Mumbai?'
  ],
  'Renewal': [
    'Passport renewal took only 3 days! Incredible service by the passport office.',
    'My passport is expiring next month. Is it better to renew via Tatkal or normal?'
  ],
  'Appointments': [
    'No appointments available in Delhi for the next 3 months. This is ridiculous!',
    'Got lucky and found a cancelled slot for tomorrow at the Pune PSK.'
  ],
  'Tatkal': [
    'Tatkal passport arrived in 24 hours. Well worth the extra fee.',
    'Applied under Tatkal but police verification is pending for a week. What should I do?'
  ],
  'Visa': [
    'Finally got my US Visa stamped on the new passport!',
    'Schengen visa rejected because passport doesn\'t have 6 months validity. FML.'
  ],
  'Travel Issues': [
    'Stuck at immigration because of a typo in my passport surname. Please help @passportseva',
    'Lost my passport in Paris. The embassy process for an emergency certificate is a nightmare.'
  ],
  'Government Announcements': [
    'New e-passports with microchips will be rolled out by the end of this year.',
    'Official update: Passport application fees to increase by 10% starting next month.'
  ],
  'Scams/Fraud': [
    'Beware of fake websites claiming to book fast passport appointments for $100.',
    'Got a call from someone claiming to be from the passport office asking for OTP. Scam!'
  ],
  'News': [
    'Passport index 2024 released. Our passport ranking has improved by 2 spots.',
    'Millions of citizens are waiting for passport renewals post-pandemic.'
  ],
  'Personal Experiences': [
    'The staff at the Bangalore PSK were incredibly helpful and courteous today.',
    'Waited 4 hours in line just for biometric verification. Exhausting day.'
  ]
};

const PLATFORMS: SocialPlatform[] = ['Twitter', 'Facebook', 'Instagram', 'LinkedIn', 'YouTube', 'Reddit', 'TikTok'];
const REGIONS = ['India', 'USA', 'UK', 'Canada', 'Australia', 'UAE', 'Singapore'];

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateMockPosts(count: number = 100): SocialPost[] {
  const posts: SocialPost[] = [];
  const now = Date.now();
  
  for (let i = 0; i < count; i++) {
    // Distribute time across the last 24 hours
    const timestamp = now - randomInt(0, 24 * 60 * 60 * 1000);
    const category = randomChoice(Object.keys(SAMPLE_CONTENT) as PostCategory[]);
    const content = randomChoice(SAMPLE_CONTENT[category]);
    
    // Simulate some gibberish
    const isGibberish = Math.random() < 0.05; 
    const finalContent = isGibberish ? 'kjashdkj asdh asdjk passport jksdh' : content;
    
    posts.push({
      id: `post-${i}-${Date.now()}`,
      platform: randomChoice(PLATFORMS),
      creatorHandle: `@user_${randomInt(1000, 9999)}`,
      originalContent: finalContent,
      originalLanguage: 'en', // Mock primarily in English for simplicity, can expand
      createdAt: new Date(timestamp).toISOString(),
      region: randomChoice(REGIONS),
      engagement: {
        likes: randomInt(0, 5000),
        shares: randomInt(0, 1000),
        comments: randomInt(0, 500)
      },
      category,
      sentiment: isGibberish ? 'Neutral' : (content.toLowerCase().includes('ridiculous') || content.toLowerCase().includes('nightmare') || content.toLowerCase().includes('scam') || content.toLowerCase().includes('rejected') ? 'Negative' : (content.toLowerCase().includes('incredible') || content.toLowerCase().includes('helpful') || content.toLowerCase().includes('smooth') ? 'Positive' : 'Neutral')),
      isGibberish,
      summary: isGibberish ? 'Gibberish content' : `A user discusses passport ${category.toLowerCase()} experience.`,
      clusterId: `cluster-${category}`, // Simplistic clustering by category
    });
  }
  
  // Sort by newest first
  return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
