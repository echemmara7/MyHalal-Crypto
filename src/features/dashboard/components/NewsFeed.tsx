"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  source: string;
  imageUrl: string;
  url: string;
}

interface NewsFeedProps {
  news: NewsItem[];
}

export function NewsFeed({ news }: NewsFeedProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="p-6 pb-3">
        <h3 className="text-lg font-medium">Shariah Finance News</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Latest updates from the Islamic finance world</p>
      </div>
      
      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {news.map((item) => (
          <div key={item.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
            <div className="flex gap-4">
              <div className="flex-shrink-0 hidden sm:block">
                <div className="h-16 w-16 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <Image src={item.imageUrl} alt={item.title} width={64} height={64} className="object-cover h-full w-full" />
                </div>
              </div>
              <div className="flex-1">
                <Link href={item.url} target="_blank" rel="noopener noreferrer" className="hover:text-green-600 dark:hover:text-green-400">
                  <h4 className="font-medium mb-1">{item.title}</h4>
                </Link>
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-2">{item.summary}</p>
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                  <span>{item.source}</span>
                  <span className="mx-2">•</span>
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-gray-100 dark:border-gray-700 text-center">
        <Link href="/news" className="text-sm text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300">
          View All News
        </Link>
      </div>
    </div>
  );
}