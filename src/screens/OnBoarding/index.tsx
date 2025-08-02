import React, { useRef } from 'react'
import Swiper from 'react-native-swiper'
import Swiper1 from '../../components/swiper/Swiper1'
import Swiper2 from '../../components/swiper/Swiper2'
import Swiper3 from '../../components/swiper/Swiper3'
import {ScrollView } from 'react-native'
import styles from './style'
import { SafeAreaView } from 'react-native-safe-area-context'

const Onboarding = () => {

    const swiperRef = useRef<any>(null);

    return (      
        <ScrollView style={styles.container}>
            <SafeAreaView>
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
            </SafeAreaView>
        </ScrollView>
    )
}

export default Onboarding