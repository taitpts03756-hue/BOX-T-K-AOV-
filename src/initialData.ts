import { FeedbackItem } from './types';

export const INITIAL_FEEDBACKS: FeedbackItem[] = [
  {
    id: 'fb-seed-1',
    title: 'Góp ý chia đều trình độ khi đánh Kèo Custom 5v5 tối cuối tuần',
    content: 'Dạo này custom nội bộ box tối T7 và CN toàn chia 1 bên full Chiến Tướng/Thách Đấu, bên kia toàn Tinh Anh/Kim Cương nên thế trận một chiều quá, đánh 8 phút là nát nhà. Đề xuất Admin/Mod trước khi bắt đầu tạo phòng thì bốc thăm hoặc chia đều các tay to sang 2 phe cho kèo kịch tính hơn ạ!',
    author: 'Support Bị Bỏ Rơi Ở Hang Rồng',
    category: 'rank_custom',
    priority: 'high',
    status: 'in_progress',
    isPrivateToAdmin: false,
    isPinned: true,
    reactions: {
      like: 18,
      heart: 9,
      clown: 2,
      angry: 0,
      fire: 14
    },
    comments: [
      {
        id: 'c-1',
        author: 'Valhein Đi Rừng 0/7',
        content: 'Chuẩn luôn bác ơi, hôm qua em bên team bị giã 20-2 cay cú không ngủ được =))',
        createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
      },
      {
        id: 'c-2',
        author: 'BQT Box Tự Kỷ AOV',
        content: 'BQT đã ghi nhận nhé! Từ tuần này Admin sẽ đứng ra xếp cặp elo tương đương giữa 2 bên trước khi phát pass phòng.',
        isAdmin: true,
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
      }
    ],
    adminReply: {
      content: 'Admin đã tiếp nhận và đang triển khai thể thức chia cặp theo điểm rank kể từ giải custom tuần này!',
      repliedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      repliedBy: 'Admin Box Tự Kỷ'
    },
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
  },
  {
    id: 'fb-seed-2',
    title: 'Cần chấn chỉnh thái độ chửi đổng, mic toxic khi leo rank chung',
    content: 'Hôm qua em có đi rank 5 cùng mấy bạn trong box. Có một bạn cầm Rừng vừa thọt mạng đầu đã bật mic chửi cả team và spam ping liên tục khiến tinh thần mọi người đi xuống. Box mình lập ra để anh em tự kỷ có chỗ chơi vui vẻ, mong Admin nhắc nhở hoặc có quy định phạt mute đối với thành viên toxic khi voice chat.',
    author: 'Airi Lướt Vào Lòng Địch',
    category: 'toxic',
    priority: 'urgent',
    status: 'resolved',
    isPrivateToAdmin: false,
    reactions: {
      like: 25,
      heart: 12,
      clown: 1,
      angry: 16,
      fire: 8
    },
    comments: [
      {
        id: 'c-3',
        author: 'Elsu Bắn Hụt 10 Bắn',
        content: 'Vote ban khỏi team leo rank 3 ngày nếu tái phạm, chơi game giải trí chứ có phải đi đánh cược đâu mà chửi ghê thế.',
        createdAt: new Date(Date.now() - 3600000 * 8).toISOString()
      }
    ],
    adminReply: {
      content: 'Admin đã inbox riêng cảnh cáo thành viên liên quan. Nếu tiếp tục có phản ánh toxic trong voice, BQT sẽ kích khỏi box ngay lập tức.',
      repliedAt: new Date(Date.now() - 3600000 * 6).toISOString(),
      repliedBy: 'Trưởng Box Tự Kỷ'
    },
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString()
  },
  {
    id: 'fb-seed-3',
    title: 'Đề xuất mở giải Solo Florentino / Nakroth mini nhận thẻ Quân Huy',
    content: 'Chào BQT, em thấy box mình dạo này có nhiều cao thủ múa Florentino với Nakroth khét lẹt. Admin có thể trích quỹ hoặc tổ chức giải Solo kỹ năng 1v1 vào giữa tháng, giải nhất nhì ba tặng thẻ nạp Quân Huy hoặc thẻ đổi tên được không ạ? Em xin tài trợ 100k vào quỹ giải!',
    author: 'Múa Xịt Hoa Không Nhặt',
    category: 'event',
    priority: 'normal',
    status: 'reviewed',
    isPrivateToAdmin: false,
    reactions: {
      like: 31,
      heart: 22,
      clown: 4,
      angry: 0,
      fire: 27
    },
    comments: [
      {
        id: 'c-4',
        author: 'Chiến Thần Tà Thần',
        content: 'Hóng kèo solo Flo nhé, tay tôi hơi cứng nhưng tự tin đè đường!',
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
      }
    ],
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
  },
  {
    id: 'fb-seed-4',
    title: 'Tâm sự: Cảm ơn Box Tự Kỷ đã cho tôi chỗ chơi sau chuỗi ngày cô đơn',
    content: 'Trước đây chơi Liên Quân 1 mình toàn gặp afk với phá game nản tính bỏ game. Tình cờ được bạn kéo vào Box Tự Kỷ AOV, mọi người rủ đánh đêm tuy cũng có ván feed nhưng cười đau cả bụng. Chúc Box Tự Kỷ ngày càng đông vui và gắn bó nhé anh em mặt cười vàng!',
    author: 'Cựu Cao Thủ Trầm Lặng',
    category: 'confession',
    priority: 'low',
    status: 'reviewed',
    isPrivateToAdmin: false,
    reactions: {
      like: 42,
      heart: 38,
      clown: 0,
      angry: 0,
      fire: 19
    },
    comments: [
      {
        id: 'c-5',
        author: 'Admin Box Tự Kỷ',
        content: 'Cảm ơn bạn! Tiêu chí của Box Tự Kỷ luôn là: chơi hết mình, thắng vui vẻ thua cùng cười, chào mừng bạn đến với mái nhà vàng!',
        isAdmin: true,
        createdAt: new Date(Date.now() - 3600000 * 3).toISOString()
      }
    ],
    createdAt: new Date(Date.now() - 3600000 * 10).toISOString()
  }
];

export const CATEGORY_INFO = {
  toxic: {
    label: 'Ứng xử & Báo cáo Toxic',
    icon: 'ShieldAlert',
    color: 'from-rose-500 to-red-600',
    badgeBg: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    desc: 'Phản ánh thái độ, chửi bới mic, phá game hoặc xích mích giữa các thành viên'
  },
  rank_custom: {
    label: 'Kèo Custom & Leo Rank',
    icon: 'Swords',
    color: 'from-amber-500 to-yellow-600',
    badgeBg: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    desc: 'Góp ý chia team, giờ giấc custom 5v5, lập team leo rank đêm'
  },
  admin: {
    label: 'Góp ý Ban Quản Trị & Boss',
    icon: 'Crown',
    color: 'from-purple-500 to-indigo-600',
    badgeBg: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    desc: 'Góp ý cách vận hành box, hỗ trợ thành viên và ý kiến cho Boss Trần Tài'
  },
  event: {
    label: 'Đề xuất Hoạt động & Quà',
    icon: 'Sparkles',
    color: 'from-cyan-500 to-blue-600',
    badgeBg: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    desc: 'Đề xuất giải đấu mini, minigame đố vui, phát code skin Quân Huy'
  },
  confession: {
    label: 'Tâm sự & Confession',
    icon: 'HeartHandshake',
    color: 'from-pink-500 to-rose-500',
    badgeBg: 'bg-pink-500/15 text-pink-400 border-pink-500/30',
    desc: 'Xả stress sau chuỗi thua rank, chia sẻ cảm nghĩ, tâm sự thầm kín'
  },
  other: {
    label: 'Góp ý Khác',
    icon: 'MessageSquareText',
    color: 'from-emerald-500 to-teal-600',
    badgeBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    desc: 'Các vấn đề hoặc thắc mắc khác chưa có trong danh mục'
  }
};

export const FUNNY_ANONYMOUS_NAMES = [
  'Valhein Đi Rừng 0/7',
  'Florentino Múa Hụt Hoa',
  'Elsu Ngắm Tâm Hư Vô',
  'Support Bị Bỏ Rơi Hang Rồng',
  'Thánh Trừng Trị Hụt Tà Thần',
  'Cao Thủ Rơi Đài Tinh Anh',
  'Chiến Thần Mất Chuỗi Thắng',
  'Thành Viên Thầm Lặng #207',
  'Tay To Ẩn Dật Của Box',
  'Airi Lướt Nhầm Lòng Địch',
  'Yorn Đứng Trong Bụi Bắn Chim',
  'Nakroth Lướt Hết Năng Lượng',
  'Ngộ Không Gõ Không Chí Mạng',
  'Hayate Phi Tiêu Vào Tường',
  'Raz Đấm Lốc Hụt Đồng Đội'
];
