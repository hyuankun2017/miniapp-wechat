import type { OrderDetail, OrderStatus, Platform, ReleaseOrder, TodoItem, TodoType } from '@/types';
import { request } from './request';

interface ServerOrder {
  id: string;
  projectId: string;
  projectName: string | null;
  platform: Platform;
  appId: string | null;
  appName: string | null;
  versionNo: string | null;
  commitSha: string | null;
  stage: string;
  orderStatus: OrderStatus;
  applicantName: string | null;
  currentUploadVersion: string | null;
  currentOnlineVersion: string | null;
  blockerReason: string | null;
  createdAt: string;
  updatedAt: string;
}

interface ServerOrderDetail {
  order: ServerOrder;
  buildTask: OrderDetail['buildTask'];
  timeline: OrderDetail['timeline'];
}

interface ServerTodo {
  id: string;
  orderId: string;
  projectId: string;
  type: TodoType;
  title: string;
  projectName: string | null;
  versionName: string | null;
  applicantName: string | null;
  submittedAt: string;
}

function toReleaseOrder(order: ServerOrder): ReleaseOrder {
  return {
    id: order.id,
    orderNo: `#${order.id}`,
    projectName: order.projectName ?? '未命名项目',
    projectCode: order.projectId,
    platform: order.platform,
    versionName: order.versionNo ?? '—',
    versionCode: order.currentUploadVersion ?? '',
    commitSha: order.commitSha ?? '',
    status: order.orderStatus,
    applicant: order.applicantName ?? '—',
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    remark: order.blockerReason ?? undefined,
  };
}

/** 发布单列表：GET /api/v1/release-orders */
export async function fetchOrders(): Promise<ReleaseOrder[]> {
  const rows = await request<ServerOrder[]>({ path: '/api/v1/release-orders' });
  return rows.map(toReleaseOrder);
}

/** 发布单详情：GET /api/v1/release-orders/{orderId} */
export async function fetchOrderDetail(orderId: string): Promise<OrderDetail> {
  const detail = await request<ServerOrderDetail>({ path: `/api/v1/release-orders/${orderId}` });
  return {
    order: toReleaseOrder(detail.order),
    buildTask: detail.buildTask ?? null,
    timeline: detail.timeline ?? [],
  };
}

/** 待办列表：GET /api/v1/approvals/todos */
export async function fetchTodos(): Promise<TodoItem[]> {
  const rows = await request<ServerTodo[]>({ path: '/api/v1/approvals/todos' });
  return rows.map((todo) => ({
    id: todo.id,
    orderId: todo.orderId,
    type: todo.type,
    title: todo.title,
    projectName: todo.projectName ?? '—',
    versionName: todo.versionName ?? '—',
    applicant: todo.applicantName ?? '—',
    submittedAt: todo.submittedAt,
  }));
}

/** 审批通过：POST /api/v1/release-orders/{orderId}/actions/approve */
export async function approveOrder(orderId: string): Promise<void> {
  await request({ path: `/api/v1/release-orders/${orderId}/actions/approve`, method: 'POST' });
}

/** 审批驳回：POST /api/v1/release-orders/{orderId}/actions/reject */
export async function rejectOrder(orderId: string, reason: string): Promise<void> {
  await request({
    path: `/api/v1/release-orders/${orderId}/actions/reject`,
    method: 'POST',
    data: { reason },
  });
}
