import { ScrollView, ScrollViewProps } from 'react-native';
import React, { ReactNode } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './style';

type LayoutType = {
  children: ReactNode;
} & ScrollViewProps;

const Layout = ({
  children,
  style,
  contentContainerStyle,
  ...rest
}: LayoutType) => {
  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <ScrollView
        style={[style]}
        contentContainerStyle={[
          styles.contenteContainerStyle,
          contentContainerStyle,
        ]}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        {...rest}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Layout;
