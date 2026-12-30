import type { OrderDetail, ReleaseOrder, TodoItem } from '@/types';
import { mockOrders, mockOrderDetail } from '@/data/orders';
import { mockTodos } from '@/data/todos';
import { delay, request, USE_MOCK } from './request';

/** 发布单列表。真实接口：GET /api/v1/projects/{projectId}/release-orders */
export async function fetchOrders(): Promise<ReleaseOrder[]> {
  if (USE_MOCK) {
    await delay();
    return mockOrders;
  }
  return request<ReleaseOrder[]>({ path: '/api/v1/release-orders' });
}

/** 发布单详情。真实接口：GET /api/v1/projects/{projectId}/release-orders/{orderId} */
export async function fetchOrderDetail(orderId: string): Promise<OrderDetail> {
  if (USE_MOCK) {
    await delay(260);
    const detail = mockOrderDetail(orderId);
    if (!detail) {
      throw new Error('发布单不存在');
    }
    return detail;
  }
  return request<OrderDetail>({ path: `/api/v1/release-orders/${orderId}` });
}

/** 待办列表。真实接口规划中：GET /api/v1/approvals/todos */
export async function fetchTodos(): Promise<TodoItem[]> {
  if (USE_MOCK) {
    await delay();
    return mockTodos;
  }
  return request<TodoItem[]>({ path: '/api/v1/approvals/todos' });
}

/** 审批通过。真实接口规划中：POST /api/v1/release-orders/{orderId}/actions/approve */
export async function approveOrder(orderId: string): Promise<void> {
  if (USE_MOCK) {
    await delay(300);
    console.info('[Order] 审批通过（mock）', orderId);
    return;
  }
  await request({ path: `/api/v1/release-orders/${orderId}/actions/approve`, method: 'POST' });
}

/** 审批驳回。真实接口规划中：POST /api/v1/release-orders/{orderId}/actions/reject */
export async function rejectOrder(orderId: string, reason: string): Promise<void> {
  if (USE_MOCK) {
    await delay(300);
    console.info('[Order] 审批驳回（mock）', orderId, reason);
    return;
  }
  await request({
    path: `/api/v1/release-orders/${orderId}/actions/reject`,
    method: 'POST',
    data: { reason },
  });
}
