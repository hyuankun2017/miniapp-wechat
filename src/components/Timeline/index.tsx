import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import type { TimelineItem } from '@/types';
import { formatDateTime } from '@/utils/format';
import styles from './index.module.scss';

interface TimelineProps {
  items: TimelineItem[];
}

const DOT_STYLE: Record<TimelineItem['status'], string> = {
  done: styles.dotDone,
  active: styles.dotActive,
  pending: styles.dotPending,
  failed: styles.dotFailed,
};

const Timeline: React.FC<TimelineProps> = ({ items }) => (
  <View className={styles.timeline}>
    {items.map((item, index) => (
      <View className={styles.item} key={item.id}>
        <View className={styles.rail}>
          <View className={classnames(styles.dot, DOT_STYLE[item.status])} />
          {index < items.length - 1 ? <View className={styles.line} /> : null}
        </View>
        <View className={styles.content}>
          <Text
            className={classnames(
              styles.title,
              item.status === 'pending' && styles.titlePending,
              item.status === 'failed' && styles.titleFailed,
            )}
          >
            {item.title}
          </Text>
          {item.description ? <Text className={styles.description}>{item.description}</Text> : null}
          {item.operator || item.time ? (
            <Text className={styles.meta}>
              {[item.operator, formatDateTime(item.time)].filter(Boolean).join(' · ')}
            </Text>
          ) : null}
        </View>
      </View>
    ))}
  </View>
);

export default Timeline;
