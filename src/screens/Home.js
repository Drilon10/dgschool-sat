// react-native-swiper needs this timer to finish button presses on web.
import 'setimmediate'
import { View, StyleSheet, Image} from 'react-native'
import React from 'react'
import Swiper from 'react-native-swiper'
import Icons from '../components/Icons'

export default function Home() {
  return (
    <View style={styles.container}>

        <View style={styles.sliderContainer}>
          <Swiper
            autoplay
            activeDotColor='#22d4ff'
            autoplayTimeout={4}
            showsButtons={true}
            loop={true}
          >
            <View style={styles.item}>
              <Image
                source={require('../../assets/tetova.jpg')}
                resizeMode='cover'
                style={styles.imgItem}
              ></Image>
            </View>

            <View style={styles.item}>
              <Image
                source={require('../../assets/kicevo.jpg')}
                resizeMode='cover'
                style={styles.imgItem}
              ></Image>
            </View>

          </Swiper>
        </View>

        <View style={styles.iconsContainer}>
          <Icons name="cellphone" iconText="iPhone"></Icons>
          <Icons name="android" iconText="Samsung"></Icons>
          <Icons name="laptop" iconText="Laptop"></Icons>
        </View>
      
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    gap: 15
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  sliderContainer: {
    width: '90%',
    height: 200,
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 10,
    borderRadius: 8
  },

  imgItem: {
    width: '100%',
    height: '100%',
    borderRadius: 8
  },

  item: {
    flex: 1,
    justifyContent: 'center'
  },
  iconsContainer: {
    width: '90%',
    alignSelf: 'center',
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between'
  }

})
