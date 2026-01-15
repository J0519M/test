import {
  Controller,
  Get,
  Param,
  Post as HttpPost,
  Body,
  Delete,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import type { Post } from './posts.service';
import { CreatePostDto } from "./dto/create-dto.post";

@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) {}

  @Get()
  findAll(): Post[] {
    return this.postsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Post {
    return this.postsService.findOne(Number(id));
  }

  @HttpPost()
  create(@Body() dto: CreatePostDto): Post {
    return this.postsService.create(dto);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Post {
    return this.postsService.delete(Number(id));
  }
}
