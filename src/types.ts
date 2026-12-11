export type CategoryType = 
  | 'toxic' 
  | 'rank_custom' 
  | 'admin' 
  | 'event' 
  | 'confession' 
  | 'other';

export type PriorityType = 'urgent' | 'high' | 'normal' | 'low';

export type FeedbackStatus = 'pending' | 'reviewed' | 'in_progress' | 'resolved';

export interface CommentItem {
  id: string;
  author: string;
  content: string;
  isAdmin?: boolean;
  createdAt: string;
}

export interface FeedbackItem {
  id: string;
  title: string;
  content: string;
  author: string;
  category: CategoryType;
  priority: PriorityType;
  status: FeedbackStatus;
  isPrivateToAdmin: boolean;
  isPinned?: boolean;
  imageUrl?: string;
  reactions: {
    like: number;      // 👍 Đồng tình
    heart: number;     // ❤️ Yêu thích
    clown: number;     // 🤡 Hài hước
    angry: number;     // 😡 Bức xúc
    fire: number;      // 🔥 Cháy
  };
  userReactions?: Record<string, string>; // client side record of reacted keys
  comments: CommentItem[];
  adminReply?: {
    content: string;
    repliedAt: string;
    repliedBy: string;
  };
  createdAt: string;
}

export interface BoxStats {
  totalFeedbacks: number;
  resolvedFeedbacks: number;
  inProgressFeedbacks: number;
  pendingFeedbacks: number;
}
