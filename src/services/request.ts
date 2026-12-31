import Taro from '@tarojs/taro';
import type { UserProfile } from '@/types';

/** 服务端地址：小程序正式环境需要 HTTPS 并在后台配置 request 合法域名 */
export const API_BASE_URL = 'http://47.113.204.30:8080';

/**
 * 是否使用本地模拟数据。
 * 后端已提供发布单列表、详情、待办与审批接口，默认使用真实接口。
 */
export const USE_MOCK = false;

export const STORAGE_USER_KEY = 'release_user';
export const STORAGE_CSRF_KEY = 'release_csrf';

export interface RequestOptions {
  path: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  data?: Record<string, unknown>;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

interface ApiEnvelope<T> {
  requestId: string;
  data: T;
}

let csrfToken = '';
let csrfPending: Promise<string> | null = null;

/** 服务端统一使用 ApiResponse 包裹，这里剥离 requestId 后返回业务数据。 */
function unwrap<T>(body: unknown): T {
  if (body && typeof body === 'object' && 'data' in body) {
    return (body as ApiEnvelope<T>).data;
  }
  return body as T;
}

function handleUnauthorized(): void {
  csrfToken = '';
  Taro.removeStorageSync(STORAGE_USER_KEY);
  Taro.reLaunch({ url: '/pages/login/index' });
}

export function clearCsrfToken(): void {
  csrfToken = '';
}

/** 获取 CSRF Token（Cookie + Header 双提交），写操作前必须调用。 */
export async function ensureCsrfToken(): Promise<string> {
  if (csrfToken) {
    return csrfToken;
  }
  if (!csrfPending) {
    csrfPending = requestRaw<{ token: string }>({ path: '/api/v1/auth/csrf' })
      .then((response) => {
        csrfToken = response.token;
        return response.token;
      })
      .finally(() => {
        csrfPending = null;
      });
  }
  return csrfPending;
}

async function requestRaw<T>(options: RequestOptions): Promise<T> {
  const { path, method = 'GET', data } = options;
  const header: Record<string, string> = { 'Content-Type': 'application/json' };
  if (method !== 'GET' && csrfToken) {
    header['X-XSRF-TOKEN'] = csrfToken;
  }
  try {
    const response = await Taro.request({
      url: `${API_BASE_URL}${path}`,
      method,
      data,
      withCredentials: true,
      header,
    });
    if (response.statusCode === 401) {
      console.warn('[Request] 未登录或登录已过期', path);
      handleUnauthorized();
      throw new ApiError('登录已过期，请重新登录', 401);
    }
    if (response.statusCode < 200 || response.statusCode >= 300) {
      const message = (response.data as { message?: string } | undefined)?.message || '请求失败';
      console.error('[Request] 接口返回异常', path, response.statusCode, response.data);
      throw new ApiError(message, response.statusCode);
    }
    return unwrap<T>(response.data);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    console.error('[Request] 网络请求失败', path, error);
    throw new ApiError('网络异常，请稍后重试');
  }
}

export async function request<T>(options: RequestOptions): Promise<T> {
  const method = options.method ?? 'GET';
  if (method !== 'GET') {
    await ensureCsrfToken();
  }
  return requestRaw<T>(options);
}

/** 模拟网络延迟，让加载态在预览中可见 */
export function delay(ms = 320): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function saveUser(user: UserProfile): void {
  Taro.setStorageSync(STORAGE_USER_KEY, user);
}

export function loadUser(): UserProfile | null {
  const cached = Taro.getStorageSync<UserProfile | ''>(STORAGE_USER_KEY);
  return cached ? cached : null;
}

export function clearUser(): void {
  Taro.removeStorageSync(STORAGE_USER_KEY);
  Taro.removeStorageSync(STORAGE_CSRF_KEY);
}
