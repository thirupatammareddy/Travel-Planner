
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Blog.css';

const Blog = () => {
  const navigate = useNavigate();

  const blogPosts = [
    {
      id: 1,
      title: 'Exploring the Maldives',
      image: 'https://media-cdn.tripadvisor.com/media/photo-s/1e/3b/a9/33/beautiful-beach-in-maldives.jpg',
      excerpt:
        'Discover the crystal-clear waters and vibrant marine life of the Maldives, a tropical paradise for beach lovers.',
      link: '/blog/maldives',
    },
    {
      id: 2,
      title: 'A Guide to Paris',
      image: 'https://cms.travelnoire.com/wp-content/uploads/2013/10/eiffel_tour_0.jpg',
      excerpt:
        'Experience the magic of Paris, from the iconic Eiffel Tower to the charming streets of Montmartre.',
      link: '/blog/paris',
    },
    {
      id: 3,
      title: 'Adventure in the Rockies',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfVuwisZ3OWaopaVG9PjKUQ-XFT7rcgJCDvw&s',
      excerpt:
        'Embark on a breathtaking journey through the Rocky Mountains, perfect for hiking and nature enthusiasts.',
      link: '/blog/rockies',
    },
  ];

  const handleReadMore = (link) => {
    navigate(link);
  };

  return (
    <div className="travel-blog">
      <h1>Travel Blog</h1>
      <p>Get inspired for your next adventure!</p>
      <div className="blog-posts">
        {blogPosts.map((post) => (
          <div key={post.id} className="blog-post">
            <img src={post.image} alt={post.title} />
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <button
              onClick={() => handleReadMore(post.link)}
              className="read-more"
            >
              Read More
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
