import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { useFurniture } from '../context/FurnitureContext';

export const BlogSection = () => {
  const { showToast } = useFurniture();

  const blogs = [
    {
      id: 1,
      date: '15 April 2024',
      title: "Furniture Trends 2024: What's Hot and What's Not",
      desc: 'Discover the latest shifts in organic textures, curved sofas, and sustainable jute rugs dominating contemporary interiors.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=85'
    },
    {
      id: 2,
      date: '14 April 2024',
      title: 'The Ultimate Guide to Choosing the Perfect Sofa',
      desc: 'Everything you need to know about fabric endurance, hardwood frames, and ergonomic cushion density for your lounge.',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=85'
    },
    {
      id: 3,
      date: '12 April 2024',
      title: 'Choosing the Right Dining Table for Your Lifestyle',
      desc: 'From solid American walnut to expandable mid-century designs, find the perfect centerpiece for family dinners.',
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&auto=format&fit=crop&q=85'
    }
  ];

  return (
    <section className="blogs-section" id="blogs">
      <div className="section-container">
        
        {/* Header */}
        <div className="blogs-header-row">
          <div>
            <span className="sub-tag-green">— News & Blogs</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 0 }}>
              Our Latest <span className="highlight-green">News & Blogs</span>
            </h2>
          </div>
          <button 
            type="button" 
            className="btn btn-view-all-blogs"
            onClick={() => showToast('Opening eCrafts BD Design Journal!', 'info')}
          >
            View All Blogs
          </button>
        </div>

        {/* 3 Blog Cards */}
        <div className="blogs-cards-grid">
          {blogs.map((blog) => (
            <div key={blog.id} className="blog-card-item">
              <div className="blog-img-box">
                <img src={blog.image} alt={blog.title} className="blog-img" />
                <span className="blog-date-pill">
                  <Calendar size={12} style={{ display: 'inline', marginRight: 4 }} />
                  {blog.date}
                </span>
              </div>
              
              <div className="blog-body">
                <h3 className="blog-title">{blog.title}</h3>
                <p className="blog-desc">{blog.desc}</p>
                <button 
                  type="button" 
                  className="btn-read-more"
                  onClick={() => showToast(`Reading "${blog.title}"`, 'info')}
                >
                  <span>Read More</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
