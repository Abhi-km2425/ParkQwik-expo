import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions, FlatList, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';


const { width } = Dimensions.get('window');

const data = [
  {
    id: '1',
    title: 'Recharge FASTag',
    text: 'Get exciting prizes',
    buttonText: 'Recharge Now',
    image: require('./assets/add_money,png'), // Replace with the actual image
  },
  {
    id: '2',
    title: 'Add Money to Wallet',
    text: 'Get 2% cashback',
    buttonText: 'Add Money',
    // image: require('./assets/wallet.png'), // Replace with the actual image
  },
  {
    id: '3',
    title: 'Doorstep Carwash',
    text: 'Get 20% off on your first carwash',
    buttonText: 'Book Now',
    // image: require('./assets/carwash.png'), // Replace with the actual image
  },
];

const Carousel = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>{item.text}</Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>{item.buttonText}</Text>
            </TouchableOpacity>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />
      {/* Pagination Dots */}
      <View style={styles.pagination}>
        {data.map((_, index) => (
          <View key={index} style={styles.dot} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 200, // Adjust height based on design
    marginTop: 20,
  },
  slide: {
    width,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 150,
    height: 100,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  text: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#2AB395',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 5,
  },
});

export default Carousel;
