import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import type { OrderStatus } from '@/types';
import styles from './index.module.scss';

interface StatusTagProps {
  status: OrderStatus;
}

const STATUS_TEXT: Record<OrderStatus, string> = {
  PENDING_APPROVAL: '待审批',
  APPROVED: '已通过',
  BUILDING: '构建中',
  BUILD_SUCCESS: '构建成功',
  BUILD_FAILED: '构建失败',
  REJECTED: '已驳回',
  RELEASED: '已发布',
};

const STATUS_STYLE: Record<OrderStatus, string> = {
  PENDING_APPROVAL: styles.warning,
  APPROVED: styles.primary,
  BUILDING: styles.primary,
  BUILD_SUCCESS: styles.success,
  BUILD_FAILED: styles.error,
  REJECTED: styles.error,
  RELEASED: styles.success,
};

const StatusTag: React.FC<StatusTagProps> = ({ status }) => (
  <View className={classnames(styles.tag, STATUS_STYLE[status])}>
    <Text className={styles.text}>{STATUS_TEXT[status]}</Text>
  </View>
);

export default StatusTag;
