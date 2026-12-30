import type { UserProfile } from '@/types';

/** 演示账号信息，接入真实接口后由 /api/v1/auth/me 返回 */
export const mockUser: UserProfile = {
  id: '9001',
  loginName: 'admin',
  displayName: '管理员',
  roleName: '平台管理员',
};
