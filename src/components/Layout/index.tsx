import { ScrollView, ScrollViewProps } from 'react-native';
import React, { ReactNode } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './style';

type LayoutType = {
  children: ReactNode;
  notScrolled?: boolean;
} & ScrollViewProps;

const Layout = ({
  children,
  style,
  contentContainerStyle,
  notScrolled,
  ...rest
}: LayoutType) => {
  return (
    <>
      {!notScrolled && (
        <SafeAreaView edges={['top']} style={styles.container}>
          <ScrollView
            style={[style]}
            contentContainerStyle={[
              styles.contenteContainerStyle,
              contentContainerStyle,
            ]}
            bounces={false}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            {...rest}
          >
            {children}
          </ScrollView>
        </SafeAreaView>
      )}
      {notScrolled && (
        <SafeAreaView edges={['top']} style={styles.container}>
          {children}
        </SafeAreaView>
      )}
    </>
  );
};

export default Layout;
