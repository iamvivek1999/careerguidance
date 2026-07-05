'use client';

import useSWR from 'swr';
import Link from 'next/link';
import { getResources } from '../../../lib/api'; // Import from lib/api.ts

export default function ResourcesLearningPage() {
  const { data: resources, error } = useSWR('all-resources', getResources);

  if (error) return <div>Failed to load resources.</div>;
  if (!resources) return <div>Loading resources...</div>;

  const articles = resources.filter((item: any) => item.type === 'article');
  const videos = resources.filter((item: any) => item.type === 'video');
  const podcasts = resources.filter((item: any) => item.type === 'podcast');
  const ebooks = resources.filter((item: any) => item.type === 'ebook');
  const news = resources.filter((item: any) => item.type === 'news');

  return (
    <div>
      <h1 className="text-center mb-4">Resources & Learning</h1>

      {/* Articles */}
      <div className="my-5">
        <h2>Articles</h2>
        <div className="list-group">
          {articles.map((article: any) => (
            <Link key={article.id} href={article.url} className="list-group-item list-group-item-action">
              <h5 className="mb-1">{article.title}</h5>
              <small>{article.category}</small>
            </Link>
          ))}
        </div>
      </div>

      {/* Videos */}
      <div className="my-5">
        <h2>Videos</h2>
        <div className="row">
          {videos.map((video: any) => (
            <div key={video.id} className="col-md-6 mb-4">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{video.title}</h5>
                  <p className="card-text">{video.content}</p>
                  <Link href={video.url} className="btn btn-primary">Watch Now</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Podcasts */}
      <div className="my-5">
        <h2>Podcasts</h2>
        <ul className="list-group">
          {podcasts.map((podcast: any) => (
            <li key={podcast.id} className="list-group-item">
              <Link href={podcast.url}>{podcast.title}</Link> - {podcast.content}
            </li>
          ))}
        </ul>
      </div>

      {/* E-books & PDFs */}
      <div className="my-5">
        <h2>E-books & PDFs</h2>
        <ul className="list-group">
          {ebooks.map((ebook: any) => (
            <li key={ebook.id} className="list-group-item">
              <Link href={ebook.url}>{ebook.title}</Link> ({ebook.category})
            </li>
          ))}
        </ul>
      </div>

      {/* News Section */}
      <div className="my-5">
        <h2>News</h2>
        <ul className="list-group">
          {news.map((newsItem: any) => (
            <li key={newsItem.id} className="list-group-item">
              <Link href={newsItem.url}>{newsItem.title}</Link> ({newsItem.category})
            </li>
          ))}
        </ul>
      </div>

    {/* Affiliate Program Section Placeholder */}
      <div className="my-5 p-4 border rounded text-center">
        <h2>Affiliate Programs</h2>
        <p className="lead">Discover recommended online courses and colleges through our affiliate partners.</p>
        {/* Backend Note: This section would dynamically load affiliate links and content from a backend or CMS, potentially tracking clicks and conversions. */}
        <a href="#" className="btn btn-success mt-3">Explore Partner Programs</a>
      </div>
    </div>
  );
}