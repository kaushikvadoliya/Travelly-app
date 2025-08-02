import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#f5f5f5',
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
    inputFields:{
        width:'100%',
        marginTop:50,
        gap:35
    },
    secondContainer:{
        alignItems:'center',
        gap:15
    },
    buttonContainer:{
        marginTop:35,
        alignItems:'center'
    },
    termsConditionsContainer:{
        alignItems:'center',
        marginTop:10
    }
})

export default styles