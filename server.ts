import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { INITIAL_FEEDBACKS } from './src/initialData';
import { FeedbackItem } from './src/types';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PIN = process.env.ADMIN_PIN || '2010';
const isValidAdminPin = (pin: unknown): boolean => typeof pin === 'string' && pin === ADMIN_PIN;

const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'feedbacks.json');
const DELETED_FILE = path.join(DATA_DIR, 'deleted_ids.json');
const QR_FILE = path.join(DATA_DIR, 'boss_qr.txt');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');

// Ensure data folder and files exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function loadBossSettings() {
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      return JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf-8'));
    }
  } catch (err) {
    console.error('Error reading settings file:', err);
  }
  return {
    accountName: 'TRAN PHAT TAI',
    bankName: 'MB Bank (Quân Đội)',
    bankBin: '970422',
    accountNumber: ''
  };
}

function saveBossSettings(settings: Record<string, unknown>) {
  try {
    const tempFile = `${SETTINGS_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(settings, null, 2), 'utf-8');
    fs.renameSync(tempFile, SETTINGS_FILE);
  } catch (err) {
    console.error('Error saving settings:', err);
  }
}

function loadDeletedIds(): Set<string> {
  try {
    if (fs.existsSync(DELETED_FILE)) {
      const content = fs.readFileSync(DELETED_FILE, 'utf-8');
      const list = JSON.parse(content);
      if (Array.isArray(list)) {
        return new Set(list);
      }
    }
  } catch (err) {
    console.error('Error reading deleted ids file:', err);
  }
  return new Set();
}

function saveDeletedIds(deletedSet: Set<string>) {
  try {
    const tempFile = `${DELETED_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(Array.from(deletedSet), null, 2), 'utf-8');
    fs.renameSync(tempFile, DELETED_FILE);
  } catch (err) {
    console.error('Error saving deleted ids:', err);
  }
}

function loadFeedbacks(): FeedbackItem[] {
  const deletedSet = loadDeletedIds();
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      const data = JSON.parse(content);
      if (Array.isArray(data)) {
        // Return feedbacks excluding any deleted items
        return data.filter(item => !deletedSet.has(item.id));
      }
    }
  } catch (err) {
    console.error('Error reading data file, using initial data:', err);
  }
  // If file doesn't exist yet, initialize with seed data excluding any deleted items
  const initial = INITIAL_FEEDBACKS.filter(item => !deletedSet.has(item.id));
  saveFeedbacks(initial);
  return initial;
}

function saveFeedbacks(feedbacks: FeedbackItem[]) {
  try {
    const tempFile = `${DATA_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(feedbacks, null, 2), 'utf-8');
    fs.renameSync(tempFile, DATA_FILE);
  } catch (err) {
    console.error('Error saving feedbacks:', err);
  }
}

app.use(express.json({ limit: '10mb' }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Admin verify PIN
app.post('/api/admin/verify', (req, res) => {
  const { pin } = req.body;
  if (isValidAdminPin(pin)) {
    return res.json({ success: true });
  }
  return res.status(401).json({ success: false, message: 'Mã PIN Admin không đúng' });
});

// GET Boss QR details
app.get('/api/boss/qr', (req, res) => {
  const settings = loadBossSettings();
  let qrImageBase64 = '';
  if (fs.existsSync(QR_FILE)) {
    try {
      qrImageBase64 = fs.readFileSync(QR_FILE, 'utf-8');
    } catch {}
  }
  res.json({
    ...settings,
    qrImageBase64: qrImageBase64 || null,
    qrStaticUrl: '/boss-qr.jpg'
  });
});

// POST update Boss QR image & account number
app.post('/api/boss/qr', (req, res) => {
  const { qrImageBase64, accountNumber, pin } = req.body;
  const isAdmin = isValidAdminPin(pin);
  if (!isAdmin) {
    return res.status(403).json({ error: 'Mã PIN Admin không đúng' });
  }

  const settings = loadBossSettings();
  if (accountNumber !== undefined) {
    settings.accountNumber = String(accountNumber).trim();
  }
  saveBossSettings(settings);

  if (qrImageBase64 && typeof qrImageBase64 === 'string') {
    try {
      // Save base64 data to data/boss_qr.txt
      fs.writeFileSync(QR_FILE, qrImageBase64, 'utf-8');
      
      // Also write directly as image buffer to public/boss-qr.jpg
      const base64Data = qrImageBase64.replace(/^data:image\/\w+;base64,/, '');
      const buffer = Buffer.from(base64Data, 'base64');
      const publicPath = path.join(__dirname, 'public', 'boss-qr.jpg');
      fs.writeFileSync(publicPath, buffer);
      
      // And in dist if dist exists
      const distPath = path.join(__dirname, 'dist', 'boss-qr.jpg');
      if (fs.existsSync(path.dirname(distPath))) {
        fs.writeFileSync(distPath, buffer);
      }
    } catch (err) {
      console.error('Error saving QR image:', err);
    }
  }

  res.json({ success: true, message: 'Cập nhật mã QR thành công' });
});

// GET all feedbacks
app.get('/api/feedbacks', (req, res) => {
  const pin = req.headers['x-admin-pin'] as string;
  const isAdmin = isValidAdminPin(pin);
  
  const feedbacks = loadFeedbacks();
  if (isAdmin) {
    return res.json(feedbacks);
  }
  // If not admin, only return public feedbacks
  const publicFeedbacks = feedbacks.filter(f => !f.isPrivateToAdmin);
  return res.json(publicFeedbacks);
});

// POST new feedback
app.post('/api/feedbacks', (req, res) => {
  const { title, content, author, category, priority, isPrivateToAdmin, imageUrl } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Tiêu đề và nội dung là bắt buộc' });
  }

  const feedbacks = loadFeedbacks();
  const newFeedback: FeedbackItem = {
    id: 'fb-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
    title: String(title).trim(),
    content: String(content).trim(),
    author: String(author || 'Thành viên giấu tên').trim(),
    category: category || 'other',
    priority: priority || 'normal',
    status: 'pending',
    isPrivateToAdmin: Boolean(isPrivateToAdmin),
    isPinned: false,
    imageUrl: imageUrl || undefined,
    reactions: {
      like: 0,
      heart: 0,
      clown: 0,
      angry: 0,
      fire: 0,
    },
    comments: [],
    createdAt: new Date().toISOString()
  };

  feedbacks.unshift(newFeedback);
  saveFeedbacks(feedbacks);
  return res.status(201).json(newFeedback);
});

// POST reaction
app.post('/api/feedbacks/:id/react', (req, res) => {
  const { id } = req.params;
  const { reactionType } = req.body; // 'like' | 'heart' | 'clown' | 'angry' | 'fire'

  if (!['like', 'heart', 'clown', 'angry', 'fire'].includes(reactionType)) {
    return res.status(400).json({ error: 'Loại cảm xúc không hợp lệ' });
  }

  const feedbacks = loadFeedbacks();
  const item = feedbacks.find(f => f.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Không tìm thấy thư góp ý' });
  }

  const rType = reactionType as keyof typeof item.reactions;
  item.reactions[rType] = (item.reactions[rType] || 0) + 1;
  saveFeedbacks(feedbacks);

  return res.json({ success: true, reactions: item.reactions });
});

// POST comment
app.post('/api/feedbacks/:id/comments', (req, res) => {
  const { id } = req.params;
  const { author, content, pin } = req.body;

  if (!content || !content.trim()) {
    return res.status(400).json({ error: 'Nội dung bình luận không được rỗng' });
  }

  const isAdmin = isValidAdminPin(pin);
  const feedbacks = loadFeedbacks();
  const item = feedbacks.find(f => f.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Không tìm thấy thư góp ý' });
  }

  const newComment = {
    id: 'c-' + Date.now() + '-' + Math.random().toString(36).substring(2, 5),
    author: isAdmin ? '👑 BQT Box Tự Kỷ AOV' : (author || 'Ẩn danh').trim(),
    content: content.trim(),
    isAdmin: isAdmin,
    createdAt: new Date().toISOString()
  };

  item.comments.push(newComment);
  saveFeedbacks(feedbacks);

  return res.status(201).json(newComment);
});

// POST official admin reply
app.post('/api/feedbacks/:id/admin-reply', (req, res) => {
  const { id } = req.params;
  const { content, pin, adminName } = req.body;

  const isAdmin = isValidAdminPin(pin);
  if (!isAdmin) {
    return res.status(403).json({ error: 'Mã PIN Admin không đúng' });
  }

  const feedbacks = loadFeedbacks();
  const item = feedbacks.find(f => f.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Không tìm thấy thư góp ý' });
  }

  item.adminReply = {
    content: content.trim(),
    repliedAt: new Date().toISOString(),
    repliedBy: adminName || 'Admin Box Tự Kỷ'
  };
  if (item.status === 'pending') {
    item.status = 'reviewed';
  }

  saveFeedbacks(feedbacks);
  return res.json({ success: true, adminReply: item.adminReply, status: item.status });
});

// PATCH status
app.patch('/api/feedbacks/:id/status', (req, res) => {
  const { id } = req.params;
  const { status, pin } = req.body;

  const isAdmin = isValidAdminPin(pin);
  if (!isAdmin) {
    return res.status(403).json({ error: 'Mã PIN Admin không đúng' });
  }

  const feedbacks = loadFeedbacks();
  const item = feedbacks.find(f => f.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Không tìm thấy thư góp ý' });
  }

  item.status = status;
  saveFeedbacks(feedbacks);
  return res.json({ success: true, status: item.status });
});

// PATCH pin toggle
app.patch('/api/feedbacks/:id/pin', (req, res) => {
  const { id } = req.params;
  const { pin } = req.body;

  const isAdmin = isValidAdminPin(pin);
  if (!isAdmin) {
    return res.status(403).json({ error: 'Mã PIN Admin không đúng' });
  }

  const feedbacks = loadFeedbacks();
  const item = feedbacks.find(f => f.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Không tìm thấy thư góp ý' });
  }

  item.isPinned = !item.isPinned;
  saveFeedbacks(feedbacks);
  return res.json({ success: true, isPinned: item.isPinned });
});

// DELETE feedback - ONLY admin can delete
app.delete('/api/feedbacks/:id', (req, res) => {
  const { id } = req.params;
  const pin = (req.headers['x-admin-pin'] || req.body?.pin || req.query?.pin) as string;
  const isAdmin = isValidAdminPin(pin);

  if (!isAdmin) {
    return res.status(403).json({ error: 'Chỉ có Quản Trị Viên (Admin) mới có quyền xóa thư góp ý' });
  }

  // 1. Permanently register this ID in deleted list so it never resurrects
  const deletedSet = loadDeletedIds();
  deletedSet.add(id);
  saveDeletedIds(deletedSet);

  // 2. Remove from active feedbacks file
  let feedbacks = loadFeedbacks();
  feedbacks = feedbacks.filter(f => f.id !== id);
  saveFeedbacks(feedbacks);

  return res.json({ success: true, message: 'Admin đã xóa thư góp ý thành công vĩnh viễn' });
});

// Setup Vite or static serving
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
