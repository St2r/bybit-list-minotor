import {
  safeParseUpbitListResponse,
  UpbitListResponse,
} from "./types.ts";

export class UpbitClient {
  private client: typeof fetch;
  private baseUrl: string;

  constructor() {
    this.client = fetch;
    this.baseUrl = "https://api-manager.upbit.com";
  }

  /**
   * 获取公告列表
   * @param page 页码
   * @param perPage 每页数量
   * @param category 分类
   * @returns Promise<UpbitListResponse>
   */
  async getAnnouncements(
    page: number,
    perPage: number,
    category: string,
  ): Promise<UpbitListResponse> {
    const url =
      `${this.baseUrl}/api/v1/announcements?os=web&page=${page}&per_page=${perPage}&category=${category}`;

    try {
      const response = await this.client(url, {
        method: "GET",
        headers: {
          "accept-language": "en-US,en;q=0.9,zh-CN;q=0.8,zh;q=0.7",
          "user-agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
        },
      });

      if (!response.ok) {
        throw new Error(`请求失败，状态码: ${response.status}`);
      }

      const data = await response.json();

      // 验证响应数据
      const validatedData = safeParseUpbitListResponse(data);
      if (!validatedData) {
        throw new Error("响应数据格式无效");
      }

      return validatedData;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error(`未知错误: ${error}`);
    }
  }
}
