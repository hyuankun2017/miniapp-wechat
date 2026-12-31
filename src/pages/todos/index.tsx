import React, { useCallback, useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro';
import classnames from 'classnames';
import type { TodoItem, TodoType } from '@/types';
import { fetchTodos } from '@/services/orders';
import { formatDateTime } from '@/utils/format';
import EmptyState from '@/components/EmptyState';
import styles from './index.module.scss';

const TYPE_TEXT: Record<TodoType, string> = {
  APPROVAL: '待审批',
  BUILD_FAILED: '构建失败',
  RECONCILIATION: '待核对',
  AUDIT_RESULT: '回填审核',
  RELEASE_APPROVAL: '发布审批',
};

const TYPE_STYLE: Record<TodoType, string> = {
  APPROVAL: styles.typePrimary,
  BUILD_FAILED: styles.typeError,
  RECONCILIATION: styles.typeWarning,
  AUDIT_RESULT: styles.typeWarning,
  RELEASE_APPROVAL: styles.typePrimary,
};

const TodosPage: React.FC = () => {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchTodos();
      setTodos(data);
      console.info('[Todos] 加载待办成功', data.length);
    } catch (error) {
      console.error('[Todos] 加载待办失败', error);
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

  const handleOpen = (todo: TodoItem) => {
    Taro.navigateTo({ url: `/pages/order-detail/index?id=${todo.orderId}` });
  };

  return (
    <View className={styles.page}>
      <View className={styles.summary}>
        <Text className={styles.summaryValue}>{todos.length}</Text>
        <View className={styles.summaryTextBlock}>
          <Text className={styles.summaryTitle}>项待处理</Text>
          <Text className={styles.summaryDesc}>审批与异常处理会出现在这里</Text>
        </View>
      </View>

      <View className={styles.list}>
        {loading && todos.length === 0 ? (
          <View className={styles.loading}>
            <Text className={styles.loadingText}>加载中...</Text>
          </View>
        ) : null}

        {!loading && todos.length === 0 ? (
          <EmptyState title="没有待办" description="所有发布单都已处理完成" />
        ) : null}

        {todos.map((todo) => (
          <View className={styles.card} key={todo.id} onClick={() => handleOpen(todo)}>
            <View className={styles.cardHeader}>
              <View className={classnames(styles.typeTag, TYPE_STYLE[todo.type])}>
                <Text className={styles.typeText}>{TYPE_TEXT[todo.type]}</Text>
              </View>
              <Text className={styles.time}>{formatDateTime(todo.submittedAt)}</Text>
            </View>
            <Text className={styles.title}>{todo.title}</Text>
            <View className={styles.cardFooter}>
              <Text className={styles.meta}>
                {todo.projectName} · {todo.versionName}
              </Text>
              <Text className={styles.actionText}>去处理</Text>
            </View>
            <Text className={styles.applicant}>提交人：{todo.applicant}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default TodosPage;
