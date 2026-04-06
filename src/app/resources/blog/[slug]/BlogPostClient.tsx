"use client";

import { BlogPost } from "@/data/blog";
import { motion } from "framer-motion";

interface BlogPostClientProps {
  post: BlogPost;
}

export default function BlogPostClient({ post }: BlogPostClientProps) {
  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{post.title}</h1>
        <div className="mt-4 flex gap-4 text-sm text-gray-500">
          <span>{post.author}</span>
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </div>
      </header>
      <div className="prose prose-invert max-w-none whitespace-pre-wrap">
        {post.content}
      </div>
    </motion.article>
  );
}