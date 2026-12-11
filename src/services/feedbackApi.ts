import { FeedbackItem, CategoryType, PriorityType, FeedbackStatus } from '../types';
import { INITIAL_FEEDBACKS } from '../initialData';

const LOCAL_STORAGE_KEY = 'box_tu_ky_aov_feedbacks';
const DELETED_IDS_KEY = 'box_tu_ky_deleted_ids';

function getDeletedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(DELETED_IDS_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return new Set(arr);
    }
  } catch {
    // ignore
  }
  return new Set();
}

function markIdAsDeleted(id: string) {
  try {
    const set = getDeletedIds();
    set.add(id);
    localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore
  }
}

function getLocalFeedbacks(): FeedbackItem[] {
  const deletedSet = getDeletedIds();
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(f => !deletedSet.has(f.id));
      }
    }
  } catch {
    // ignore
  }
  return INITIAL_FEEDBACKS.filter(f => !deletedSet.has(f.id));
}

function saveLocalFeedbacks(feedbacks: FeedbackItem[]) {
  const deletedSet = getDeletedIds();
  const filtered = feedbacks.filter(f => !deletedSet.has(f.id));
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered));
  } catch {
    // ignore
  }
}

export async function fetchFeedbacks(adminPin?: string): Promise<FeedbackItem[]> {
  const deletedSet = getDeletedIds();
  try {
    const headers: Record<string, string> = {};
    if (adminPin) {
      headers['x-admin-pin'] = adminPin;
    }
    const res = await fetch('/api/feedbacks', { headers });
    if (res.ok) {
      const data: FeedbackItem[] = await res.json();
      const filtered = Array.isArray(data) ? data.filter(f => !deletedSet.has(f.id)) : [];
      saveLocalFeedbacks(filtered);
      return filtered;
    }
  } catch (err) {
    console.warn('API fetch failed, falling back to local storage cache:', err);
  }

  // Fallback to local
  const local = getLocalFeedbacks();
  if (adminPin) return local;
  return local.filter(f => !f.isPrivateToAdmin);
}

export async function createFeedback(data: {
  title: string;
  content: string;
  author: string;
  category: CategoryType;
  priority: PriorityType;
  isPrivateToAdmin: boolean;
  imageUrl?: string;
}): Promise<FeedbackItem> {
  try {
    const res = await fetch('/api/feedbacks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('API post failed, using local creation:', err);
  }

  // Fallback
  const feedbacks = getLocalFeedbacks();
  const newItem: FeedbackItem = {
    id: 'fb-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
    title: data.title.trim(),
    content: data.content.trim(),
    author: data.author.trim() || 'Thành viên giấu tên',
    category: data.category,
    priority: data.priority,
    status: 'pending',
    isPrivateToAdmin: data.isPrivateToAdmin,
    isPinned: false,
    imageUrl: data.imageUrl,
    reactions: { like: 0, heart: 0, clown: 0, angry: 0, fire: 0 },
    comments: [],
    createdAt: new Date().toISOString()
  };
  feedbacks.unshift(newItem);
  saveLocalFeedbacks(feedbacks);
  return newItem;
}

export async function addReaction(
  feedbackId: string,
  reactionType: 'like' | 'heart' | 'clown' | 'angry' | 'fire'
): Promise<FeedbackItem['reactions'] | null> {
  try {
    const res = await fetch(`/api/feedbacks/${feedbackId}/react`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reactionType })
    });
    if (res.ok) {
      const data = await res.json();
      return data.reactions;
    }
  } catch {
    // fallback
  }

  const feedbacks = getLocalFeedbacks();
  const item = feedbacks.find(f => f.id === feedbackId);
  if (item) {
    item.reactions[reactionType] = (item.reactions[reactionType] || 0) + 1;
    saveLocalFeedbacks(feedbacks);
    return item.reactions;
  }
  return null;
}

export async function addComment(
  feedbackId: string,
  author: string,
  content: string,
  adminPin?: string
) {
  try {
    const res = await fetch(`/api/feedbacks/${feedbackId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author, content, pin: adminPin })
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // fallback
  }

  const feedbacks = getLocalFeedbacks();
  const item = feedbacks.find(f => f.id === feedbackId);
  if (item) {
    const isAdmin = Boolean(adminPin && adminPin === '2010');
    const newComment = {
      id: 'c-' + Date.now(),
      author: isAdmin ? '👑 BQT Box Tự Kỷ AOV' : author,
      content,
      isAdmin,
      createdAt: new Date().toISOString()
    };
    item.comments.push(newComment);
    saveLocalFeedbacks(feedbacks);
    return newComment;
  }
  return null;
}

export async function submitAdminReply(
  feedbackId: string,
  content: string,
  adminPin: string,
  adminName: string
) {
  try {
    const res = await fetch(`/api/feedbacks/${feedbackId}/admin-reply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, pin: adminPin, adminName })
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // fallback
  }

  const feedbacks = getLocalFeedbacks();
  const item = feedbacks.find(f => f.id === feedbackId);
  if (item) {
    item.adminReply = {
      content,
      repliedAt: new Date().toISOString(),
      repliedBy: adminName
    };
    if (item.status === 'pending') item.status = 'reviewed';
    saveLocalFeedbacks(feedbacks);
    return { success: true, adminReply: item.adminReply, status: item.status };
  }
  return null;
}

export async function updateFeedbackStatus(
  feedbackId: string,
  status: FeedbackStatus,
  adminPin: string
) {
  try {
    const res = await fetch(`/api/feedbacks/${feedbackId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, pin: adminPin })
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // fallback
  }

  const feedbacks = getLocalFeedbacks();
  const item = feedbacks.find(f => f.id === feedbackId);
  if (item) {
    item.status = status;
    saveLocalFeedbacks(feedbacks);
    return { success: true, status };
  }
  return null;
}

export async function togglePinFeedback(feedbackId: string, adminPin: string) {
  try {
    const res = await fetch(`/api/feedbacks/${feedbackId}/pin`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin: adminPin })
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // fallback
  }

  const feedbacks = getLocalFeedbacks();
  const item = feedbacks.find(f => f.id === feedbackId);
  if (item) {
    item.isPinned = !item.isPinned;
    saveLocalFeedbacks(feedbacks);
    return { success: true, isPinned: item.isPinned };
  }
  return null;
}

export async function deleteFeedbackItem(feedbackId: string, adminPin?: string) {
  const pin = adminPin || '';
  // 1. Immediately blacklist this feedback id locally so it NEVER returns
  markIdAsDeleted(feedbackId);

  // 2. Remove from local cache
  const feedbacks = getLocalFeedbacks().filter(f => f.id !== feedbackId);
  saveLocalFeedbacks(feedbacks);

  // 3. Delete from backend server
  try {
    const res = await fetch(`/api/feedbacks/${feedbackId}`, {
      method: 'DELETE',
      headers: { 
        'Content-Type': 'application/json',
        'x-admin-pin': pin
      },
      body: JSON.stringify({ pin })
    });
    if (res.ok) {
      return true;
    }
  } catch (err) {
    console.error('API delete error:', err);
  }

  return true;
}

export async function verifyAdminPin(pin: string): Promise<boolean> {
  try {
    const res = await fetch('/api/admin/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin })
    });
    if (res.ok) {
      const data = await res.json();
      return Boolean(data.success);
    }
  } catch {
    // fallback
  }
  return pin === '2010';
}
