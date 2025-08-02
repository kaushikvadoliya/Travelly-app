import { StyleSheet } from "react-native"
import { Dimensions } from "react-native"

const {height,width} = Dimensions.get('window')

const styles = StyleSheet.create({
container:{
        flex:1,
        backgroundColor:'#f5f5f5'
    },
    backButton:{
        alignSelf:'flex-start',
        marginLeft:width*0.02
    },
    detailsContainer:{
        marginTop:height*0.08,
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
    inputContainer:{
        marginTop:height*0.06,
        alignItems:'center',
        gap:height*0.02
    },
    buttonContainer:{
        alignItems:'center',
        marginTop:height*0.04
    }
})

export default styles