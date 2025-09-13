import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { Tweet } from '../../types/tweets';
import { Heart, MessageCircle, Repeat2 } from 'lucide-react';

interface TableRowProps {
  tweet: Tweet;
  isSelected: boolean;
  onSelect: (tweetId: string) => void;
  onTweetClick: (tweet: Tweet) => void;
  formatNumber: (num: number) => string;
  formatRelativeTime: (dateString: string) => string;
  getSentimentColor: (sentiment: string) => string;
  getSentimentDotColor: (sentiment: string) => string;
}

export const TableRow = ({
  tweet,
  isSelected,
  onSelect,
  onTweetClick,
  formatNumber,
  formatRelativeTime,
  getSentimentColor,
  getSentimentDotColor,
}: TableRowProps) => {
  const handleRowClick = () => {
    onTweetClick(tweet);
  };

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(tweet.id);
  };

  const getInitials = (username: string) => {
    return username
      .replace('@', '')
      .split('')
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div
      className="flex items-center px-6 py-4 border-b border-border hover:bg-muted/30 cursor-pointer transition-colors group min-w-[800px]"
      onClick={handleRowClick}
    >
      <div className="flex items-center space-x-2 mr-4 w-12 flex-shrink-0" onClick={handleCheckboxClick}>
        <Checkbox checked={isSelected} />
      </div>
      <div className="flex-1 grid grid-cols-12 gap-4 items-center text-sm min-w-0">
        {/* Account Column */}
        <div className="col-span-2 flex items-center">
          <div className="flex items-center space-x-2">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold">
                {getInitials(tweet.username)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="flex items-center space-x-1">
                <span className="font-medium truncate">{tweet.username}</span>
                {tweet.verified && (
                  <svg className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                  </svg>
                )}
              </div>
              <div className="text-xs hidden text-muted-foreground truncate">
                {tweet.influence_score} influence
              </div>
            </div>
          </div>
        </div>

        {/* Tweet Content Column */}
        <div className="col-span-4 min-w-0">
          <p className="leading-relaxed line-clamp-2 text-foreground">
            {tweet.tweet}
          </p>
          <div className="flex items-center space-x-2 mt-1">
            {tweet.keywords.slice(0, 2).map((keyword, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full"
              >
                {keyword}
              </Badge>
            ))}
          </div>
        </div>

        {/* Company Column */}
        <div className="col-span-1 text-center">
          <div className="font-medium truncate">{tweet.company_name}</div>
        </div>

        {/* Engagement Column */}
        <div className="col-span-3">
          <div className="flex items-center justify-center flex-wrap gap-3 text-xs">
            <span className="flex items-center space-x-1 whitespace-nowrap">
              <Heart className="w-3 h-3 text-muted-foreground flex-shrink-0" />
              <span className="font-medium">{formatNumber(tweet.likes)}</span>
            </span>
            <span className="flex items-center space-x-1 whitespace-nowrap">
              <MessageCircle className="w-3 h-3 text-muted-foreground flex-shrink-0" />
              <span className="font-medium">{formatNumber(tweet.replies)}</span>
            </span>
            <span className="flex items-center space-x-1 whitespace-nowrap">
              <Repeat2 className="w-3 h-3 text-muted-foreground flex-shrink-0" />
              <span className="font-medium">{formatNumber(tweet.retweets)}</span>
            </span>
          </div>
        </div>

        {/* Sentiment Column */}
        <div className="col-span-1 flex justify-center">
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${getSentimentColor(tweet.sentiment)}`}>
            <div className={`w-2 h-2 rounded-full ${getSentimentDotColor(tweet.sentiment)}`}></div>
            <span className="text-xs font-medium">{tweet.sentiment_score.toFixed(2)}</span>
          </div>
        </div>

        {/* Date Column */}
        <div className="col-span-1 text-right text-xs text-muted-foreground">
          {formatRelativeTime(tweet.created_at)}
        </div>
      </div>
    </div>
  );
};
