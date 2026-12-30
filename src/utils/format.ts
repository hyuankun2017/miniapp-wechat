import dayjs from 'dayjs';

/** 格式化为「MM-DD HH:mm」，用于列表展示 */
export function formatDateTime(value?: string): string {
  if (!value) {
    return '-';
  }
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.format('MM-DD HH:mm') : '-';
}

/** 格式化为「YYYY-MM-DD HH:mm」，用于详情展示 */
export function formatFullDateTime(value?: string): string {
  if (!value) {
    return '-';
  }
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.format('YYYY-MM-DD HH:mm') : '-';
}

/** 取 commit 短码 */
export function shortSha(sha?: string): string {
  return sha ? sha.slice(0, 8) : '-';
}

/** 秒数转「x 分 y 秒」 */
export function formatDuration(seconds?: number): string {
  if (!seconds || seconds < 0) {
    return '-';
  }
  if (seconds < 60) {
    return `${seconds} 秒`;
  }
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return rest ? `${minutes} 分 ${rest} 秒` : `${minutes} 分`;
}

/** 平台展示名 */
export function platformLabel(platform: string): string {
  if (platform === 'WECHAT') {
    return '微信小程序';
  }
  if (platform === 'ALIPAY') {
    return '支付宝小程序';
  }
  return platform;
}
