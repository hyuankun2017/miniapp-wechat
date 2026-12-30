import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useAuthStore } from '@/store/useAuthStore';
import { logout } from '@/services/auth';
import styles from './index.module.scss';

const MinePage: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const clear = useAuthStore((state) => state.clear);
  const [busy, setBusy] = useState(false);

  const handleLogout = async () => {
    if (busy) {
      return;
    }
    const result = await Taro.showModal({
      title: '退出登录',
      content: '确定要退出当前账号吗？',
      confirmText: '退出',
      confirmColor: '#f53f3f',
    });
    if (!result.confirm) {
      return;
    }
    setBusy(true);
    try {
      await logout();
      clear();
      Taro.reLaunch({ url: '/pages/login/index' });
    } catch (error) {
      console.error('[Mine] 退出登录失败', error);
      Taro.showToast({ title: '退出失败，请重试', icon: 'none' });
    } finally {
      setBusy(false);
    }
  };

  const displayName = user?.displayName || '未登录';
  const initial = displayName.slice(0, 1).toUpperCase();

  return (
    <View className={styles.page}>
      <View className={styles.profile}>
        <View className={styles.avatar}>
          <Text className={styles.avatarText}>{initial}</Text>
        </View>
        <View className={styles.profileInfo}>
          <Text className={styles.name}>{displayName}</Text>
          <Text className={styles.role}>{user?.roleName || '请先登录'}</Text>
        </View>
      </View>

      <View className={styles.statsCard}>
        <View className={styles.statItem}>
          <Text className={styles.statValue}>--</Text>
          <Text className={styles.statLabel}>我的发布</Text>
        </View>
        <View className={styles.statDivider} />
        <View className={styles.statItem}>
          <Text className={styles.statValue}>--</Text>
          <Text className={styles.statLabel}>待我审批</Text>
        </View>
      </View>

      <View className={styles.menu}>
        <View className={styles.menuItem} onClick={() => Taro.showToast({ title: '当前版本 v1.0.0', icon: 'none' })}>
          <Text className={styles.menuLabel}>关于</Text>
          <Text className={styles.menuValue}>v1.0.0</Text>
        </View>
        <View className={styles.menuItem} onClick={handleLogout}>
          <Text className={styles.menuLabelDanger}>退出登录</Text>
          <Text className={styles.menuArrow}>›</Text>
        </View>
      </View>

      <Text className={styles.footer}>小程序发布平台 · 移动端</Text>
    </View>
  );
};

export default MinePage;
