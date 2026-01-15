import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Posts E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('POST /posts', () => {
    return request(app.getHttpServer())
      .post('/posts')
      .send({ title: 'Test', content: 'E2E' })
      .expect(201)
      .expect((res) => {
        expect(res.body.title).toBe('Test');
      });
  });

  it('GET /posts', () => {
    return request(app.getHttpServer()).get('/posts').expect(200);
  });

  afterAll(async () => {
    await app.close();
  });
});
