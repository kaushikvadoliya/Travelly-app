import {StyleSheet } from "react-native";
import { Platform } from "react-native";

const styles = StyleSheet.create({
    container:{
        flexDirection:'row',
        backgroundColor:'white',
        padding:2,
        borderRadius:16,
        width:'92%'
    },
    iconContainer:{
        backgroundColor:'#fea36b',
        padding: Platform.OS === 'ios' ? 7 : 10, 
        borderRadius:12
    },
    input:{
        backgroundColor:'white',
        width:'90%',
        paddingLeft:10,
        fontSize:17,
        fontWeight:'600',
        borderRadius:20
    }
})

export default styles