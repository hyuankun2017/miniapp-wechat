import type { TodoItem } from '@/types';

export const mockTodos: TodoItem[] = [
  {
    id: 'T-2001',
    orderId: '1001',
    type: 'APPROVAL',
    title: '发布审批：v1.4.0 会员积分改版',
    projectName: '商超会员小程序',
    versionName: 'v1.4.0',
    applicant: '陈磊',
    submittedAt: '2026-12-15T09:12:00+08:00',
  },
  {
    id: 'T-2002',
    orderId: '1004',
    type: 'BUILD_FAILED',
    title: '构建失败待处理：Git fetch 未完成',
    projectName: '门店履约台',
    versionName: 'v2.0.1',
    applicant: '王敏',
    submittedAt: '2026-12-14T15:11:00+08:00',
  },
  {
    id: 'T-2003',
    orderId: '1010',
    type: 'BUILD_FAILED',
    title: '构建失败待处理：依赖安装失败',
    projectName: '导购助手',
    versionName: 'v0.9.1',
    applicant: '赵冉',
    submittedAt: '2026-12-11T10:31:00+08:00',
  },
  {
    id: 'T-2004',
    orderId: '1003',
    type: 'RECONCILIATION',
    title: '产物核对：构建成功待确认上传',
    projectName: '门店履约台',
    versionName: 'v2.0.1',
    applicant: '王敏',
    submittedAt: '2026-12-14T17:35:00+08:00',
  },
];
