import React, { useCallback, useState } from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro, { useRouter, usePullDownRefresh } from '@tarojs/taro';
import type { OrderDetail } from '@/types';
import { approveOrder, fetchOrderDetail, rejectOrder } from '@/services/orders';
import { mockBuildProgress } from '@/data/orders';
import { formatDuration, formatFullDateTime, platformLabel, shortSha } from '@/utils/format';
import StatusTag from '@/components/StatusTag';
import Timeline from '@/components/Timeline';
import EmptyState from '@/components/EmptyState';
import styles from './index.module.scss';

const BUILD_STATUS_TEXT: Record<string, string> = {
  QUEUED: '排队中',
  RUNNING: '执行中',
  SUCCESS: '成功',
  FAILED: '失败',
  CANCELLED: '已取消',
};

const OrderDetailPage: React.FC = () => {
  const router = useRouter();
  const orderId = router.params.id || '';
  const [detail, setDetail] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState(false);

  const load = useCallback(async () => {
    if (!orderId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const data = await fetchOrderDetail(orderId);
      setDetail(data);
      console.info('[OrderDetail] 加载详情成功', orderId);
    } catch (error) {
      console.error('[OrderDetail] 加载详情失败', error);
      Taro.showToast({ title: '加载失败，请下拉重试', icon: 'none' });
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  usePullDownRefresh(async () => {
    await load();
    Taro.stopPullDownRefresh();
  });

  React.useEffect(() => {
    void load();
  }, [load]);

  const handleApprove = async () => {
    if (!detail || acting) {
      return;
    }
    const confirm = await Taro.showModal({
      title: '审批通过',
      content: `确认通过 ${detail.order.versionName} 的发布申请？通过后将进入构建环节。`,
      confirmText: '通过',
    });
    if (!confirm.confirm) {
      return;
    }
    setActing(true);
    try {
      await approveOrder(detail.order.id);
      Taro.showToast({ title: '已通过', icon: 'success' });
      await load();
    } catch (error) {
      console.error('[OrderDetail] 审批通过失败', error);
      Taro.showToast({ title: '操作失败，请重试', icon: 'none' });
    } finally {
      setActing(false);
    }
  };

  const handleReject = async () => {
    if (!detail || acting) {
      return;
    }
    const result = await Taro.showModal({
      title: '审批驳回',
      editable: true,
      placeholderText: '请填写驳回原因（必填）',
      confirmText: '驳回',
      confirmColor: '#f53f3f',
    });
    if (!result.confirm) {
      return;
    }
    const reason = ((result as { content?: string }).content || '').trim();
    if (!reason) {
      Taro.showToast({ title: '请填写驳回原因', icon: 'none' });
      return;
    }
    setActing(true);
    try {
      await rejectOrder(detail.order.id, reason);
      Taro.showToast({ title: '已驳回', icon: 'success' });
      await load();
    } catch (error) {
      console.error('[OrderDetail] 审批驳回失败', error);
      Taro.showToast({ title: '操作失败，请重试', icon: 'none' });
    } finally {
      setActing(false);
    }
  };

  if (loading && !detail) {
    return (
      <View className={styles.loadingPage}>
        <Text className={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  if (!detail) {
    return (
      <View className={styles.loadingPage}>
        <EmptyState title="发布单不存在" description="请返回列表重新选择" />
      </View>
    );
  }

  const { order, buildTask, timeline } = detail;
  const progress = mockBuildProgress[order.id] ?? (order.status === 'BUILD_SUCCESS' || order.status === 'RELEASED' ? 100 : 0);
  const canApprove = order.status === 'PENDING_APPROVAL';

  return (
    <View className={styles.page}>
      <View className={styles.hero}>
        <View className={styles.heroTop}>
          <Text className={styles.heroVersion}>{order.versionName}</Text>
          <StatusTag status={order.status} />
        </View>
        <Text className={styles.heroTitle}>{order.projectName}</Text>
        <Text className={styles.heroOrderNo}>{order.orderNo}</Text>
        {order.status === 'BUILDING' ? (
          <View className={styles.progressBlock}>
            <View className={styles.progressTrack}>
              <View className={styles.progressBar} style={{ width: `${progress}%` }} />
            </View>
            <Text className={styles.progressText}>{progress}%</Text>
          </View>
        ) : null}
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>基本信息</Text>
        <View className={styles.row}>
          <Text className={styles.rowLabel}>所属项目</Text>
          <Text className={styles.rowValue}>
            {order.projectName}（{order.projectCode}）
          </Text>
        </View>
        <View className={styles.row}>
          <Text className={styles.rowLabel}>发布平台</Text>
          <Text className={styles.rowValue}>{platformLabel(order.platform)}</Text>
        </View>
        <View className={styles.row}>
          <Text className={styles.rowLabel}>Commit</Text>
          <Text className={styles.rowValue}>{shortSha(order.commitSha)}</Text>
        </View>
        <View className={styles.row}>
          <Text className={styles.rowLabel}>申请人</Text>
          <Text className={styles.rowValue}>{order.applicant}</Text>
        </View>
        <View className={styles.row}>
          <Text className={styles.rowLabel}>提交时间</Text>
          <Text className={styles.rowValue}>{formatFullDateTime(order.createdAt)}</Text>
        </View>
        {order.remark ? (
          <View className={styles.row}>
            <Text className={styles.rowLabel}>备注</Text>
            <Text className={styles.rowValue}>{order.remark}</Text>
          </View>
        ) : null}
      </View>

      {buildTask ? (
        <View className={styles.card}>
          <View className={styles.cardHeader}>
            <Text className={styles.cardTitle}>构建任务</Text>
            <Text className={styles.cardBadge}>{BUILD_STATUS_TEXT[buildTask.status] || buildTask.status}</Text>
          </View>
          <View className={styles.row}>
            <Text className={styles.rowLabel}>任务编号</Text>
            <Text className={styles.rowValue}>{buildTask.id}</Text>
          </View>
          <View className={styles.row}>
            <Text className={styles.rowLabel}>执行节点</Text>
            <Text className={styles.rowValue}>
              {buildTask.workerName} · Node {buildTask.nodeVersion}
            </Text>
          </View>
          <View className={styles.row}>
            <Text className={styles.rowLabel}>耗时</Text>
            <Text className={styles.rowValue}>{formatDuration(buildTask.durationSeconds)}</Text>
          </View>
          {buildTask.failureMessage ? (
            <View className={styles.failureBox}>
              <Text className={styles.failureText}>{buildTask.failureMessage}</Text>
            </View>
          ) : null}
        </View>
      ) : null}

      <View className={styles.card}>
        <Text className={styles.cardTitle}>进度</Text>
        <Timeline items={timeline} />
      </View>

      {canApprove ? (
        <View className={styles.actionBar}>
          <Button className={styles.rejectButton} disabled={acting} onClick={handleReject}>
            <Text className={styles.rejectText}>驳回</Text>
          </Button>
          <Button className={styles.approveButton} loading={acting} disabled={acting} onClick={handleApprove}>
            <Text className={styles.approveText}>同意发布</Text>
          </Button>
        </View>
      ) : null}
    </View>
  );
};

export default OrderDetailPage;
