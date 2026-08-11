import React from 'react';

function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[819px] min-h-[600px] flex items-center justify-center bg-surface-container overflow-hidden -mt-20 pt-20">
        <div className="bg-cover bg-center mix-blend-multiply opacity-80" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdfpJvi7TGN8Yd9GH9stpHvxGNX67_X38b1keFVK9fQnQ-wZ9JELv_RuRz-1aV2vdzHOcWpMhQHV1TMH712oSJOiDNmecdnpQfMPXBUkNRSU1ntuh3HLKiCrVcbRksZEaT0OeaFxEazKEM7IjZTyBuIKiXERoRTTJlFl3Sp9rWFuCBsqg1gyGLCGBeIXYg-SwDeD2ZSsjY_QLr6FBQ2nHA31wBHme50OGNlJiECDIJSEZPrkZebQYPzg')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
        <div className="relative z-10 text-center flex flex-col items-center px-margin-desktop max-w-4xl mx-auto">
          <h2 className="font-label-caps text-label-caps text-taupe-mute uppercase tracking-widest mb-6">New Collection</h2>
          <h1 className="font-display-lg text-display-lg md:text-[72px] leading-tight text-on-surface mb-8">Refined Poise</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-12">Mang hơi thở mùa hè vào từng thiết kế, nhẹ nhàng và đầy sức sống. Khám phá bộ sưu tập mới nhất với những đường nét tối giản và thanh lịch.</p>
          <button className="bg-taupe-mute text-white px-12 py-4 font-label-caps text-label-caps uppercase hover:bg-primary transition-colors duration-300">Khám Phá Ngay</button>
        </div>
      </section>

      {/* Special Deal for Website Section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-outline-variant/30 pb-6">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface flex items-center gap-3">
              Special Deal for Website <span className="text-signature-red">💥</span>
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">Ưu đãi độc quyền dành riêng cho khách hàng mua sắm trực tuyến.</p>
          </div>
          <a className="font-label-caps text-label-caps text-taupe-mute uppercase hover:text-signature-red transition-colors flex items-center gap-1 group" href="#">
            Xem tất cả
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </a>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter">
          {/* Product Card 1 */}
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <div className="absolute top-4 left-4 z-10 bg-signature-red text-white px-3 py-1 font-label-caps text-[10px] uppercase">-17%</div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Áo 2 dây phối ren Lace Chiffon Cami Ruffled Top" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmIQCJ7rgDhRwX3ZzHfNvdW571hlSjP0pkAdDXDQ3OrYUfksyolnpy4rVEUkftSth0U8ztqGeIrVb8Bo_zbqqhqX58C_KSdqQ1Ev2Pfw0lGZOUf9bMdpX0kIKiWlt4UhW7zgNhHtBAsb2NHv1VfYBWTHSOkZWpRi_wulPSZRHJ_SCd0SjTYWjDLcFWL1p4tL8u4zkVWNNsidCYKS8Yoe4rleGv9zfz79vXHUlgZjl73GwFJgO7pgtM4g"/>
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-2">
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">S</span>
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">M</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-2">Áo 2 dây phối ren Lace Chiffon Cami Ruffled Top</h3>
              <div className="flex items-center gap-3">
                <span className="font-title-md text-title-md text-on-surface">655,700₫</span>
                <span className="font-body-sm text-body-sm text-outline line-through">790,000₫</span>
              </div>
              <p className="font-body-sm text-[12px] text-taupe-mute">Đã bán 80</p>
            </div>
          </div>
          
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <div className="absolute top-4 left-4 z-10 bg-signature-red text-white px-3 py-1 font-label-caps text-[10px] uppercase">-17%</div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Áo 2 dây White Muslin Cami Ruffled Top" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKjropkAzdkRncal5ehkFpMnW9GI2v9JWziD0C_yGJrEJKfqtnn2pU3OwVgyTCD5JDlVAOve4zhtvR1ADrB2sEJZfGCqs33MFnLRLIJ59L2hJb9f27IFjTYLo4nmh3rhEocSj9LObO4UhIu51JwqjMu-vPLLJjn_lLpnc-eqnhYxX3cmRLcguPyTjhOOfPnnu2zlES5NzUlq2dvtwLrV794IGrnsBByP4-zMolCDFK-3JU5Bn4Y0nBxA"/>
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-2">
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">FS</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-2">Áo 2 dây White Muslin Cami Ruffled Top</h3>
              <div className="flex items-center gap-3">
                <span className="font-title-md text-title-md text-on-surface">323,700₫</span>
                <span className="font-body-sm text-body-sm text-outline line-through">390,000₫</span>
              </div>
              <p className="font-body-sm text-[12px] text-taupe-mute">Đã bán 119</p>
            </div>
          </div>
          
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <div className="absolute top-4 left-4 z-10 bg-signature-red text-white px-3 py-1 font-label-caps text-[10px] uppercase">-17%</div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Áo babydoll Butter V Neck Puff Sleeve" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu-WYM-7CcTx0mTt-XluGtw8A5e9E0Ew_9oEvpc_NGNPdt0YEiYgwRK_GY6_j4_Tt_7hdV0tC-QFc5V7ZVrc4pqndaEnBYtNiQYFuLY4FR4ixmFaj3VWri0BR9Qod9pPqw2mTkjXh69XugwqATQ2Mss9_WwYmwI-TRt8gXoJrp7ZrcqfKdnnVXoHsOa3v5eMokzyFgbqlVD7JwA59WAgfCUrnrhpSnoNqGIYa7ZVzX5yljz8ouLiXweg"/>
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-2">
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">FS</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-2">Áo babydoll Butter V Neck Puff Sleeve</h3>
              <div className="flex items-center gap-3">
                <span className="font-title-md text-title-md text-on-surface">406,700₫</span>
                <span className="font-body-sm text-body-sm text-outline line-through">490,000₫</span>
              </div>
              <p className="font-body-sm text-[12px] text-taupe-mute">Đã bán 711</p>
            </div>
          </div>

          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <div className="absolute top-4 left-4 z-10 bg-signature-red text-white px-3 py-1 font-label-caps text-[10px] uppercase">-27%</div>
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Áo cúp ngực Raquel Top" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmYi7HFhEqlzZTaUIcckIe-EjdoesVJqbfYpjatEaQ1wubmr-AE5bkvUU6ShCWY0TLXrmpUzSgob4017bldqAa8KPS5sufSBaJUwY6X5eCdXTF-oXr5N33apoROIpQEA-POWzTE1f2vTXe6KWjD-qeIavwBsYRi8LSn3pk48O3Lq8iWq-fSAKP6KoGTNclkkjyrARnpDkcqQkZy-9JggnwETWP2C7OsApxjdGeypVBk79fNNYGZ9wnPQ"/>
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-2">
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">S</span>
                <span className="bg-white/90 text-on-surface px-3 py-1 font-label-caps text-[10px]">M</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-2">Áo cúp ngực Raquel Top</h3>
              <div className="flex items-center gap-3">
                <span className="font-title-md text-title-md text-on-surface">306,600₫</span>
                <span className="font-body-sm text-body-sm text-outline line-through">420,000₫</span>
              </div>
              <p className="font-body-sm text-[12px] text-taupe-mute">Đã bán 2107</p>
            </div>
          </div>
        </div>
      </section>

      {/* Island Breeze Collection Spotlight */}
      <section className="py-section-gap bg-secondary-fixed">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 flex flex-col gap-8">
            <div>
              <h2 className="font-label-caps text-label-caps text-on-secondary-fixed-variant uppercase tracking-widest mb-4">Collection Spotlight</h2>
              <h3 className="font-display-lg text-display-lg text-on-secondary-fixed mb-6">Island Breeze</h3>
              <p className="font-body-lg text-body-lg text-on-secondary-fixed-variant max-w-md">Mang hơi thở mùa hè vào từng thiết kế, nhẹ nhàng và đầy sức sống. Khám phá những mảng màu tươi mới và chất liệu bay bổng cho những ngày nắng đẹp.</p>
            </div>
            <div className="flex gap-4">
              <button className="bg-primary text-white px-8 py-3 font-label-caps text-label-caps uppercase hover:bg-ink-black transition-colors">Xem Bộ Sưu Tập</button>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative h-[500px] lg:h-[700px] w-full">
            <div className="absolute inset-4 bg-white/20 blur-2xl rounded-full"></div>
            <img className="w-full h-full object-cover relative z-10 shadow-xl" alt="Island Breeze Collection" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSf3CG92p7WJeqiZupxD7wzF8usmlTPH-TNiPT_OEgKpQYy-3xnLY__3GkMmsv5xgQC7_kC-mLpI-1Nl6kOg0YDMS8HIUQ1oL3WSvN3yWcX-JQDX_vZudidRAgZyLgtpxpycZgoLLa_vXKu4KqQToV1kv_g5CyfWVA2P3pK8GkVHrhohh77NQP7gKlO_Y3vPTm0Jrxku7pUBpfbeazsLMrU6e_smbTQDiNrRzKaIvbTLfXbN_y0_LrfA"/>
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
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Áo sơ mi Striped Long Sleeves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKJlEmSGQNsGfnKDkyy0THjYrORn4sOZSS4-o36cSP8E9-o625orNxHtsMxZD12-ujZE8GhuFX7veDVIYvyW0NYRDu3RSoaj5EHMTYXVi9r5p6zzzTSuf035y_xRQq02XkV4G1aX0PYNFMrwGBAmMWez8HsHtS67y50PsTtX81EKvPoQkKH1I0tFh8K53ZA9XAcNzuOvA_252sgQ4-JrcHmp7fTXifbvWyjzfhPKJr7QLW336yTFcqlw"/>
            </div>
            <div className="flex flex-col gap-1 text-center">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-1">Áo sơ mi Striped Long Sleeves</h3>
              <span className="font-title-md text-title-md text-on-surface">520,000₫</span>
            </div>
          </div>
          
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Váy Kate Ruffled Babydoll Dress" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxyBSft3HLoPAIhx_9or4aPiUuidPayBwVuB0J1STWPqaSNOTIF74nBe2tRcbnq41vVNQb1hNE8KV-FowdUqH98I3RxGIOgUBXepJjUu63iJPFuDVqfSQBqXOYeW9DM_9BzEzEq59iMoR-dE-UGNXmnu4_brH4xrE6Wq9VSczI8DQND2G2DEgK4Yg0t7rWGg-7DSyJQlIilUaHhh1HD8NorTjU3-c0hKw1S-maRKtOKtRohocYz9A5_g"/>
            </div>
            <div className="flex flex-col gap-1 text-center">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-1">Váy Kate Ruffled Babydoll Dress</h3>
              <div className="flex justify-center items-center gap-2">
                <span className="font-title-md text-title-md text-signature-red">655,700₫</span>
              </div>
            </div>
          </div>
          
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Chân váy dài White Gauze" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7tBijD56CeGvYy5fPovpRNDcfoznfu3ErNZgVozYARH9xxhzB9roRptfv5kCQ_vOuFmaNfu7w19-ixv66AohkKMsUhsU3tI8V7THRt2z6F5xeNr6_Se5tMs8xbgtaGhM6I-g51INh3GoVrGkzjxLuRiCLepOyqt_bSbovcVIqbH2pTlK5GtN-KdeRVSsyTFVip2BvBK07PNVsj8Clj1Dvi8LENNrJ--l32XvbkUlm87kYKrwmA5MRpQ"/>
            </div>
            <div className="flex flex-col gap-1 text-center">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-1">Chân váy dài White Gauze</h3>
              <span className="font-title-md text-title-md text-on-surface">690,000₫</span>
            </div>
          </div>
          
          <div className="group cursor-pointer flex flex-col gap-4">
            <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" alt="Quần short Fleur High Waist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUBdM4jQemcCqgEyOX9o5ybLGmATedUexZnkQfEbCKmApqcgsWo82AhSzyKl0VWhV05HpDUO1AI1IPcNwdqbkPcJsyIrVGIbKZwdRDND-6kEbLkRTOPPWOIKj601NTTg8sm5NwyWfjT0oUZCWSEfe1gZB4XpwtapsCFznwi5UWAUMk524B--uVLOrmXQI18UR86U0z69jLDzUxFgUYJ1AIM23JuSsGuPZ3LaGLLqTJbd7MnlwLM0MAUw"/>
            </div>
            <div className="flex flex-col gap-1 text-center">
              <h3 className="font-body-sm text-body-sm font-semibold text-on-surface line-clamp-1">Quần short Fleur High Waist</h3>
              <span className="font-title-md text-title-md text-on-surface">490,000₫</span>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-12">
          <button className="border border-outline px-8 py-3 font-label-caps text-label-caps uppercase text-on-surface hover:bg-surface-variant transition-colors">Xem Tất Cả Sản Phẩm</button>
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
              <input className="w-full bg-transparent border-b border-outline-variant py-3 px-2 font-body-lg text-body-lg text-on-surface focus:outline-none focus:border-taupe-mute transition-colors placeholder:text-outline-variant" placeholder="Nhập email của bạn" required type="email"/>
            </div>
            <button className="bg-taupe-mute text-white px-8 py-3 font-label-caps text-label-caps uppercase hover:bg-primary transition-colors whitespace-nowrap" type="submit">Đăng ký</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Home;
