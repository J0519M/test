import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from "./dto/create-dto.post";

export interface Post {
  id: number;
  title: string;
  content: string;
}

@Injectable()
export class PostsService {
  private posts: Post[] = [];
  private id = 1;

  findAll(): Post[] {
    return this.posts;
  }

  findOne(id: number): Post {
    const post = this.posts.find((p) => p.id === id);
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  create(dto: CreatePostDto): Post {
    const newPost: Post = { id: this.id++, ...dto };
    this.posts.push(newPost);
    return newPost;
  }

  delete(id: number): Post {
    const index = this.posts.findIndex((p) => p.id === id);
    if (index === -1) throw new NotFoundException('Post not found');
    return this.posts.splice(index, 1)[0];
  }
}
