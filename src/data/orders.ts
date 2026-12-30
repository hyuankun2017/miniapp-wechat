import type { ReleaseOrder, OrderDetail, BuildTaskSummary, TimelineItem } from '@/types';

const rawOrders: ReleaseOrder[] = [
  {
    id: '1001',
    orderNo: 'RO-20261215-0012',
    projectName: '商超会员小程序',
    projectCode: 'MALL-H5',
    platform: 'WECHAT',
    versionName: 'v1.4.0',
    versionCode: '2026121501',
    commitSha: 'e5fd20885e94b437d6155ba744d0e4f44bcd4b79',
    status: 'PENDING_APPROVAL',
    applicant: '陈磊',
    createdAt: '2026-12-15T09:12:00+08:00',
    updatedAt: '2026-12-15T09:12:00+08:00',
    remark: '会员积分改版，补充生日权益入口',
  },
  {
    id: '1002',
    orderNo: 'RO-20261215-0011',
    projectName: '商超会员小程序',
    projectCode: 'MALL-H5',
    platform: 'WECHAT',
    versionName: 'v1.3.9',
    versionCode: '2026121403',
    commitSha: '4ee9305ad534f9afbdfa0610737e5f8118e6a2b1',
    status: 'BUILDING',
    applicant: '林悦',
    createdAt: '2026-12-15T08:40:00+08:00',
    updatedAt: '2026-12-15T08:46:00+08:00',
  },
  {
    id: '1003',
    orderNo: 'RO-20261214-0010',
    projectName: '门店履约台',
    projectCode: 'STORE-APP',
    platform: 'ALIPAY',
    versionName: 'v2.0.1',
    versionCode: '2026121401',
    commitSha: '93c2e6d03acb947f4d20a99a729db52551b937ab',
    status: 'BUILD_SUCCESS',
    applicant: '王敏',
    createdAt: '2026-12-14T17:22:00+08:00',
    updatedAt: '2026-12-14T17:35:00+08:00',
  },
  {
    id: '1004',
    orderNo: 'RO-20261214-0009',
    projectName: '门店履约台',
    projectCode: 'STORE-APP',
    platform: 'ALIPAY',
    versionName: 'v2.0.1',
    versionCode: '2026121401',
    commitSha: 'ad693869c921a2a4d670a8b879c0fffcd04f27ba',
    status: 'BUILD_FAILED',
    applicant: '王敏',
    createdAt: '2026-12-14T15:05:00+08:00',
    updatedAt: '2026-12-14T15:11:00+08:00',
  },
  {
    id: '1005',
    orderNo: 'RO-20261214-0008',
    projectName: '商超会员小程序',
    projectCode: 'MALL-H5',
    platform: 'WECHAT',
    versionName: 'v1.3.8',
    versionCode: '2026121302',
    commitSha: '481810543290d14442eb4f9254d158b07672a7ec',
    status: 'RELEASED',
    applicant: '陈磊',
    createdAt: '2026-12-13T19:30:00+08:00',
    updatedAt: '2026-12-14T10:02:00+08:00',
  },
  {
    id: '1006',
    orderNo: 'RO-20261213-0007',
    projectName: '导购助手',
    projectCode: 'GUIDE-APP',
    platform: 'WECHAT',
    versionName: 'v0.9.3',
    versionCode: '2026121301',
    commitSha: '8ea49c4f3535d6fa8a10ccf4aa12ae03bba32804a936906b73c74b5b171d954d',
    status: 'REJECTED',
    applicant: '赵冉',
    createdAt: '2026-12-13T14:18:00+08:00',
    updatedAt: '2026-12-13T16:40:00+08:00',
    remark: '缺少回归测试记录，驳回补测',
  },
  {
    id: '1007',
    orderNo: 'RO-20261213-0006',
    projectName: '导购助手',
    projectCode: 'GUIDE-APP',
    platform: 'WECHAT',
    versionName: 'v0.9.2',
    versionCode: '2026121205',
    commitSha: 'b2c3d4e5f60718293a4b5c6d7e8f901234567890',
    status: 'RELEASED',
    applicant: '赵冉',
    createdAt: '2026-12-12T20:05:00+08:00',
    updatedAt: '2026-12-13T09:20:00+08:00',
  },
  {
    id: '1008',
    orderNo: 'RO-20261212-0005',
    projectName: '门店履约台',
    projectCode: 'STORE-APP',
    platform: 'ALIPAY',
    versionName: 'v2.0.0',
    versionCode: '2026121202',
    commitSha: 'c1a2b3c4d5e6f708192a3b4c5d6e7f8091827364',
    status: 'RELEASED',
    applicant: '王敏',
    createdAt: '2026-12-12T11:10:00+08:00',
    updatedAt: '2026-12-12T16:48:00+08:00',
  },
  {
    id: '1009',
    orderNo: 'RO-20261212-0004',
    projectName: '商超会员小程序',
    projectCode: 'MALL-H5',
    platform: 'WECHAT',
    versionName: 'v1.3.7',
    versionCode: '2026121104',
    commitSha: 'd4e5f60718293a4b5c6d7e8f9012345678901abc',
    status: 'APPROVED',
    applicant: '林悦',
    createdAt: '2026-12-11T18:02:00+08:00',
    updatedAt: '2026-12-11T18:30:00+08:00',
  },
  {
    id: '1010',
    orderNo: 'RO-20261211-0003',
    projectName: '导购助手',
    projectCode: 'GUIDE-APP',
    platform: 'WECHAT',
    versionName: 'v0.9.1',
    versionCode: '2026121101',
    commitSha: 'f60718293a4b5c6d7e8f9012345678abcdef0123',
    status: 'BUILD_FAILED',
    applicant: '赵冉',
    createdAt: '2026-12-11T10:26:00+08:00',
    updatedAt: '2026-12-11T10:31:00+08:00',
  },
];

export const mockOrders: ReleaseOrder[] = rawOrders;

/** 构建中的发布单进度（0-100），仅用于展示 */
export const mockBuildProgress: Record<string, number> = {
  '1002': 62,
};

const buildTasks: Record<string, BuildTaskSummary> = {
  '1002': {
    id: 'BT-20261215-0021',
    status: 'RUNNING',
    nodeVersion: '22.13.0',
    workerName: 'build-worker-01',
    startedAt: '2026-12-15T08:46:00+08:00',
  },
  '1003': {
    id: 'BT-20261214-0020',
    status: 'SUCCESS',
    nodeVersion: '22.13.0',
    workerName: 'build-worker-01',
    startedAt: '2026-12-14T17:24:00+08:00',
    finishedAt: '2026-12-14T17:35:00+08:00',
    durationSeconds: 660,
  },
  '1004': {
    id: 'BT-20261214-0019',
    status: 'FAILED',
    nodeVersion: '22.13.0',
    workerName: 'build-worker-02',
    startedAt: '2026-12-14T15:06:00+08:00',
    finishedAt: '2026-12-14T15:11:00+08:00',
    durationSeconds: 312,
    failureMessage: 'Git fetch did not complete successfully',
  },
  '1010': {
    id: 'BT-20261211-0015',
    status: 'FAILED',
    nodeVersion: '22.13.0',
    workerName: 'build-worker-02',
    startedAt: '2026-12-11T10:27:00+08:00',
    finishedAt: '2026-12-11T10:31:00+08:00',
    durationSeconds: 248,
    failureMessage: '依赖安装失败：npm ci 返回非零退出码',
  },
};

function buildTimeline(order: ReleaseOrder): TimelineItem[] {
  const base: TimelineItem[] = [
    {
      id: 'submit',
      status: 'done',
      title: '提交发布申请',
      operator: order.applicant,
      time: order.createdAt,
    },
  ];

  if (order.status === 'PENDING_APPROVAL') {
    return [
      ...base,
      { id: 'approve', status: 'active', title: '等待审批', description: '审批通过后才能开始构建' },
    ];
  }

  if (order.status === 'REJECTED') {
    return [
      ...base,
      {
        id: 'approve',
        status: 'failed',
        title: '审批驳回',
        operator: '审批人',
        time: order.updatedAt,
        description: order.remark,
      },
    ];
  }

  base.push({
    id: 'approve',
    status: 'done',
    title: '审批通过',
    operator: '审批人',
    time: order.updatedAt,
  });

  if (order.status === 'APPROVED') {
    return [...base, { id: 'build', status: 'pending', title: '等待开始构建' }];
  }

  if (order.status === 'BUILDING') {
    return [...base, { id: 'build', status: 'active', title: '构建进行中', description: '正在执行 npm run build' }];
  }

  if (order.status === 'BUILD_FAILED') {
    return [
      ...base,
      {
        id: 'build',
        status: 'failed',
        title: '构建失败',
        time: order.updatedAt,
        description: buildTasks[order.id]?.failureMessage,
      },
    ];
  }

  return [
    ...base,
    { id: 'build', status: 'done', title: '构建成功', time: order.updatedAt },
    {
      id: 'release',
      status: order.status === 'RELEASED' ? 'done' : 'active',
      title: order.status === 'RELEASED' ? '已上传发布' : '等待上传发布',
    },
  ];
}

export function mockOrderDetail(orderId: string): OrderDetail | null {
  const order = rawOrders.find((item) => item.id === orderId);
  if (!order) {
    return null;
  }
  return {
    order,
    buildTask: buildTasks[order.id] ?? null,
    timeline: buildTimeline(order),
  };
}
