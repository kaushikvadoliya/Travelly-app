import { StyleSheet } from "react-native";

const  styles = StyleSheet.create({
    sectionContainer:{
        width:'92%',
        alignSelf:'center',
        marginBottom:45
    },
    container:{
        backgroundColor:'white',
        borderRadius:20,
        width:'100%',
        marginVertical:10
    },
    secondContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        marginHorizontal:10,
    },
    name:{
        fontSize:17,
        fontWeight:'700',
        marginTop:18
    },
    time:{
        marginTop:16,
        color:'#919191'
    },
    text:{
        marginLeft:10,
        marginVertical:16,
        fontSize:16
    },
    header:{
        marginTop:20,
        fontSize:17,
        color:'#7a7a7a',
        fontWeight:'500'
    }
})

export default styles
