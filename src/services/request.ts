import Taro from '@tarojs/taro';
import type { UserProfile } from '@/types';

/** 服务端地址：小程序正式环境需要 HTTPS 并在后台配置 request 合法域名 */
export const API_BASE_URL = 'http://47.113.204.30:8080';

/**
 * 是否使用本地模拟数据。
 * 当前版本后端缺少发布单列表与审批接口，默认走 mock；
 * 等接口就绪后把该开关置为 false，并把下方各 service 的真实请求分支启用即可。
 */
export const USE_MOCK = true;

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

function readCookie(name: string): string {
  // 微信小程序会自动维护 Cookie，CSRF Token 由 /api/v1/auth/csrf 下发的响应体携带
  return Taro.getStorageSync<string>(`${STORAGE_CSRF_KEY}_${name}`) || '';
}

function handleUnauthorized(): void {
  Taro.removeStorageSync(STORAGE_USER_KEY);
  Taro.reLaunch({ url: '/pages/login/index' });
}

export async function request<T>(options: RequestOptions): Promise<T> {
  const { path, method = 'GET', data } = options;
  const csrfToken = readCookie('token');
  try {
    const response = await Taro.request({
      url: `${API_BASE_URL}${path}`,
      method,
      data,
      withCredentials: true,
      header: {
        'Content-Type': 'application/json',
        ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {}),
      },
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
    return response.data as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    console.error('[Request] 网络请求失败', path, error);
    throw new ApiError('网络异常，请稍后重试');
  }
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
