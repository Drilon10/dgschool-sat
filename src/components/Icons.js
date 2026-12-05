import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';

const Icons = (props) => {
  return (
    <View style={styles.iconContainer}>
      <View style={styles.iconWrapper}>
        <MaterialDesignIcons
            name={props.name}
            size={27}
            color="#22D4FF"
        ></MaterialDesignIcons>
        <Text style={styles.iconText}>{props.iconText}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  iconWrapper: {
    backgroundColor: '#384053',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50
  },
  iconContainer: {
    alignItems: 'center',
    width: 60,
    height: 60
  },
  iconText: {
    height: 20,
    fontWeight: '600',
  }
})


export default Icons
