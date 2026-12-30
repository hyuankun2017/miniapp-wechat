import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import styles from './index.module.scss';

interface EmptyStateProps {
  title: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ title, description, actionText, onAction }) => (
  <View className={styles.wrapper}>
    <View className={styles.icon}>
      <View className={styles.iconInner} />
    </View>
    <Text className={styles.title}>{title}</Text>
    {description ? <Text className={styles.description}>{description}</Text> : null}
    {actionText && onAction ? (
      <Button className={styles.action} onClick={onAction}>
        <Text className={styles.actionText}>{actionText}</Text>
      </Button>
    ) : null}
  </View>
);

export default EmptyState;
