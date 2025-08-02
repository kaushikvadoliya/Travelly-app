import { StyleSheet } from "react-native"

const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        backgroundColor:'#f5f5f5',
    },
    headerContainer:{
        marginTop:10,
        width:'92%',
        alignItems:'flex-start',
        gap:5
    },
    header:{
        fontSize:17,
        fontWeight:'400'
    },
    searchContainer:{
        marginTop:15
    },
    bookingText:{
        fontSize:18,
        fontWeight:'500',
    },
    iconContainer:{
        alignSelf:'center',
        marginTop:15
    },
    bookingTextContainer:{
        alignSelf:'flex-start',
        marginLeft:20
    },
    suggestionPanel:{
        width:'92%',
        marginVertical :20,
    },
    flatlistText:{
        fontSize:18,
        fontWeight:'500',
        color:'#232323',
        marginTop:17
    },
    flatlistContainer:{
        width:'94%',
        backgroundColor:'#f5f5f5',
    },
    homeName:{
        fontWeight:'700',
        fontSize:23
    }
    
})

export default styles