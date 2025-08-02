import { Text } from 'react-native'
import React from 'react'
import styles from './style'



const Pagination = ({slide}:any) => {

    const slides = new Array(4).fill(0); 

    return (slides.map((_,index) => {
        if(index < slide){
            return <Text key={index.toString()} style={styles.activeSlide}/>
        }
        return <Text key={index.toString()} style={styles.inactiveSlide}/>
    })    
  )
}

export default Pagination