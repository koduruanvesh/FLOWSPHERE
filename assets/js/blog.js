/**
 * FlowSphere AI - Blog Fetch Controller
 * Simulates API requests with loading skeletons, network delays, and error state toggles.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const blogContainer = document.getElementById('blog-posts-container');
  const btnSuccessSim = document.getElementById('btn-simulate-success');
  const btnErrorSim = document.getElementById('btn-simulate-error');

  let simulateError = false;

  // Template for loading skeletons
  const skeletonTemplate = `
    <div class="skeleton-card" aria-hidden="true">
      <div class="skeleton skeleton-img"></div>
      <div class="skeleton-content">
        <div class="skeleton skeleton-tag"></div>
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text short"></div>
      </div>
    </div>
  `;

  // Render skeletons inside the container
  const renderSkeletons = () => {
    blogContainer.innerHTML = skeletonTemplate.repeat(3);
  };

  // Fetch blogs dynamically
  const fetchBlogPosts = async () => {
    renderSkeletons();
    
    // Simulate real network delay (1.5 seconds)
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      if (simulateError) {
        throw new Error('CORS block or rate limit exceeded.');
      }

      const response = await fetch('assets/data/blogs.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const blogs = await response.ok ? await response.json() : [];
      renderBlogsList(blogs);

    } catch (error) {
      renderErrorState(error.message);
    }
  };

  // Render Blog Cards
  const renderBlogsList = (blogs) => {
    if (!blogs || blogs.length === 0) {
      blogContainer.innerHTML = '<p class="text-center" style="grid-column: 1/-1;">No articles available at this time.</p>';
      return;
    }

    blogContainer.innerHTML = blogs.map(post => `
      <article class="blog-card" tabindex="0">
        <div class="blog-img-wrapper">
          <img src="${post.imageUrl}" alt="${post.title} article cover image" class="blog-img" loading="lazy">
        </div>
        <div class="blog-content">
          <div class="blog-meta">
            <span class="blog-tag">${post.category}</span>
            <span class="blog-readtime">${post.readTime}</span>
          </div>
          <h3 class="blog-card-title">${post.title}</h3>
          <p class="blog-card-excerpt">${post.excerpt}</p>
          <div class="blog-footer">
            <span>${post.date}</span>
            <a href="#" class="blog-link-btn" aria-label="Read full article on ${post.title}">
              Read Article 
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </article>
    `).join('');
  };

  // Render error card container
  const renderErrorState = (msg) => {
    blogContainer.innerHTML = `
      <div class="blog-error-state" role="alert" aria-live="assertive">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <h3 class="error-title">Failed to load articles</h3>
        <p class="error-desc">We had trouble communicating with the database api service: <strong>${msg}</strong></p>
        <button id="btn-retry-blogs" class="btn btn-outline btn-sm">Try Reconnecting</button>
      </div>
    `;

    // Connect Retry button
    document.getElementById('btn-retry-blogs')?.addEventListener('click', () => {
      fetchBlogPosts();
    });
  };

  // Simulator Toggle Buttons
  btnSuccessSim?.addEventListener('click', () => {
    btnSuccessSim.classList.add('active');
    btnErrorSim.classList.remove('active');
    simulateError = false;
    fetchBlogPosts();
  });

  btnErrorSim?.addEventListener('click', () => {
    btnErrorSim.classList.add('active');
    btnSuccessSim.classList.remove('active');
    simulateError = true;
    fetchBlogPosts();
  });

  // Initial Fetch on startup
  fetchBlogPosts();
});
