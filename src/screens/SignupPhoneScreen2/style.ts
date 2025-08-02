import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container:{
        flex:1,
         backgroundColor:'#f5f5f5'
    },
    paginationContainer:{
        gap:4,
        flexDirection:'row',
        justifyContent:'center',
    },
    backButton:{
        alignSelf:'flex-start',
        marginLeft:10
    },
    detailsContainer:{
        marginTop:70,
        alignItems:'center',
        width:'100%',
        gap:15
    },
    text1:{
        fontSize:27,
        fontWeight:'700'
    },
    text2:{
        fontSize:18,
        fontWeight:'700'
    },
    otpInput:{
        marginTop:30,
        alignSelf:'center'
    },
    secondContainer:{
        alignItems:'center',
        marginTop:25,
        gap:10
    },
    otpText1:{
        fontSize:15,
        color:'#797979',
        fontWeight:'500'
    },
    otpText2:{
        fontSize:17,
        fontWeight:'500',
        color:'#2c7e78'
    },
    buttonContainer:{
        alignItems:'center',
        marginTop:30
    }
})

export default styles