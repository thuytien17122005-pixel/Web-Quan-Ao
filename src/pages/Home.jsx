import React, { useState, useEffect } from 'react';
import slide1 from '../../Image/sweetmugs-pc.webp';
import slide2 from '../../Image/web-pc.webp';
import slide3 from '../../Image/web-pc_43_1.webp';
import slide4 from '../../Image/web-pc_470_ef8683bb9f2a4c978f5f9b1464c015a2.webp';

function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = 4;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Slider Section */}
      <section className="relative w-full bg-surface-container overflow-hidden group">
        <div 
          className="flex transition-transform duration-700 ease-in-out h-full w-full" 
          id="slider-track" 
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {/* Slide 1 */}
          <div className="w-full flex-shrink-0 relative flex items-center justify-center">
            <img src={slide1} alt="Slide 1" className="w-full h-auto block" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent pointer-events-none"></div>
          </div>
          {/* Slide 2 */}
          <div className="w-full flex-shrink-0 relative">
            <img src={slide2} alt="Slide 2" className="w-full h-auto block" />
          </div>
          {/* Slide 3 */}
          <div className="w-full flex-shrink-0 relative">
            <img src={slide3} alt="Slide 3" className="w-full h-auto block" />
          </div>
          {/* Slide 4 */}
          <div className="w-full flex-shrink-0 relative">
            <img src={slide4} alt="Slide 4" className="w-full h-auto block" />
          </div>
        </div>

        {/* Slider Controls */}
        <button 
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white text-black p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 focus:outline-none" 
          id="slider-next"
          onClick={handleNext}
        >
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
        
        {/* Slider Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20" id="slider-dots">
          {[0, 1, 2, 3].map((index) => (
            <button 
              key={index}
              className={`w-3 h-3 rounded-full bg-taupe-mute transition-opacity ${currentIndex === index ? 'opacity-100' : 'opacity-50 hover:opacity-100'}`}
              onClick={() => handleDotClick(index)}
            ></button>
          ))}
        </div>
      </section>

      {/* Special Deal for Website Section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-outline-variant/30 pb-6">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface flex items-center gap-3">
              ƯU ĐÃI ĐẶC BIỆT – CHỈ CÓ TẠI WEBSITE ✨
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">Khám phá những thiết kế thời trang nữ mới nhất với ưu đãi hấp dẫn dành riêng cho khách hàng mua sắm online.</p>
          </div>
          <a className="font-label-caps text-label-caps text-taupe-mute uppercase hover:text-signature-red transition-colors flex items-center gap-1 group" href="#">
            XEM TẤT CẢ &gt;
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </a>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter">
          {/* Product Card 1 */}
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <div className="absolute top-4 left-4 z-10 bg-signature-red text-white px-3 py-1 font-label-caps text-[10px] uppercase">NEW</div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgKw_U7tzyAMk5ypGJw2ysTBopcOu-8TFY4cF57HG9kjBVYb4K-OMpmI_ZBjHrn3tO-KTqE1pq1I24MF3ZkOnEgsOiN0tydl4LbcRarAZh2dYa9ADZ2LmILpmzvtD9tsL74gtv6rUE8aTrELjL1uQfm4YE0D_DbOqkkTiaL5NGXXxWExynpuvqQDxcpLv5sbH-jixIMSBV4ViQ0vWoNGFOOejRiRoBN2k_ycxlFhaL3D1ywnnOFzfzYMDgoIYQHa4QeE_vnOP7EgJNpbc" />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-2">
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">S</span>
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">M</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h1 style={{ padding: '0px', borderStyle: 'none', borderColor: 'currentcolor', borderImage: 'none', fontSize: '20px', outline: '0px', verticalAlign: 'baseline', lineHeight: '1.4', fontWeight: '600', color: 'rgb(28, 25, 23)', backgroundColor: 'rgb(255, 255, 255)', fontFamily: 'Turnpike, serif' }}>Áo 2 dây White Muslin Cami Ruffled Top</h1>
              <div className="flex items-center gap-3">
                <span className="font-title-md text-title-md text-on-surface">655,700₫</span>
                <span className="font-body-sm text-body-sm text-outline line-through">790,000₫</span>
              </div>
              <p className="font-body-sm text-[12px] text-taupe-mute">Áo 2 dây babydoll trắng vải voan, thiết kế trẻ trung, dễ phối đồ.</p>
            </div>
          </div>
          {/* Product Card 2 */}
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <div className="absolute top-4 left-4 z-10 bg-signature-red text-white px-3 py-1 font-label-caps text-[10px] uppercase">-10%</div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQDRlyWLIzDzeJ5ivLDYojO4dsl7TJ8HfjU4j2Ls7Bu2iLb3sa3doNRB2tDtLMPfW_NJWWemLypDwnK38LKjk43xUnxgppYsCJYLjZzTlK9pUKmDSr3HbFrxwGNruK6QFAlonNYyutV7hUry1kB2bINPtQaj7tgckLS8wlGqAjzZTqspt_1CtPBeW_sZTXl6DPg_MYYUiQ0cyd0UniSv8_AwXm_e884PKTfhKwIz6H3castKDpMdYwk4tdOIWBZrhwtt0pWYi4-NEMMPI" />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-2">
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">FS</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h1 style={{ padding: '0px', borderStyle: 'none', borderColor: 'currentcolor', borderImage: 'none', fontSize: '20px', outline: '0px', verticalAlign: 'baseline', lineHeight: '1.4', fontWeight: '600', color: 'rgb(28, 25, 23)', backgroundColor: 'rgb(255, 255, 255)', fontFamily: 'Turnpike, serif' }}>Áo 2 dây White Muslin Cami Ruffled Top</h1>
              <div className="flex items-center gap-3">
                <span className="font-title-md text-title-md text-on-surface">323,700₫</span>
                <span className="font-body-sm text-body-sm text-outline line-through">390,000₫</span>
              </div>
              <p className="font-body-sm text-[12px] text-taupe-mute">Thiết kế babydoll nữ tính với cổ V và tay phồng nhẹ.</p>
            </div>
          </div>
          {/* Product Card 3 */}
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <div className="absolute top-4 left-4 z-10 bg-signature-red text-white px-3 py-1 font-label-caps text-[10px] uppercase">NEW</div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBI0EF_Qop_G-gYZ7QfkYhQrZ5N5t0XR3IN-LxRXA6N0Dix0dYTGV8iyGfy2i3FYHcojxHew0cMuVYfTqBOBbamz0xRfmwBY_OeHaI0PzX4yXOA67OSjuUf5JzyuS3iLzJ2RoCaSDcn7uk3YzFbQZXiXWOqrttS5g5oq7_otGHroWiXt57-P2wsaPTe8NXpA3iHM1A6M2m_C0PtUL2mAxrIb06lagYlRljw7lMgRmphHy7l-Ly7i42S25Seam3vWgYmGHdv67d_xPpr82M" />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-2">
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">FS</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h1 style={{ padding: '0px', borderStyle: 'none', borderColor: 'currentcolor', borderImage: 'none', fontSize: '20px', outline: '0px', verticalAlign: 'baseline', lineHeight: '1.4', fontWeight: '600', color: 'rgb(28, 25, 23)', backgroundColor: 'rgb(255, 255, 255)', fontFamily: 'Turnpike, serif' }}>Áo babydoll sát nách Ivory Gauze Peter Pan Sleeveless Top</h1>
              <div className="flex items-center gap-3">
                <span className="font-title-md text-title-md text-on-surface">406,700₫</span>
                <span className="font-body-sm text-body-sm text-outline line-through">490,000₫</span>
              </div>
              <p className="font-body-sm text-[12px] text-taupe-mute">Áo trễ vai họa tiết hoa, mang đến vẻ ngoài nữ tính và thanh lịch.</p>
            </div>
          </div>
          {/* Product Card 4 */}
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <div className="absolute top-4 left-4 z-10 bg-signature-red text-white px-3 py-1 font-label-caps text-[10px] uppercase">-15%</div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsy2v-dxK9t5316aRV6NAwy0TCZmIN5X_hX3K0H5lPu0BMnHbdDLqy36n4kP4Q57kT3ZHF_4gfEDgVATn_ZmlpBgYVu-ml9jJ6s1F62umC9PidBgmamrV3-te2_na3HslIvo4UJEMK6hJKAW5OQ6F9WsCyuvJHKQ9rTmN0eUNj6qd1Uv3n7PIq2k31AgW_kPdNb8piWtXZyQQUdOqC5M61tXrLPmaNOfg_gisZUCceI1gYRTjrLhZn-YeOYVNBOhd9ytBKOy0OuphlX6c" />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-2">
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">S</span>
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">M</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h1 style={{ padding: '0px', borderStyle: 'none', borderColor: 'currentcolor', borderImage: 'none', fontSize: '20px', outline: '0px', verticalAlign: 'baseline', lineHeight: '1.4', fontWeight: '600', color: 'rgb(28, 25, 23)', backgroundColor: 'rgb(255, 255, 255)', fontFamily: 'Turnpike, serif' }}>Áo 2 dây White Muslin Cami Ruffled Top</h1>
              <div className="flex items-center gap-3">
                <span className="font-title-md text-title-md text-on-surface">306,600₫</span>
                <span className="font-body-sm text-body-sm text-outline line-through">420,000₫</span>
              </div>
              <div className="font-body-sm text-[12px] text-taupe-mute">Thiết kế sơ mi nữ tay dài kẻ sọc, thiết kế trẻ trung, dễ phối đồ.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Island Breeze Collection Spotlight */}
      <section className="py-section-gap bg-secondary-fixed">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 flex flex-col gap-8">
            <div>
              <h2 className="font-label-caps text-label-caps text-on-secondary-fixed-variant uppercase tracking-widest mb-4">NEW WOMEN'S COLLECTION</h2>
              <h3 className="font-display-lg text-display-lg text-on-secondary-fixed mb-6">Phong Cách Nữ Tính – Đón Xu Hướng Mới</h3>
              <p className="font-body-lg text-body-lg text-on-secondary-fixed-variant max-w-md">Khám phá những thiết kế thời trang nữ mới nhất với phom dáng tinh tế, màu sắc nhẹ nhàng và phong cách dễ ứng dụng. Từ áo kiểu, babydoll đến những mẫu váy nữ thanh lịch – tất cả được chọn lọc dành cho nàng.</p>
            </div>
            <div className="flex gap-4">
              <button className="bg-primary text-white px-8 py-3 font-label-caps text-label-caps uppercase hover:bg-ink-black transition-colors">KHÁM PHÁ BỘ SƯU TẬP</button>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative h-[500px] lg:h-[700px] w-full">
            <div className="absolute inset-4 bg-white/20 blur-2xl rounded-full"></div>
            <img className="w-full h-full object-cover relative z-10 shadow-xl" alt="Island Breeze" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDue_D0JfzUmDJEkVh_OovKgsnizjrXOnn0cGcRMqc9OgyW7pznv8fsB1_QtSo6tKTGPPHvJiIgLPtmTZJV8_IBikvKZqrhfjaSApVZ0tNUmGuTy0bSorgMnN9H5S4pXNzkX2UZTV80mWR4KmAE5OqA8-VNk6wV5MC8OGjUtf7V4yXYx1YbK-VilyWK633nliusj7Zwf8soUdVysEHkDTCQpMIq41FOpApLf7L9o2eQVYcYbwzEs1qKZRQGen4kRPOLgY5niaMmBAxWfDE" />
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">Bán Chạy Nhất</h2>
          <div className="w-12 h-[1px] bg-taupe-mute mb-6"></div>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-lg">Những thiết kế được yêu thích nhất, kết hợp hoàn hảo giữa vẻ đẹp thanh lịch và tính ứng dụng cao.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter gap-y-12">
          {/* Best Seller 1 */}
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBK5HC65K4bDHAP5R1e0M6rUJi97SfBWh7eODhTrMcH_KdufKfoIFN9A-92o_DZkrEc6QOal4DtOCiEbxaumjw6MXAomD624fTSGch3rBcgjT9wLk9vBIDygdOD6u-4vhbeIBg52BYQN3JCyE7uJkDLb-t8jGcaKgDU9BW1kITMCJxu6N43YW0BIpgLwm-VHLzldhykAZk-akCIPiICCVqKUgohcvjUwgH6yN7TrfF6g1CdmDquG0kc-XmWNZrqPI9nXqtsiBewoMdyXfU" />
            </div>
            <div className="flex flex-col gap-1 text-center">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-1">Áo sơ mi Striped Long Sleeves</h3>
              <span className="font-title-md text-title-md text-on-surface">520,000₫</span>
            </div>
          </div>
          {/* Best Seller 2 */}
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3wlJR1MeQqPXTiUHJ1uyADpDkqEDxG_zT2fOcEvbugAO4eNKsItNt4jG3e6Ymd_iD8_ozgf88-dBUnW04ajgOvXGgjC0QjqEnqYTqkmEolgd0SlbfvZRJVrh6Qs6zXG6TbwcaycWc0xmGWaWdocwiw3rnyF0Z-qWeqEfYnrvyWb1tWtzLNei0bf0Wllb1OMX-spgHRdadiBe8H-DN2znWf_wR1awYhjeSOmkw4WETzL6ltilLgfn9PWzr2JuUoepLYVgsZ6_3jjr649U" />
            </div>
            <div className="flex flex-col gap-1 text-center">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-1">Áo Babydoll Dress</h3>
              <div className="flex justify-center items-center gap-2">
                <span className="font-title-md text-title-md text-signature-red">655,700₫</span>
              </div>
            </div>
          </div>
          {/* Best Seller 3 */}
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBOZPn9FFRJVlauH3mqYE1wF8LT12hhD73IUBWQKNekU5ue7x-Ih8KGL8yzJ9y1hVSqFA_RFXDMkxi9VY-IbDF-CSrEgxaf9lH3ho26MLjvR2xizJ6Z8R74ebN8cz_LPpqI1AEDyhAK8tuPGz5FKfbfMAJPv7uRpDYgVo5TfdYFjg03guvUSvS19CQS2q0L_Ddx5_XNO8qafLR1zLcNXTNxI-Rp8YeBVE_fvVwLYp93X8tg8jraQ4xkRIfDQNLueGJVVPwOxSjiOWO1LE" />
            </div>
            <div className="flex flex-col gap-1 text-center">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-1">Chân váy dài White Gauze</h3>
              <span className="font-title-md text-title-md text-on-surface">690,000₫</span>
            </div>
          </div>
          {/* Best Seller 4 */}
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Product" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYBdHPl88-yHHqzTih4GH_JebHf00Uvwoq7vQm0jzyxp9LHl7jnCODDdGwu21hba2eqjr_OgC7WpFPlrsZp3X16C8A4qvxGe3Vks-QbqeP-ZcGQ0SmXi0OvxYY2VjBnVO0JBtLqWXY7I0HfsKmp3ylyizbkgiao8mGls_EHLoxe_1vAQb6k1yKU0z6BWqX3x2JkX-b7ztY9P6UIn8ixy2LMcQkDMVuvhq1xf5N8nbXi9DXIBOf5uj92khZkE0MctzH9RPjsY9VIMldV5E" />
            </div>
            <div className="flex flex-col gap-1 text-center">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-1">Quần short Fleur High Waist</h3>
              <span className="font-title-md text-title-md text-on-surface">490,000₫</span>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-12">
          <button className="border border-outline px-8 py-3 font-label-caps text-label-caps uppercase text-on-surface hover:bg-surface-variant transition-colors">XEM TẤT CẢ SẢN PHẨM</button>
        </div>
      </section>

      {/* Features & Benefits Banner */}
      <section className="py-12 border-y border-outline-variant/30 bg-surface">
        <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-outline-variant/30">
          <div className="flex flex-col items-center gap-3 pt-6 md:pt-0">
            <span className="material-symbols-outlined text-[32px] text-taupe-mute">local_shipping</span>
            <h4 className="font-title-md text-title-md text-on-surface">Miễn Phí Vận Chuyển</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Cho mọi đơn hàng trên toàn quốc</p>
          </div>
          <div className="flex flex-col items-center gap-3 pt-6 md:pt-0">
            <span className="material-symbols-outlined text-[32px] text-taupe-mute">published_with_changes</span>
            <h4 className="font-title-md text-title-md text-on-surface">Hỗ Trợ Đổi/Trả</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Trong vòng 15 ngày kể từ ngày nhận</p>
          </div>
          <div className="flex flex-col items-center gap-3 pt-6 md:pt-0">
            <span className="material-symbols-outlined text-[32px] text-taupe-mute">loyalty</span>
            <h4 className="font-title-md text-title-md text-on-surface">Tích Điểm 5%</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Cho mọi đơn hàng khi là thành viên</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-section-gap bg-surface-container-low flex flex-col items-center text-center px-margin-mobile">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-6">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Đăng ký nhận tin từ OLV</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">Trở thành người đầu tiên biết về các bộ sưu tập mới và ưu đãi độc quyền.</p>
          <form className="w-full flex flex-col sm:flex-row gap-4 mt-4" onSubmit={(e) => e.preventDefault()}>
            <div className="flex-1 relative">
              <input className="w-full bg-transparent border-b border-outline-variant py-3 px-2 font-body-lg text-body-lg text-on-surface focus:outline-none focus:border-taupe-mute transition-colors placeholder:text-outline-variant" placeholder="Nhập email của bạn" required type="email" />
            </div>
            <button className="bg-taupe-mute text-white px-8 py-3 font-label-caps text-label-caps uppercase hover:bg-primary transition-colors whitespace-nowrap" type="submit">Đăng ký</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Home;
