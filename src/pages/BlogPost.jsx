import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Papa from 'papaparse';
import contentCsvRaw from '../Data/Content.csv?raw';

function BlogPost() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
            const id = match[1];
            if (!imagesByPost[id]) imagesByPost[id] = [];
            imagesByPost[id].push(allImages[path]);
          }
        }
        
        const foundPost = parsedPosts.find(p => p.ID === postId);
        if (foundPost) {
          foundPost.images = imagesByPost[postId] || [];
          setPost(foundPost);
        }
        setLoading(false);
      }
    });
  }, [postId]);

  if (loading) {
    return <div className="min-h-screen pt-32 flex justify-center items-center font-title-md">Đang tải...</div>;
  }

  if (!post) {
    return (
      <div className="min-h-screen pt-32 flex flex-col justify-center items-center gap-4">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">Không tìm thấy bài viết</h1>
        <Link to="/blog" className="text-signature-red hover:underline font-label-caps uppercase tracking-widest">Quay lại Blog</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full pt-28 pb-section-gap min-h-screen bg-background">
      <article className="max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop w-full">
        {/* Header (Title top) */}
        <header className="mb-8 text-center flex flex-col items-center">
          <span className="font-label-caps text-label-caps text-signature-red uppercase mb-4 tracking-[0.2em]">{post.Category}</span>
          <h1 className="font-display-lg text-display-lg text-on-surface mb-6 leading-tight" style={{fontFamily: "Turnpike, serif"}}>{post.Title}</h1>
          <div className="flex items-center gap-4 text-outline font-label-caps text-label-caps uppercase tracking-widest">
            <span>{post.Author}</span>
            <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
            <span>{post.Date}</span>
          </div>
        </header>

        {/* Main Cover Image */}
        {post.images.length > 0 && (
          <div className="w-full aspect-[16/9] overflow-hidden mb-12">
            <img 
              src={post.images[0]} 
              alt={post.Title} 
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Article Body */}
        <div className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
          {post.FullContent.split('\n\n').map((paragraph, index) => (
            <p key={index} className="mb-6">{paragraph}</p>
          ))}
        </div>

        {/* Quote */}
        {post.Quote && (
          <blockquote className="my-12 py-8 px-6 border-l-4 border-signature-red bg-surface-container-low text-on-surface font-headline-lg text-headline-lg italic" style={{fontFamily: "Turnpike, serif"}}>
            "{post.Quote}"
          </blockquote>
        )}

        {/* Image Gallery (if more than 1 image) */}
        {post.images.length > 1 && (
          <div className="my-16">
            <h3 className="font-title-md text-title-md mb-6 uppercase tracking-widest text-center">Thư viện ảnh</h3>
            <div className="grid grid-cols-2 gap-4">
              {post.images.slice(1).map((imgUrl, index) => (
                <div key={index} className="aspect-square overflow-hidden bg-surface-container">
                  <img src={imgUrl} alt={`${post.Title} - ${index + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tags & Share */}
        <div className="mt-16 pt-8 border-t border-outline-variant/30 flex justify-between items-center flex-wrap gap-4">
          <div className="flex gap-2 flex-wrap">
            {post.Tags && post.Tags.split(';').map((tag, index) => (
              <span key={index} className="px-4 py-2 bg-surface text-on-surface-variant font-label-caps text-label-caps uppercase border border-outline-variant/50 hover:border-signature-red hover:text-signature-red transition-colors cursor-pointer">
                {tag.trim()}
              </span>
            ))}
          </div>
          <Link to="/blog" className="font-label-caps text-label-caps text-on-surface hover:text-signature-red transition-colors uppercase flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Trở về Blog
          </Link>
        </div>
      </article>
    </div>
  );
}

export default BlogPost;
