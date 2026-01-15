import { PostsService } from '../src/posts/posts.service';

describe('PostsService', () => {
  let service: PostsService;

  beforeEach(() => {
    service = new PostsService();
  });

  it('create post', () => {
    const post = service.create({ title: 'Hello', content: 'World' });
    expect(post).toHaveProperty('id');
    expect(post.title).toBe('Hello');
  });

  it('find all posts', () => {
    service.create({ title: 'a', content: 'b' });
    const items = service.findAll();
    expect(items.length).toBe(1);
  });

  it('find one post', () => {
    const created = service.create({ title: 'a', content: 'b' });
    const item = service.findOne(created.id);
    expect(item.title).toBe('a');
  });

  it('delete post', () => {
    const created = service.create({ title: 'a', content: 'b' });
    service.delete(created.id);
    expect(service.findAll().length).toBe(0);
  });
});
