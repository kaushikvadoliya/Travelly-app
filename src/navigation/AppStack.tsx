
import React  from 'react'
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import HomeScreen from '../screens/HomeScreen'
import BookingScreen from '../screens/BookingScreen'
import AccountScreen from '../screens/AccountScreen'
import NotificationsScreen from '../screens/NotificationsScreen'
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome"
import { faBell, faHome, faUser } from "@fortawesome/free-regular-svg-icons"
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import { faTicket } from '@fortawesome/free-solid-svg-icons/faTicket'


const Tab = createBottomTabNavigator();

const AppStack = () => {
  return (
    <Tab.Navigator screenOptions={{
      headerShown: false,
      tabBarInactiveBackgroundColor:'white',
      tabBarActiveTintColor: 'black',
      tabBarInactiveTintColor:'black',
      tabBarItemStyle: {
        backgroundColor: '#ffdda3',
        borderColor:"black",
        borderRadius:40,
        marginTop:18,
      },
      tabBarLabelPosition: 'beside-icon',
      tabBarLabelStyle:{
        fontWeight:'600',
        fontSize:15,
      },
      tabBarStyle:{
        height:'12%',
        borderTopStartRadius:20,
        borderTopEndRadius:20,
        backgroundColor:'#fefefe',
        shadowOffset:{width:5,height:5},
        shadowOpacity:0.1,
        shadowColor:'black',
        shadowRadius:30
      },
      tabBarShowLabel:false,
      
    }}
    
      // tabBar={({ state: { index },  navigation: {  } }) => }
    >

      <Tab.Screen
        name='Home'
        component={HomeScreen}
        options={{
          title:'Home',
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: () => <FontAwesomeIcon icon={faHome as IconProp} color='black' size={23}/>,
        }}
      />

      <Tab.Screen
        name='Booking'
        component={BookingScreen}
        options={{
          title:'Booking',
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: () => <FontAwesomeIcon icon={faTicket as IconProp} color='black' size={23} />
        }}
      />

      <Tab.Screen
        name='Notifications'
        component={NotificationsScreen}
        options={{
          title:'Notifications',
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: () => <FontAwesomeIcon icon={faBell as IconProp} color='black' size={23} />,
        }}
      />

      <Tab.Screen
        name='Account'
        component={AccountScreen}
        options={{
          title:'Account',
          // eslint-disable-next-line react/no-unstable-nested-components
          tabBarIcon: () => <FontAwesomeIcon icon={faUser as IconProp} color='black' size={23} />
        }}
      />
    </Tab.Navigator>
  )
}

export default AppStack
