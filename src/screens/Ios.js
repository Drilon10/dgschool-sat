import React from "react";
import { View, Text, StyleSheet, FlatList, ScrollView, TouchableOpacity} from 'react-native'
import data from '../data/data.json'
import Item from "../components/Item";

class Ios extends React.Component {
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
        return(
            <ScrollView>
                <View style={styles.container}>
                    <Text style={styles.desc}>Lorem ipsum dolor sit emet, ut labore et dolore magna aliqua</Text>
                    <View style={styles.productContainer}>
                    <FlatList
                        data={this.state.products.ios}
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

export default Ios;