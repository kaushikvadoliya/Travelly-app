import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        backgroundColor:'#f5f5f5',
    },
    paginationContainer:{
        gap:4,
        flexDirection:'row',
        justifyContent:'center',
    },
    text:{
        fontSize:28,
        fontWeight:'700',
        marginTop: 50
    },
    backButton:{
        alignSelf:'flex-start',
        marginLeft:10
    },
    buttonContainer:{
        flexDirection:'row',
        gap:20,
        marginTop: 45
    },
    logoContainer:{
       marginTop:25,
       marginBottom:100
    },
    orline:{
        width:'100%',
    },
    secondContainer:{
        flex: 1, 
        alignItems: 'center'
    },
    detailsContainer:{
        flexDirection:'row',
        bottom:75,
        gap:5,
        justifyContent:'center'
    },
    text1:{
        fontSize:15,
        fontWeight:'500'
    },
    text2:{
        fontSize:17,
        fontWeight:'500',
        color:'#317c77'
    }
})

export default styles