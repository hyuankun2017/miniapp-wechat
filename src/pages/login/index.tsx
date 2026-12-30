import React, { useState } from 'react';
import { View, Text, Input, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { login } from '@/services/auth';
import { useAuthStore } from '@/store/useAuthStore';
import { USE_MOCK } from '@/services/request';
import styles from './index.module.scss';

const LoginPage: React.FC = () => {
  const [loginName, setLoginName] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);

  useDidShow(() => {
    if (user) {
      Taro.switchTab({ url: '/pages/orders/index' });
    }
  });

  const handleSubmit = async () => {
    if (submitting) {
      return;
    }
    setSubmitting(true);
    try {
      const profile = await login(loginName, password);
      setUser(profile);
      Taro.showToast({ title: '登录成功', icon: 'success' });
      setTimeout(() => {
        Taro.switchTab({ url: '/pages/orders/index' });
      }, 400);
    } catch (error) {
      const message = error instanceof Error ? error.message : '登录失败';
      console.error('[Login] 登录失败', error);
      Taro.showToast({ title: message, icon: 'none' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View className={styles.page}>
      <View className={styles.hero}>
        <View className={styles.logo}>
          <Text className={styles.logoText}>RP</Text>
        </View>
        <Text className={styles.title}>小程序发布平台</Text>
        <Text className={styles.subtitle}>随时查看发布进度与待办审批</Text>
      </View>

      <View className={styles.card}>
        <View className={styles.field}>
          <Text className={styles.label}>账号</Text>
          <Input
            className={styles.input}
            placeholder="请输入登录账号"
            placeholderClass={styles.placeholder}
            value={loginName}
            maxlength={32}
            onInput={(event) => setLoginName(event.detail.value)}
          />
        </View>
        <View className={styles.field}>
          <Text className={styles.label}>密码</Text>
          <Input
            className={styles.input}
            placeholder="请输入登录密码"
            placeholderClass={styles.placeholder}
            password
            value={password}
            maxlength={32}
            onInput={(event) => setPassword(event.detail.value)}
          />
        </View>

        <Button
          className={styles.submit}
          loading={submitting}
          disabled={submitting}
          onClick={handleSubmit}
        >
          <Text className={styles.submitText}>{submitting ? '登录中' : '登 录'}</Text>
        </Button>

        <Text className={styles.hint}>
          {USE_MOCK ? '当前为演示数据，账号 admin，密码 123456' : '使用平台账号登录，忘记密码请联系管理员'}
        </Text>
      </View>
    </View>
  );
};

export default LoginPage;
