import React from 'react';
import { View, Text } from '@tarojs/components';
import type { ReleaseOrder } from '@/types';
import { formatDateTime, platformLabel, shortSha } from '@/utils/format';
import StatusTag from '@/components/StatusTag';
import styles from './index.module.scss';

interface OrderCardProps {
  order: ReleaseOrder;
  progress?: number;
  onClick: (order: ReleaseOrder) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, progress, onClick }) => (
  <View className={styles.card} onClick={() => onClick(order)}>
    <View className={styles.header}>
      <Text className={styles.projectName}>{order.projectName}</Text>
      <StatusTag status={order.status} />
    </View>
    <View className={styles.metaRow}>
      <Text className={styles.version}>{order.versionName}</Text>
      <Text className={styles.platform}>{platformLabel(order.platform)}</Text>
    </View>
    {order.status === 'BUILDING' ? (
      <View className={styles.progressBlock}>
        <View className={styles.progressTrack}>
          <View className={styles.progressBar} style={{ width: `${progress ?? 0}%` }} />
        </View>
        <Text className={styles.progressText}>{progress ?? 0}%</Text>
      </View>
    ) : null}
    <View className={styles.footer}>
      <Text className={styles.footerText}>
        {order.applicant} · {shortSha(order.commitSha)}
      </Text>
      <Text className={styles.footerText}>{formatDateTime(order.createdAt)}</Text>
    </View>
  </View>
);

export default OrderCard;
