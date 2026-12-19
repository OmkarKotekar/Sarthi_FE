export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly data: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export class ApiService {
  constructor(
    private readonly baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "/api"
  ) {}

  get<TResponse>(path: string, options: RequestInit = {}): Promise<TResponse> {
    return this.send<TResponse>(path, "GET", undefined, options);
  }

  post<TResponse, TBody = unknown>(
    path: string,
    body?: TBody,
    options: RequestInit = {}
  ): Promise<TResponse> {
    return this.send<TResponse>(path, "POST", body, options);
  }

  put<TResponse, TBody = unknown>(
    path: string,
    body?: TBody,
    options: RequestInit = {}
  ): Promise<TResponse> {
    return this.send<TResponse>(path, "PUT", body, options);
  }

  patch<TResponse, TBody = unknown>(
    path: string,
    body?: TBody,
    options: RequestInit = {}
  ): Promise<TResponse> {
    return this.send<TResponse>(path, "PATCH", body, options);
  }

  delete<TResponse>(path: string, options: RequestInit = {}): Promise<TResponse> {
    return this.send<TResponse>(path, "DELETE", undefined, options);
  }

  private async send<TResponse>(
    path: string,
    method: string,
    body: unknown,
    options: RequestInit
  ): Promise<TResponse> {
    const headers = new Headers(options.headers);
    headers.set("Accept", headers.get("Accept") ?? "application/json");

    const hasJsonBody = body !== undefined;
    const requestBody = hasJsonBody ? JSON.stringify(body) : options.body;

    if (hasJsonBody) {
      headers.set(
        "Content-Type",
        headers.get("Content-Type") ?? "application/json"
      );
    }

    const response = await fetch(this.buildUrl(path), {
      ...options,
      method,
      headers,
      body: requestBody,
    });

    const responseText = response.status === 204 ? "" : await response.text();
    const responseData = this.parseResponse(responseText, response.headers);

    if (!response.ok) {
      throw new ApiError(
        this.getErrorMessage(responseData, response.statusText),
        response.status,
        responseData
      );
    }

    return responseData as TResponse;
  }

  private buildUrl(path: string): string {
    if (/^https?:\/\//i.test(path)) {
      return path;
    }

    const baseUrl = this.baseUrl.replace(/\/+$/, "");
    const relativePath = path.replace(/^\/+/, "");
    return baseUrl ? `${baseUrl}/${relativePath}` : path;
  }

  private parseResponse(text: string, headers: Headers): unknown {
    if (!text) {
      return undefined;
    }

    if (headers.get("content-type")?.includes("json")) {
      try {
        return JSON.parse(text);
      } catch (error) {
        if (error instanceof SyntaxError) {
          return text;
        }
        throw error;
      }
    }

    return text;
  }

  private getErrorMessage(data: unknown, fallback: string): string {
    if (typeof data === "string" && data) {
      return data;
    }

    if (typeof data === "object" && data !== null && "message" in data) {
      const message = data.message;
      if (typeof message === "string" && message) {
        return message;
      }
    }

    return fallback || "API request failed";
  }
}

const apiService = new ApiService();

export default apiService;
