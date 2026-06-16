export interface Feedback {
  id: string;
  text: string;
  rating: number; // 1 to 5 stars
  timestamp: string;
  source?: string; // e.g. "TikTok", "Manual"
  username?: string; // e.g. "@nurul_fashionist"
}

export interface CustomerMotive {
  title: string;
  description: string;
}

export interface CustomerFear {
  title: string;
  description: string;
}

export interface ValueSought {
  title: string;
  description: string;
}

export interface SentimentAnalysis {
  positivePercent: number;
  neutralPercent: number;
  negativePercent: number;
  summary: string;
}

export interface PsychologyAnalysis {
  motives: CustomerMotive[];
  fears: CustomerFear[];
  valuesSought: ValueSought[];
}

export interface BehaviorAnalysis {
  decisionStyle: string;
  loyaltyPrediction: string;
  priceSensitivity: string;
  hotTriggers: string[];
}

export interface MarketingRecommendation {
  title: string;
  text: string;
}

export interface SalesScript {
  platform: string;
  script: string;
}

export interface StoryboardScene {
  sceneNumber: number;
  visual: string;
  audio: string;
  duration: string;
}

export interface DashboardAnalysisResult {
  overallSentiment: SentimentAnalysis;
  psychology: PsychologyAnalysis;
  behavior: BehaviorAnalysis;
  recommendations: MarketingRecommendation[];
  salesScripts: SalesScript[];
  storyboard?: StoryboardScene[];
}

export interface AvatarConfig {
  age: number;
  gender: "Lelaki" | "Perempuan";
  occupation: string;
  decisionMaker: boolean;
  productType?: string;
  category?: string;
  industry?: string;
  price?: string;
  avatarUrl?: string;
  speechUrl?: string;
  scriptMessage?: string;
  isGenerating?: boolean;
}
