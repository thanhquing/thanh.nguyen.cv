# thanh.nguyen.cv — kimthanh.com

Portfolio cá nhân + App Store cho các app tự build.

- 3 vai trò, nút chuyển ở thanh trên (đổi nội dung và màu nhấn tại chỗ). Khi nộp đơn, gửi đúng link theo vị trí:
  - `/` — Senior Fullstack Engineer (trang chính, màu mint)
  - `/lead` — Frontend Lead (màu indigo)
  - `/frontend` — Senior Frontend Engineer (màu cam)
- Đầu trang là khung chat "Ask my portfolio": câu trả lời stream về kèm thẻ giao diện (generative UI), tab Events hiện luồng sự kiện kiểu AG-UI.
- Phần Work có 4 demo tương tác: SDK nhúng, multi-tenant (có tiếng Ả Rập RTL), typewriter buffer, mô hình team AI (bản Fullstack: luồng request qua API/Lambda/S3/PostgreSQL).
- `/apps` — App Store: JobRadar, DualMouse. Trang chi tiết có ảnh chụp thật (JobRadar), demo 2 con trỏ (DualMouse), nút Get mở bảng mua. Chưa bán nên nút hiện "Coming soon" và cho đăng ký nhận email khi ra mắt.

## Chạy

```bash
source ~/.nvm/nvm.sh && nvm use   # Node 26 LTS
npm install
npm run dev                       # http://localhost:3000
npm run build                     # xuất trang tĩnh ra out/
```

## Sửa nội dung

- Kinh nghiệm, kỹ năng, phần giới thiệu: `content/profile.ts` (lấy từ CV)
- Câu trả lời của khung chat: `content/chat.ts`
- App Store: `content/apps.ts`. Khi bán app: điền `price` (vd. `"$9"`) và `checkoutUrl` (link thanh toán), nút Get sẽ thành nút Buy.
- Icon và ảnh chụp app: `public/apps/<tên-app>/`
- File CV PDF: `public/cv/`

## Đưa lên kimthanh.com (Cloudflare)

```bash
npx wrangler@latest login         # lần đầu
npm run deploy                    # build + deploy lên Cloudflare Workers (static assets)
```

Sau đó vào Cloudflare → Workers & Pages → `thanh-nguyen-cv` → Settings → Domains & Routes → thêm Custom domain `kimthanh.com` (và `www.kimthanh.com` nếu muốn).
