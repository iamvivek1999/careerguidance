'use client';

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import Link from 'next/link';
import { getCommunityData } from '../../../lib/api'; // Import from lib/api.ts

export default function CommunityPage() {
  const { data: communityData, error } = useSWR('all-community-data', getCommunityData);

  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [userPosts, setUserPosts] = useState<any[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedPosts = localStorage.getItem('userPosts');
      if (savedPosts) {
        setUserPosts(JSON.parse(savedPosts));
      }
    }
  }, []);

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    const newPost = {
      id: Date.now(),
      title: newPostTitle,
      content: newPostContent,
      timestamp: new Date().toISOString(),
    };
    const updatedPosts = [newPost, ...userPosts];
    setUserPosts(updatedPosts);
    localStorage.setItem('userPosts', JSON.stringify(updatedPosts));
    setNewPostTitle('');
    setNewPostContent('');
    alert('Post added successfully!');
  };

  if (error) return <div>Failed to load community data.</div>;
  if (!communityData) return <div>Loading community data...</div>;

  const forums = communityData.filter((item: any) => item.type === 'forum');
  const groups = communityData.filter((item: any) => item.type === 'group');
  const polls = communityData.filter((item: any) => item.type === 'poll');
  const stories = communityData.filter((item: any) => item.type === 'story');

  return (
    <div className="reveal">
      <h1 className="text-center mb-4 fw-bold">Community Features</h1>

      {/* Forums */}
      <div className="my-5 reveal">
        <h2>Forums</h2>
        {/* Backend Note: This section would integrate with a real-time database like Firebase or Supabase for live discussions and Q&A, allowing users to post, comment, and interact in real-time. */}
        <ul className="list-group">
          {forums.map((forum: any) => (
            <li key={forum.id} className="list-group-item d-flex justify-content-between align-items-center hover-shadow">
              <div>
                {forum.title}
                <div className="mt-1">
                  <button className="btn btn-sm btn-outline-success me-1">▲ Upvote</button>
                  <button className="btn btn-sm btn-outline-danger">▼ Downvote</button>
                </div>
              </div>
              <span className="badge bg-primary rounded-pill">{forum.posts}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Groups */}
      <div className="my-5 reveal delay-1">
        <h2>Groups</h2>
        <div className="row">
          {groups.map((group: any) => (
            <div key={group.id} className="col-md-6 mb-4">
              <div className="card hover-shadow">
                <div className="card-body">
                  <h5 className="card-title">{group.title}</h5>
                  <p className="card-text">{group.description}</p>
                  <p className="card-text"><small className="text-muted">{group.members} Members</small></p>
                  <a href="#" className="btn btn-primary">Join Group</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Badges & Ranks Placeholder */}
      <div className="my-5 p-4 border rounded text-center reveal delay-1">
        <h2>Your Badges & Ranks</h2>
        <p className="lead">Earn points and badges for your contributions!</p>
        <div className="d-flex justify-content-center">
          <span className="badge bg-warning text-dark me-2">Explorer</span>
          <span className="badge bg-info me-2">Helper</span>
          <span className="badge bg-success">Top Contributor</span>
        </div>
      </div>

      {/* Polls & Surveys */}
      <div className="my-5 reveal delay-2">
        <h2>Polls & Surveys</h2>
        {polls.map((poll: any) => (
          <div key={poll.id} className="card mb-4 hover-shadow">
            <div className="card-body">
              <h5 className="card-title">{poll.title}</h5>
              {poll.options.map((option: any, index: number) => (
                <div className="form-check" key={index}>
                  <input className="form-check-input" type="radio" name={`poll-${poll.id}`} id={`option-${poll.id}-${index}`} />
                  <label className="form-check-label" htmlFor={`option-${poll.id}-${index}`}>
                    {option.text}
                  </label>
                </div>
              ))}
              <button className="btn btn-sm btn-outline-primary mt-2">Vote</button>
              <div className="mt-3 p-2 border rounded text-muted">
                Live Results: {poll.options.map((option: any) => `${option.text} (${option.votes}%)`).join(', ')}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* User Stories */}
      <div className="my-5 reveal delay-2">
        <h2>User Stories</h2>
        {stories.map((story: any) => (
          <div key={story.id} className="card mb-4 hover-shadow">
            <div className="card-body">
              <h5 className="card-title">{story.title}</h5>
              <p className="card-text">By {story.author}</p>
              <p className="card-text">{story.content}</p>
              <a href="#" className="btn btn-outline-info">Read Story</a>
            </div>
          </div>
        ))}
      </div>

      {/* Create a Post Form */}
      <div className="my-5 p-4 border rounded reveal delay-3">
        <h2>Create a New Post</h2>
        <form onSubmit={handleAddPost}>
          <div className="mb-3">
            <label htmlFor="postTitle" className="form-label">Post Title</label>
            <input type="text" className="form-control" id="postTitle" value={newPostTitle} onChange={(e) => setNewPostTitle(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label htmlFor="postContent" className="form-label">Post Content</label>
            <textarea className="form-control" id="postContent" rows={5} value={newPostContent} onChange={(e) => setNewPostContent(e.target.value)} required></textarea>
          </div>
          <button type="submit" className="btn btn-success">Add Post</button>
        </form>
      </div>

      {/* Your Posts */}
      <div className="my-5">
        <h2>Your Posts</h2>
        <ul className="list-group">
          {userPosts.length > 0 ? (
            userPosts.map((post: any) => (
              <li key={post.id} className="list-group-item">
                <h5>{post.title}</h5>
                <p>{post.content}</p>
                <small className="text-muted">Posted on: {new Date(post.timestamp).toLocaleString()}</small>
              </li>
            ))
          ) : (
            <li className="list-group-item text-muted">No posts yet. Create one above!</li>
          )}
        </ul>
      </div>

    </div>
  );
}
