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
    secondContainer:{
        marginTop:50,
        width:'100%',
        alignItems:'center',
        gap:30
    }

})

export default styles