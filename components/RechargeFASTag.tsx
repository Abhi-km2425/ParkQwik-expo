import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const RechargeFASTag = () => {
  return (
    <View style={styles.container}>
      {/* Card Section */}
      <View style={styles.card}>
        {/* Text Section */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Get Your Previlaged Parkqwik Prepaid Card</Text>
          <Text style={styles.subtitle}>Get Cashback on every purchase</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Apply Now</Text>
          </TouchableOpacity>
        </View>
        {/* Image Section */}
        <View style={styles.imageContainer}>
          <Image
            source={require('../assets/images/moneycard.png')} // Replace with your image URL
            style={styles.image}
          />
        </View>
      </View>

      {/* Static Paginator Dots */}
      <View style={styles.paginatorContainer}>
        <View style={[styles.dot, styles.activeDot]} /> {/* Active dot */}
        <View style={styles.dot} /> {/* Inactive dot */}
        <View style={styles.dot} /> {/* Inactive dot */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFF27E',
    borderRadius: 15,
    width: '100%',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 5, // For shadow on Android
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#393939',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#393939',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    width: 130,
  },
  buttonText: {
    color: '#393939',
    fontWeight: 'bold',
    fontSize: 13,
  },
  imageContainer: {
    width: 120, // You can adjust this to control the space for the image
    height: 120, // Same as the image size
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 120,  // Increase image width
    height: 120, // Increase image height
    resizeMode: 'contain',
  },
  paginatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D3D3D3', // Inactive dot color
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#2AB395', // Active dot color
  },
});

export default RechargeFASTag;
