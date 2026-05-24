import { POST } from '@/app/api/summarize/route';

// Simple mock for NextRequest structure
const createMockRequest = (body) => ({
  json: async () => body,
});

describe('POST /api/summarize API Endpoint', () => {
  it('should successfully generate a summary for valid inputs', async () => {
    const req = createMockRequest({
      url: 'https://techcrunch.com/article-slug',
      vibe: 'genz',
    });

    const response = await POST(req);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.summary).toContain('whole mood');
  });

  it('should reject invalid or malformed URLs with a 400 error status', async () => {
    const req = createMockRequest({
      url: 'not-a-real-url-at-all',
      vibe: 'professional',
    });

    const response = await POST(req);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toContain('valid HTTP or HTTPS');
  });
});