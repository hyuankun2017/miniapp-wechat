import type { UserProfile } from '@/types';
import { mockUser } from '@/data/user';
import { clearCsrfToken, delay, request, saveUser, clearUser, USE_MOCK } from './request';

interface ServerUser {
  id: string;
  loginName: string;
  displayName: string;
  status: string;
}

function toProfile(user: ServerUser): UserProfile {
  return {
    id: user.id,
    loginName: user.loginName,
    displayName: user.displayName,
    roleName: '平台成员',
  };
}

export interface LoginResult {
  user: UserProfile;
}

/**
 * 登录。真实接口：POST /api/v1/auth/login
 * 请求体 { loginName, password }，成功后服务端写入会话 Cookie。
 */
export async function login(loginName: string, password: string): Promise<UserProfile> {
  if (!loginName.trim()) {
    throw new Error('请输入账号');
  }
  if (password.length < 6) {
    throw new Error('密码至少 6 位');
  }

  if (USE_MOCK) {
    await delay(500);
    if (password !== '123456') {
      throw new Error('账号或密码错误（演示密码：123456）');
    }
    const user: UserProfile = { ...mockUser, loginName: loginName.trim(), displayName: loginName.trim() };
    saveUser(user);
    console.info('[Auth] 登录成功（mock）', user.loginName);
    return user;
  }

  const user = toProfile(await request<ServerUser>({
    path: '/api/v1/auth/login',
    method: 'POST',
    data: { loginName: loginName.trim(), password },
  }));
  saveUser(user);
  console.info('[Auth] 登录成功', user.loginName);
  return user;
}

/** 拉取当前登录用户。真实接口：GET /api/v1/auth/me */
export async function fetchProfile(): Promise<UserProfile> {
  if (USE_MOCK) {
    await delay(120);
    return mockUser;
  }
  return toProfile(await request<ServerUser>({ path: '/api/v1/auth/me' }));
}

/** 退出登录。真实接口：POST /api/v1/auth/logout */
export async function logout(): Promise<void> {
  if (!USE_MOCK) {
    try {
      await request<{ success: boolean }>({ path: '/api/v1/auth/logout', method: 'POST' });
    } catch (error) {
      console.error('[Auth] 退出登录接口失败，继续清理本地状态', error);
    }
  }
  clearCsrfToken();
  clearUser();
}
