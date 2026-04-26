import React from 'react'
import { View } from 'react-native'
import { styles } from './ScreenContainer.styles'
import { ScreenContainerProps } from './ScreenContainet.type'

const ScreenContainer = (props: ScreenContainerProps) => {
  const { children } = props;
  return (
    <View style={styles.container}>
      {children}
    </View>
  )
}

export default ScreenContainer

