/** @type {import('tailwindcss').Config} */
export default {
  content: [

    "./src/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Bảng màu thương hiệu Forever - lấy từ logo/favicon:
      //   brand-300 = hồng nhạt ở đỉnh biểu tượng, brand-500 = hồng đậm ở đáy,
      //   brand-600 = màu chữ "forever" (đủ tương phản để đặt chữ trắng lên trên),
      //   ink       = xanh navy của chữ trên ảnh bìa, dùng thay cho màu đen.
      colors: {
        brand: {
          50: '#FFF5F8',
          100: '#FFE9EF',
          200: '#FFD3DF',
          300: '#FCA8BD',
          400: '#FB77A1',
          500: '#FB4684',
          600: '#D72863',
          700: '#B81D52',
          800: '#931943',
          900: '#6B1433',
        },
        ink: {
          DEFAULT: '#032141',
          soft: '#3D4F6B',
          muted: '#6B7A93',
        },
        blush: '#FFF8FA',
      },
      fontFamily: {
        // Chữ nội dung (cũng là font mặc định của trang, xem index.css)
        'sans': ['var(--font-body)', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        // Tiêu đề: chữ bo tròn, cùng tinh thần với chữ "forever" trong logo
        'display': ['var(--font-display)', 'var(--font-body)', 'system-ui', 'sans-serif'],
        // Chữ viết tay cho điểm nhấn lãng mạn
        'script': ['var(--font-script)', 'cursive'],
        'archivo': ['Archivo', 'sans-serif'],
        'fzpoppins': ['FzPoppins', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 18px 50px -18px rgba(215, 40, 99, 0.28)',
        'card': '0 10px 30px -12px rgba(3, 33, 65, 0.18)',
      },
      keyframes: {
        'overlay-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'overlay-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        'panel-in': {
          from: { opacity: '0', transform: 'translate3d(0, 22px, 0) scale(0.96)' },
          to: { opacity: '1', transform: 'translate3d(0, 0, 0) scale(1)' },
        },
        'panel-out': {
          from: { opacity: '1', transform: 'translate3d(0, 0, 0) scale(1)' },
          to: { opacity: '0', transform: 'translate3d(0, 12px, 0) scale(0.975)' },
        },
        'rise-in': {
          from: { opacity: '0', transform: 'translate3d(0, 14px, 0)' },
          to: { opacity: '1', transform: 'none' },
        },
        'hero-rise': {
          from: { opacity: '0', transform: 'translate3d(0, 40px, 0)' },
          to: { opacity: '1', transform: 'none' },
        },
        'slide-swap': {
          from: { opacity: '0', transform: 'scale(1.03)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -14px, 0)' },
        },
        'marquee': {
          from: { transform: 'translate3d(0, 0, 0)' },
          to: { transform: 'translate3d(-50%, 0, 0)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'overlay-in': 'overlay-in 220ms ease-out both',
        'overlay-out': 'overlay-out 200ms ease-in forwards',
        'panel-in': 'panel-in 340ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'panel-out': 'panel-out 200ms cubic-bezier(0.4, 0, 1, 1) forwards',
        'rise-in': 'rise-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'hero-rise': 'hero-rise 1.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slide-swap': 'slide-swap 320ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'marquee': 'marquee 32s linear infinite',
        'gradient-shift': 'gradient-shift 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
