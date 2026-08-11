import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

function Layout() {
  const location = useLocation();

  return (
    <div className="bg-background font-body-lg text-on-background">
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md">
        <div className="h-20 max-w-container-max mx-auto px-margin-desktop flex items-center justify-between">
          <div className="flex-1 flex items-center gap-8">
            <Link to="/">
              <img alt="OLV Logo" className="h-8 w-auto object-contain" src="https://lh3.googleusercontent.com/aida/AP1WRLsf55GwB5ydXK9tzRubi0UQG7D_8X1RYwdWuE6yw8t0e-d4xT6jIdCTI_V3KXbXELsvZptMyKF5wXNyJT0RD8QwmM8tOOIMf7co4USnh7N4on659L4Ft-WczqpPvzQfcCUMS99fofv6gdZoLf6WCV1nyXnPtzHU35c0WVT_iCEslMGI4l2q4hTITvwTdKVwZuYNZf3sg_7UOGzN3MNeLKnWNBcHRFR1OmHEqzCelPKnTnmiH0aCNquGjLJe"/>
            </Link>
            <nav className="hidden lg:flex items-center gap-gutter">
              <Link to="/" className={`font-label-caps text-label-caps uppercase transition-colors ${location.pathname === '/' ? 'text-signature-red' : 'text-on-surface-variant hover:text-on-surface'}`}>Sản phẩm</Link>
              <Link to="/dich-vu" className={`font-label-caps text-label-caps uppercase transition-colors ${location.pathname === '/dich-vu' ? 'text-signature-red' : 'text-on-surface-variant hover:text-on-surface'}`}>Dịch vụ</Link>
              <Link to="/blog" className={`font-label-caps text-label-caps uppercase transition-colors ${location.pathname === '/blog' ? 'text-signature-red' : 'text-on-surface-variant hover:text-on-surface'}`}>Blog</Link>
              <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-on-surface transition-colors uppercase" href="#">Về chúng tôi</a>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <button className="text-on-surface-variant hover:text-on-surface">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="text-on-surface-variant hover:text-on-surface">
              <span className="material-symbols-outlined">shopping_bag</span>
            </button>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </div>
          </div>
        </div>
      </header>
      
      {/* Route Content */}
      <main className="pt-20 min-h-screen">
        <Outlet />
      </main>
      <footer className="bg-surface-container-low mt-section-gap py-section-gap">
        <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter">
          <div className="flex flex-col gap-base">
            <h4 className="font-title-md text-title-md mb-4 text-on-surface">Về OLV</h4>
            <p className="text-body-sm text-on-surface-variant">Sự sang trọng tinh tế trong từng đường nét tối giản.</p>
          </div>
          <div className="flex flex-col gap-base">
            <h4 className="font-title-md text-title-md mb-4 text-on-surface">Chính sách</h4>
            <ul className="flex flex-col gap-base text-body-sm text-on-surface-variant">
              <li className="hover:text-on-surface cursor-pointer">Đổi trả & Hoàn tiền</li>
              <li className="hover:text-on-surface cursor-pointer">Vận chuyển</li>
              <li className="hover:text-on-surface cursor-pointer">Bảo mật thông tin</li>
            </ul>
          </div>
          <div className="flex flex-col gap-base">
            <h4 className="font-title-md text-title-md mb-4 text-on-surface">Cửa hàng</h4>
            <p className="text-body-sm text-on-surface-variant">Hệ thống 15 cửa hàng trên toàn quốc.</p>
          </div>
          <div className="flex flex-col gap-base">
            <h4 className="font-title-md text-title-md mb-4 text-on-surface">Kết nối</h4>
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-signature-red">public</span>
              <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-signature-red">mail</span>
            </div>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-margin-desktop mt-12 pt-6 border-t border-outline-variant/30 text-center text-label-caps font-label-caps text-on-surface-variant uppercase">© 2024 OLV Fashion. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default Layout;
