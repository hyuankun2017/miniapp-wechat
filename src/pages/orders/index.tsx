import React, { useCallback, useMemo, useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro';
import classnames from 'classnames';
import type { OrderStatus, ReleaseOrder } from '@/types';
import { fetchOrders } from '@/services/orders';
import { mockBuildProgress } from '@/data/orders';
import OrderCard from '@/components/OrderCard';
import EmptyState from '@/components/EmptyState';
import styles from './index.module.scss';

type FilterKey = 'all' | 'ongoing' | 'done' | 'failed';

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: '全部' },
  { key: 'ongoing', label: '进行中' },
  { key: 'done', label: '已完成' },
  { key: 'failed', label: '异常' },
];

const ONGOING_STATUS: OrderStatus[] = ['PENDING_APPROVAL', 'APPROVED', 'BUILDING'];
const DONE_STATUS: OrderStatus[] = ['BUILD_SUCCESS', 'RELEASED'];
const FAILED_STATUS: OrderStatus[] = ['BUILD_FAILED', 'REJECTED'];

function matchFilter(order: ReleaseOrder, filter: FilterKey): boolean {
  if (filter === 'ongoing') {
    return ONGOING_STATUS.includes(order.status);
  }
  if (filter === 'done') {
    return DONE_STATUS.includes(order.status);
  }
  if (filter === 'failed') {
    return FAILED_STATUS.includes(order.status);
  }
  return true;
}

const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<ReleaseOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterKey>('all');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchOrders();
      setOrders(data);
      console.info('[Orders] 加载发布单成功', data.length);
    } catch (error) {
      console.error('[Orders] 加载发布单失败', error);
      Taro.showToast({ title: '加载失败，请下拉重试', icon: 'none' });
    } finally {
      setLoading(false);
    }
  }, []);

  useDidShow(() => {
    void load();
  });

  usePullDownRefresh(async () => {
    await load();
    Taro.stopPullDownRefresh();
  });

  const visibleOrders = useMemo(
    () => orders.filter((order) => matchFilter(order, filter)),
    [orders, filter],
  );

  const ongoingCount = useMemo(
    () => orders.filter((order) => ONGOING_STATUS.includes(order.status)).length,
    [orders],
  );

  const handleOpen = (order: ReleaseOrder) => {
    Taro.navigateTo({ url: `/pages/order-detail/index?id=${order.id}` });
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.headerTitle}>发布单</Text>
        <Text className={styles.headerSubtitle}>跟进每一次构建与发布</Text>
        <View className={styles.statRow}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{orders.length}</Text>
            <Text className={styles.statLabel}>全部</Text>
          </View>
          <View className={styles.statDivider} />
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{ongoingCount}</Text>
            <Text className={styles.statLabel}>进行中</Text>
          </View>
          <View className={styles.statDivider} />
          <View className={styles.statItem}>
            <Text className={styles.statValue}>
              {orders.filter((order) => order.status === 'BUILD_FAILED').length}
            </Text>
            <Text className={styles.statLabel}>构建失败</Text>
          </View>
        </View>
      </View>

      <View className={styles.filterBar}>
        {FILTERS.map((item) => (
          <View
            key={item.key}
            className={classnames(styles.filterItem, filter === item.key && styles.filterItemActive)}
            onClick={() => setFilter(item.key)}
          >
            <Text
              className={classnames(styles.filterText, filter === item.key && styles.filterTextActive)}
            >
              {item.label}
            </Text>
          </View>
        ))}
      </View>

      <View className={styles.list}>
        {loading && orders.length === 0 ? (
          <View className={styles.loading}>
            <Text className={styles.loadingText}>加载中...</Text>
          </View>
        ) : null}

        {!loading && visibleOrders.length === 0 ? (
          <EmptyState
            title="暂无发布单"
            description="当前筛选条件下没有数据，换个条件试试"
            actionText="查看全部"
            onAction={() => setFilter('all')}
          />
        ) : null}

        {visibleOrders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            progress={mockBuildProgress[order.id]}
            onClick={handleOpen}
          />
        ))}
      </View>
    </View>
  );
};

export default OrdersPage;
