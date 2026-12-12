// react-native-swiper needs this timer to finish button presses on web.
import 'setimmediate'
import { View, StyleSheet, Image, FlatList, TouchableOpacity, Text, ScrollView} from 'react-native'
import React from 'react'
import Swiper from 'react-native-swiper'
import Icons from '../components/Icons'
import data from '../data/data.json'
import Item from '../components/Item'

class Home extends React.Component {
  constructor() {
    super();
    this.state = {
      products: []
    }
  }

  componentDidMount() {
    this.setState({
      products: data
    })
  }

  render() {
      return (
      <ScrollView>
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

          <View style={styles.productsContainer}>
            <Text style={styles.title}>Most Popular Products</Text>

            <FlatList
              data={this.state.products.popularproducts}
              renderItem={({item}) => (
                <View>
                  <Item item={item}></Item>
                </View>
              )}
            ></FlatList>

            <TouchableOpacity style={styles.btn}>
              <Text style={styles.btnText}>View More</Text>
            </TouchableOpacity>

          </View>

        
      </View>
      </ScrollView>
    )
  }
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
  },
  title: {
    marginTop: 35,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16
  },
  productsContainer: {
    marginHorizontal: 20
  },
  btn: {
    backgroundColor: '#22d4ff',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    marginBottom: 20
  },
  btnText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  }

})

export default Home;