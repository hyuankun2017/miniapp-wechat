/** 发布单状态 */
export type OrderStatus =
  | 'PENDING_APPROVAL'
  | 'APPROVED'
  | 'BUILDING'
  | 'BUILD_SUCCESS'
  | 'BUILD_FAILED'
  | 'REJECTED'
  | 'RELEASED';

/** 发布时间线节点状态 */
export type TimelineStatus = 'done' | 'active' | 'pending' | 'failed';

export type Platform = 'WECHAT' | 'ALIPAY';

export interface ReleaseOrder {
  id: string;
  orderNo: string;
  projectName: string;
  projectCode: string;
  platform: Platform;
  versionName: string;
  versionCode: string;
  commitSha: string;
  status: OrderStatus;
  applicant: string;
  createdAt: string;
  updatedAt: string;
  remark?: string;
}

export interface BuildTaskSummary {
  id: string;
  status: 'QUEUED' | 'RUNNING' | 'SUCCESS' | 'FAILED' | 'CANCELLED';
  nodeVersion: string;
  workerName: string;
  startedAt?: string;
  finishedAt?: string;
  durationSeconds?: number;
  failureMessage?: string;
}

export interface TimelineItem {
  id: string;
  status: TimelineStatus;
  title: string;
  operator?: string;
  time?: string;
  description?: string;
}

export interface OrderDetail {
  order: ReleaseOrder;
  buildTask: BuildTaskSummary | null;
  timeline: TimelineItem[];
}

export type TodoType = 'APPROVAL' | 'BUILD_FAILED' | 'RECONCILIATION' | 'AUDIT_RESULT' | 'RELEASE_APPROVAL';

export interface TodoItem {
  id: string;
  orderId: string;
  type: TodoType;
  title: string;
  projectName: string;
  versionName: string;
  applicant: string;
  submittedAt: string;
}

export interface UserProfile {
  id: string;
  loginName: string;
  displayName: string;
  roleName: string;
}
