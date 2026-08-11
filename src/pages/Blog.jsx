import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import contentCsvRaw from '../Data/Content.csv?raw';
import { Link } from 'react-router-dom';

function Blog() {
  const [dynamicPosts, setDynamicPosts] = useState([]);

  useEffect(() => {
    // Parse CSV for the dynamic section
    Papa.parse(contentCsvRaw, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsedPosts = results.data;
        const allImages = import.meta.glob('../Data/Post/**/*.{jpg,jpeg,png,gif,webp}', { eager: true, import: 'default' });
        
        const imagesByPost = {};
        for (const path in allImages) {
          const match = path.match(/Post\/([^/]+)\//);
          if (match && match[1]) {
            const postId = match[1];
            if (!imagesByPost[postId]) imagesByPost[postId] = [];
            imagesByPost[postId].push(allImages[path]);
          }
        }
        
        const postsWithImages = parsedPosts.map(post => ({
          ...post,
          images: imagesByPost[post.ID] || []
        }));
        
        setDynamicPosts(postsWithImages);
      }
    });
  }, []);

  return (
    <div className="flex flex-col w-full pt-20 min-h-screen">
      {/* ---------------- STATIC LAYOUT (ORIGINAL) ---------------- */}
      
      {/* Feature Post Section */}
      <section className="mx-auto md:px-margin-desktop mb-section-gap w-full">
        <div className="relative w-full overflow-hidden group cursor-pointer aspect-[2/1]">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-105" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBHZhK9FCiw0hTaTqlG_DQc3Wyhu8fk5YpfWl3iU5DDpO0Pn_mLsOIXTmJks9ObTk2beJGjl-lxDiIFVDi_TbxDriLyZL3fOHNZRGVWkf2ekMBvBz4bdjtaCdMbrZCVqLq8iiwdscBVF8p-_HdHW_VSFOP3UuF78NDWcBNkx3ahrjCIlaju-rLkskRE1Ug7ajbwTN8f6GKdAci_BdYMdemqECbU_fqLoaUMRgB6_bdfIifRFrFdCxKp3ElWY9DFponjhgQ')"}}></div>
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative h-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col justify-center items-start lg:items-end text-left lg:text-right">
            <div className="max-w-2xl"></div>
          </div>
        </div>
      </section>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Blog Grid */}
        <section className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-gutter">
          {/* Article 1 */}
          <article className="flex flex-col group cursor-pointer">
            <div className="w-full aspect-[3/4] overflow-hidden mb-6 relative">
              <div className="bg-cover bg-center w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-105" data-alt="A close up of a woman wearing a traditional Vietnamese Ao Dai in a modern setting. Muted color palette with blush highlight and taupe mute. Clean, minimalist aesthetic, high fashion photography." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAsXMcEdwFI_Ney-CbIo8nJ8NBe-f2OkXZAxaWcwejFSjbrwFuE9ZBpKZIC0eMRgOaEbgYMlh8X7leZssYbpo5hD2d3YVzSjWiO4-4599m-SlD_-UtfjIfI3yEZ_HCvLDuZSjXitOqESHjn8JRz8jQM3iGlTWBy8OoegNxuVvEhDH8ZRZsP0oVJ4lHqy5FcSoBenl6jbb6uauh7YYaUbDLGB5_0Jipp_JnH4I1SaLdYrMDH9GOXqyQLJWu-PT_5FFiXpHb0Z2pasjZTpKA')"}}></div>
            </div>
            <span className="font-label-caps text-label-caps text-taupe-mute uppercase mb-2">Xu hướng</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-3 group-hover:text-signature-red transition-colors duration-300" style={{fontFamily: "Turnpike, serif", fontWeight: "bold"}}>OLV ORIGIN VOL 3</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">Sự giao thoa giữa nét đẹp truyền thống và phong cách hiện đại trong phong cách hàng ngày năm nay.</p>
          </article>
          
          {/* Article 2 */}
          <article className="flex flex-col group cursor-pointer pt-0 md:pt-12">
            <div className="w-full aspect-square md:aspect-[4/5] overflow-hidden mb-6 relative">
              <div className="bg-cover bg-center w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-105" data-alt="Flat lay photography of a complete summer outfit including a dress, handbag, and shoes. Organized on a clean, light surface with soft, diffused lighting. Minimalist style." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCCWszf_Nc7GMkZOUEpZ54SXa--BwnjC9kboTxmlbLVYpciFZNaf4c-EKkOENxyksydxJiP5zqfS8Zt3ZEcw1TSEf9qpjFmBst54zj18ezHaJB9Nx9YwyDKdqI8r9V5iI1QjuR0Q2Ed7XzxKInkKUwnLgnEv2c1YoCdEizd9p3kcmPpQGB0nl4CXfnbuvROKPO3MdHlJWphQxsAJp0OkXCef5_o6nmX-C2IozHF45TQlSGeZkSt3vyFT0GDlLZXsEVWUqktGqW3fUZLaDY')"}}></div>
            </div>
            <span className="font-label-caps text-label-caps text-taupe-mute uppercase mb-2">Lifestyle</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-3 group-hover:text-signature-red transition-colors duration-300" style={{fontFamily: "Turnpike, serif", fontWeight: "bold"}}>OLV x GARNIER | DEAR DIARY</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">Gợi ý trang phục dạo phố cho những ngày nên thơ mang phong cách mùa hè rực rỡ.</p>
          </article>
          
          {/* Article 3 */}
          <article className="flex flex-col group cursor-pointer">
            <div className="w-full aspect-[2/3] overflow-hidden mb-6 relative">
              <div className="bg-cover bg-center w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-105" data-alt="A woman in a stylish office outfit, sitting in a modern, bright cafe. Neutral colors, elegant posture. Cinematic lighting, sophisticated mood." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDlzKg5o6aIFclL4GC1xhzDgVsGZooHnjilNT0DTcOrCs78dbX-APdQf_keYfiFXI6x80Im_gKdKQhPVwk_5xgKdRb5Yrb3qlywtQ30Yej0BK-rE5qIjGgR9pCwbZ8cCFw4gwyD9d4K1KYHUMTY-XDL25evfnefkormYfehwoNFTsYLUZ2VoNTfKKdBjqvG1EI2_KSMcdM3OppU726kwst4xIaEjR1yqLE7Fvg2P0zlsGvfOalfFTck2SIhURRNE2GfH0CWODwXd3_sq4w')"}}></div>
            </div>
            <span className="font-label-caps text-label-caps text-taupe-mute uppercase mb-2">Lookbook</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-3 group-hover:text-signature-red transition-colors duration-300" style={{fontFamily: "Turnpike, serif", fontWeight: "bold"}}>Island Breeze</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">Nâng tầm phong cách thời trang đi biển</p>
          </article>
          
          {/* Article 4 */}
          <article className="flex flex-col group cursor-pointer pt-0 md:pt-8">
            <div className="w-full aspect-[3/4] overflow-hidden mb-6 relative">
              <div className="bg-cover bg-center w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-105" data-alt="A detailed shot of elegant fashion accessories, a handbag and charm, placed artistically on a textured stone surface. Warm, subtle lighting, highlighting the texture and quality." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBgS73reCNgL1OfSepzIblBwI-neRJw2eSB3ctA2fk93PqhQbv-n1JK7f6ThfNhnh6WI7nRH-r9E_axmuA6wOIQncip7dfcUqXwsY5N4NFpa0vfmEjCH49GreIXLDv0jyCkcr4VOiB2jRmGapBn74ua_KzU8wVALH0XUPggh7zg-gHfIlClnLZVxd1mbikhLQTD8nhEmjufyhxiQGzmmRJjKprnLDVgx1IVBZAzlsqZgc9JSKxiG9Q6vGezhSe56M2vTJbbmaDrB5gfIys')"}}></div>
            </div>
            <span className="font-label-caps text-label-caps text-taupe-mute uppercase mb-2">Xu hướng</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-3 group-hover:text-signature-red transition-colors duration-300" style={{fontFamily: "Turnpike, serif", fontWeight: "bold"}}>ELEGANT OUTFIT 2</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">Những điểm nhấn nhỏ bé mang lại sức mạnh to lớn cho tổng thể trang phục.</p>
          </article>
          
          <div className="col-span-1 md:col-span-2 flex justify-center mt-8">
            <button className="border border-outline text-on-surface bg-transparent rounded-none py-3 px-8 font-body-sm text-body-sm uppercase tracking-widest hover:bg-surface-container transition-colors duration-300">
              Xem thêm bài viết
            </button>
          </div>
        </section>

        {/* Sidebar */}
        <aside className="lg:col-span-3 flex flex-col gap-12 mt-16 lg:mt-0">
          <div className="bg-surface-container-low p-6">
            <h3 className="font-title-md text-title-md text-on-surface mb-6 uppercase tracking-widest" style={{fontFamily: "Turnpike, serif"}}>Danh mục</h3>
            <ul className="flex flex-col gap-4">
              <li className="">
                <a className="flex justify-between items-center group" href="#">
                  <span className="font-body-sm text-body-sm text-on-surface-variant group-hover:text-signature-red transition-colors">Xu hướng</span>
                  <span className="font-label-caps text-label-caps text-outline group-hover:text-signature-red transition-colors">(12)</span>
                </a>
              </li>
              <li className="">
                <a className="flex justify-between items-center group" href="#">
                  <span className="font-body-sm text-body-sm text-on-surface-variant group-hover:text-signature-red transition-colors">Lookbook</span>
                  <span className="font-label-caps text-label-caps text-outline group-hover:text-signature-red transition-colors">(8)</span>
                </a>
              </li>
              <li className="">
                <a className="flex justify-between items-center group" href="#">
                  <span className="font-body-sm text-body-sm text-on-surface-variant group-hover:text-signature-red transition-colors">Lifestyle</span>
                  <span className="font-label-caps text-label-caps text-outline group-hover:text-signature-red transition-colors">(15)</span>
                </a>
              </li>
              <li className="">
                <a className="flex justify-between items-center group" href="#">
                  <span className="font-body-sm text-body-sm text-on-surface-variant group-hover:text-signature-red transition-colors">Tin tức OLV</span>
                  <span className="font-label-caps text-label-caps text-outline group-hover:text-signature-red transition-colors">(5)</span>
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-title-md text-title-md text-on-surface mb-6 uppercase tracking-widest" style={{fontFamily: "Turnpike, serif"}}>Bài viết nổi bật</h3>
            <div className="flex flex-col gap-6">
              <a className="flex gap-4 group cursor-pointer" href="#">
                <div className="w-20 h-24 overflow-hidden shrink-0">
                  <div className="bg-cover bg-center w-full h-full group-hover:scale-110 transition-transform duration-500" data-alt="Close up of a luxurious fabric texture in taupe mute color, soft folds." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCFFgIv2DbBr8aLteC_GiXThGusqZstVerVSkkRvrPeKQXmrqbj_UjR13AdwGRzQsnyG3cPpREpoNWue3D5TapF1KfvmwuG6ndHXMo-d6hXhpOlHX7ZaNe7_F4eRKMEbjvrGyPel7J07RRUm8FSXXWzkb2nCtQa1rMhx6DNVLkE-I0neYtcx839TIb9_poTJiuljcHGbAAZHfH79vgC01ShHBWnugpmggdkhQhDbGfVD4zYZcLgBrfsm5-FSNZEC_4iH9d5FQvjiFCZ3Ew')"}}></div>
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-body-sm text-body-sm font-semibold text-on-surface group-hover:text-signature-red transition-colors line-clamp-2" style={{fontFamily: "Turnpike, serif"}}>túi tote <span style={{fontSize: "20px", fontWeight: 600}}>White Floral Yellow Trim</span></h4>
                  <span className="font-label-caps text-label-caps text-outline mt-2">12 Th08, 2024</span>
                </div>
              </a>
              
              <a className="flex gap-4 group cursor-pointer" href="#">
                <div className="w-20 h-24 overflow-hidden shrink-0">
                  <div className="bg-cover bg-center w-full h-full group-hover:scale-110 transition-transform duration-500" data-alt="A minimalist fashion sketch of a modern dress design, simple lines on white background." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDY8PT03WgR0xB9ehcklFd5RdvCBaAN0_xQ3r-ZuJC8rffDqcBi9wUYSmsHEhsF_wfmGMqPI5q7OKdmi_DXHef3C24H8Wa-aCKoX90Q0kzcecuT8ZSmod4LYwW7AdLIgV5I0T2togHPHoJ-3Hqx3AdAixIVllxlstR4UDGkRbeEqELoQKizrWm5Qzw6X00fK0SztzPa5BhMKB-J6HuMOIn3vdu8LPFq_pfsIsjBObhzBSsNPry3NOxUQjsMN8ZRaZRoSG3NjYIz4lYXQcQ')"}}></div>
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-body-sm text-body-sm font-semibold text-on-surface group-hover:text-signature-red transition-colors line-clamp-2" style={{fontFamily: "Turnpike, serif"}}><span style={{fontWeight: 400}}>Tặng móc khóa len mèo cổ dài - xì chum</span></h4>
                  <span className="font-label-caps text-label-caps text-outline mt-2">05 Th08, 2024</span>
                </div>
              </a>
              
              <a className="flex gap-4 group cursor-pointer" href="#">
                <div className="w-20 h-24 overflow-hidden shrink-0">
                  <div className="bg-cover bg-center w-full h-full group-hover:scale-110 transition-transform duration-500" data-alt="A model wearing a stunning maxi dress standing on a beach at sunset, cinematic lighting." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBE_-DBFN_VTlVPDKvv9LjpDLxLhZM7y4_RMkHg8MM3lI4dbpj0-thGOUHtzpkTB4KNLdnkn4AJD3kz4h52R8cqeDQXPLDyvmQuZEE00R6S70HUviVKNccPQbzIM074H7WzF_zo5uSJJy2ozOFKutDjMOdeTcgB0Fy68SP-DIM6PYv7L1CqQMqEAshDcfJ-vPKjoo_9biIZxE1dsmWZ-bPj9xxqUKwj7_e46QOfoltziZ9s7TVwNFkuhLP6MS0X7pvkDYi3Cm9UW0gBLAE')"}}></div>
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-body-sm text-body-sm font-semibold text-on-surface group-hover:text-signature-red transition-colors line-clamp-2" style={{fontFamily: "Turnpike, serif"}}>Tặng móc khóa len mèo cổ dài - bạch tuyết</h4>
                  <span className="font-label-caps text-label-caps text-outline mt-2">28 Th07, 2024</span>
                </div>
              </a>
            </div>
          </div>
          
          <div className="bg-blush-highlight p-8 text-center flex flex-col items-center">
            <span className="material-symbols-outlined text-taupe-mute text-4xl mb-4">mail</span>
            <h3 className="font-title-md text-title-md text-on-primary-container mb-2" style={{fontFamily: "Turnpike, serif"}}>Đăng ký nhận tin</h3>
            <p className="font-body-sm text-body-sm text-on-primary-container/80 mb-6">Nhận thông tin cập nhật sản phẩm mới nhất từ OLV.</p>
            <div className="w-full relative border-b border-taupe-mute/30 pb-2">
              <input className="w-full bg-transparent border-none outline-none font-body-sm text-body-sm text-on-primary-container placeholder:text-taupe-mute/50 focus:ring-0" placeholder="Email của bạn" type="email" />
            </div>
            <button className="mt-6 bg-taupe-mute text-on-primary rounded-none py-2 px-6 w-full font-label-caps text-label-caps hover:bg-signature-red transition-colors duration-300 uppercase">Đăng ký</button>
          </div>
        </aside>
      </div>

      {/* ---------------- DYNAMIC POSTS SECTION ---------------- */}
      {dynamicPosts.length > 0 && (
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap w-full">
          <div className="flex justify-between items-center mb-8 border-b border-outline-variant/30 pb-4">
            <h2 className="font-headline-lg text-headline-lg text-on-surface" style={{fontFamily: "Turnpike, serif"}}>Bài viết mới nhất (Từ CSV)</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {dynamicPosts.map((post) => (
              <Link to={`/blog/${post.ID}`} key={post.ID} className="flex flex-col group cursor-pointer bg-surface p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="w-full aspect-[4/3] overflow-hidden mb-4 relative">
                  <div 
                    className="bg-cover bg-center w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-105" 
                    style={{backgroundImage: `url('${post.images[0] || ''}')`}}
                  ></div>
                </div>
                <span className="font-label-caps text-label-caps text-signature-red uppercase mb-2">{post.Category}</span>
                <h3 className="font-title-md text-title-md text-on-surface mb-2 group-hover:text-signature-red transition-colors duration-300 line-clamp-2" style={{fontFamily: "Turnpike, serif", fontWeight: "bold"}}>{post.Title}</h3>
                <span className="font-label-caps text-label-caps text-outline mb-3">{post.Date}</span>
                <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-3">{post.Content}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}

export default Blog;
