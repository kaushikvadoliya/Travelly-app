import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container:{
        // height:'100%',
        // width:'100%',
        backgroundColor:'#f5f5f5'
    },
    dot:{
    backgroundColor: 'rgba(0,0,0,0.2)',
    width:'30%',
    height: 2,
    borderRadius: 5,
    margin: 5,
    },
    activeDot:{
        backgroundColor:'black',
        width:'30%',
        height:2
    },
    pagination:{
        position:'absolute',
        top:0,
        alignItems: 'flex-start',
        height: 'auto'
    }
})

export default styles