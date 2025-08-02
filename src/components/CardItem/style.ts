import { StyleSheet } from "react-native";
import { Platform } from "react-native";

const styles = StyleSheet.create({
    image:{
        height: Platform.OS === 'ios' ? 230 :250,
        width: Platform.OS === 'ios' ? 180 : 200,
        marginTop:15,
    },
    title:{
        fontWeight:'600',
        color:'white',
        fontSize:18
    },
    price:{
        color:'white',
        fontSize:14,
        fontWeight:'600'
    },
    container:{
        marginTop:Platform.OS === 'ios' ? 125 : 140,
        marginLeft:10,
    },
    rating:{
        color:'#fea36b'
    },
    ratingContainer:{
        flexDirection:'row',
        backgroundColor:'white',
        alignSelf:'flex-end',
        borderRadius:8,
        paddingHorizontal:6,
        paddingVertical:4,
    },
    heartContainer:{
        backgroundColor:'white',
        padding:4,
        borderRadius:8
    },
    iconContainer:{
        flexDirection:'row',
        justifyContent:'flex-end',
        marginTop:8,
        marginRight:8,
        gap:7
    }
})

export default styles