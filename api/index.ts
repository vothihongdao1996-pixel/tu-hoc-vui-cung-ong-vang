import type { Request, Response } from 'express';

let appPromise: Promise<typeof import('../server').default> | null = null;

export default async function handler(req: Request, res: Response) {
  try {
    appPromise ??= import('../server').then((module) => module.default).catch((error) => {
      appPromise = null;
      throw error;
    });
    const app = await appPromise;
    return app(req, res);
  } catch (error) {
    console.error('[API] Could not initialize serverless app:', error);
    if (res.headersSent) return;
    return res.status(500).json({
      error: 'Không thể khởi tạo dịch vụ máy chủ. Hãy kiểm tra cấu hình triển khai và thử lại sau.',
      code: 'API_INITIALIZATION_FAILED',
    });
  }
}
