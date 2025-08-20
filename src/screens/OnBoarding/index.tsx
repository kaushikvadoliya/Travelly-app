import React, { useRef } from 'react';
import Swiper from 'react-native-swiper';
import Swiper1 from '../../components/Swiper/Swiper1';
import Swiper2 from '../../components/Swiper/Swiper2';
import Swiper3 from '../../components/Swiper/Swiper3';
import styles from './style';
import Layout from '../../components/Layout';

const Onboarding = () => {
  const swiperRef = useRef<Swiper>(null);

  return (
    <Layout notScrolled>
      <Swiper
        ref={swiperRef}
        pagingEnabled
        dotStyle={styles.dot}
        activeDotStyle={styles.activeDot}
        paginationStyle={styles.pagination}
        loop={false}
        index={0}
        autoplay={false}
      >
        <Swiper1 swiperRef={swiperRef} />
        <Swiper2 swiperRef={swiperRef} />
        <Swiper3 />
      </Swiper>
    </Layout>
  );
};

export default Onboarding;
