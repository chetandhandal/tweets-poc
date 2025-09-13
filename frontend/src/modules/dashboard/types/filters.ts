export interface FilterState {
  search: string;
  keywords: string;
  company: string;
  dateRange: string;
  engagementMin: number | null;
  engagementMax: number | null;
  sentiment: string;
  sectors: string;
}

export interface SavedFilter {
  id: string;
  name: string;
  filters: FilterState;
  createdAt: Date;
}

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface CompanyOption extends FilterOption {
  count: number;
}

export interface SentimentOption extends FilterOption {
  percentage: number;
}

export const KEYWORDS_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All Keywords' },
  { value: 'ai', label: 'AI & Machine Learning' },
  { value: 'sustainability', label: 'Sustainability' },
  { value: 'earnings', label: 'Earnings & Finance' },
  { value: 'healthcare', label: 'Healthcare & Medicine' },
  { value: 'technology', label: 'Technology' },
  { value: 'safety', label: 'Safety & Regulation' },
  { value: 'innovation', label: 'Innovation' },
  { value: 'customer', label: 'Customer Experience' },
  { value: 'growth', label: 'Growth & Expansion' },
];

export const COMPANY_OPTIONS: CompanyOption[] = [
  { value: 'all', label: 'All', count: 2847 },
  { value: 'apple', label: 'Apple Inc.', count: 1234 },
  { value: 'microsoft', label: 'Microsoft Corp.', count: 987 },
  { value: 'amazon', label: 'Amazon.com Inc.', count: 756 },
  { value: 'tesla', label: 'Tesla Inc.', count: 645 },
  { value: 'jpmorgan', label: 'JPMorgan Chase & Co.', count: 432 },
  { value: 'pfizer', label: 'Pfizer Inc.', count: 321 },
  { value: 'walmart', label: 'Walmart Inc.', count: 543 },
  { value: 'exxonmobil', label: 'Exxon Mobil Corp.', count: 234 },
  { value: 'netflix', label: 'Netflix Inc.', count: 456 },
  { value: 'goldmansachs', label: 'Goldman Sachs Group Inc.', count: 389 },
  { value: 'johnsonandjohnson', label: 'Johnson & Johnson', count: 567 },
  { value: 'chevron', label: 'Chevron Corp.', count: 298 },
  { value: 'homedepot', label: 'Home Depot Inc.', count: 445 },
  { value: 'boeing', label: 'Boeing Co.', count: 234 },
  { value: 'nvidia', label: 'NVIDIA Corp.', count: 678 },
  { value: 'cocacola', label: 'Coca-Cola Co.', count: 512 },
  { value: 'visa', label: 'Visa Inc.', count: 398 },
  { value: 'proctergamble', label: 'Procter & Gamble Co.', count: 456 },
  { value: 'adobe', label: 'Adobe Inc.', count: 334 },
];

export const DATE_RANGE_OPTIONS: FilterOption[] = [
  { value: '30-days', label: 'Last 30 days' },
  { value: '3-months', label: 'Last 3 months' },
  { value: '6-months', label: 'Last 6 months' },
  { value: '1-year', label: 'Last year' },
  { value: 'custom', label: 'Custom range' },
];

export const SENTIMENT_OPTIONS: SentimentOption[] = [
  { value: 'all', label: 'All Sentiments', percentage: 0 },
  { value: 'positive', label: 'Positive', percentage: 67 },
  { value: 'neutral', label: 'Neutral', percentage: 22 },
  { value: 'negative', label: 'Negative', percentage: 11 },
];

export const SECTORS_OPTIONS: FilterOption[] = [
  { value: 'all', label: 'All Sectors' },
  { value: 'technology', label: 'Technology' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'finance', label: 'Finance' },
  { value: 'energy', label: 'Energy' },
  { value: 'retail', label: 'Retail' },
  { value: 'automotive', label: 'Automotive' },
  { value: 'e-commerce', label: 'E-commerce' },
  { value: 'aerospace', label: 'Aerospace' },
  { value: 'consumer goods', label: 'Consumer Goods' },
];

export const SAVED_FILTERS: SavedFilter[] = [
  {
    id: '1',
    name: 'High Engagement Tweets',
    filters: {
      search: '',
      keywords: 'all',
      company: 'all',
      dateRange: '30-days',
      engagementMin: 10000,
      engagementMax: null,
      sentiment: 'all',
      sectors: 'all',
    },
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
  },
  {
    id: '2',
    name: 'AI & Technology',
    filters: {
      search: '',
      keywords: 'ai',
      company: 'all',
      dateRange: '30-days',
      engagementMin: null,
      engagementMax: null,
      sentiment: 'all',
      sectors: 'technology',
    },
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
  },
  {
    id: '3',
    name: 'Negative Sentiment',
    filters: {
      search: '',
      keywords: 'all',
      company: 'all',
      dateRange: '30-days',
      engagementMin: null,
      engagementMax: null,
      sentiment: 'negative',
      sectors: 'all',
    },
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 2 weeks ago
  },
  {
    id: '4',
    name: 'Sustainability Focus',
    filters: {
      search: '',
      keywords: 'sustainability',
      company: 'all',
      dateRange: '30-days',
      engagementMin: null,
      engagementMax: null,
      sentiment: 'all',
      sectors: 'all',
    },
    createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000), // 3 weeks ago
  },
  {
    id: '5',
    name: 'Finance & Earnings',
    filters: {
      search: '',
      keywords: 'earnings',
      company: 'all',
      dateRange: '30-days',
      engagementMin: null,
      engagementMax: null,
      sentiment: 'all',
      sectors: 'finance',
    },
    createdAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000), // 4 weeks ago
  },
  {
    id: '6',
    name: 'Healthcare Breakthroughs',
    filters: {
      search: '',
      keywords: 'healthcare',
      company: 'all',
      dateRange: '30-days',
      engagementMin: null,
      engagementMax: null,
      sentiment: 'positive',
      sectors: 'healthcare',
    },
    createdAt: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000), // 5 weeks ago
  },
];
