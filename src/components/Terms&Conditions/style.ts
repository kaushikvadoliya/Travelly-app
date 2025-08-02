import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    image:{
        height:28,
        width:28,
        marginRight:10
    },
    container:{
        flexDirection:'row',
        gap:7,
    },
    normalText:{
        fontSize:19,
        fontWeight:'600',
    },
    highlightText:{
        fontSize:19,
        color:'#00bfff',
        fontWeight:'600',
    },
    secondContainer:{
        alignSelf:'flex-start',
        marginLeft:45
    },
})

export default styles