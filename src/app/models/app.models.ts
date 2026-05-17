// src/app/models/app.models.ts

interface User {
  id: string;
  username: string;
}

interface PostBase {
  title: string;
  content: string;
  authorId: string;
}

interface PostRequest extends PostBase {
}

interface Post extends PostBase {
  id: number;
  likes: string[];
}

export type {User, PostRequest, Post}