import { ScrollView} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Bookingcard from '../../components/BookingCard'

const BookingScreen = () => {
  return (
    <ScrollView>
        <SafeAreaView>
          <Bookingcard/>
        </SafeAreaView>
    </ScrollView>
  )
}

export default BookingScreen