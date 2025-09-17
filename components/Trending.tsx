import React from 'react';
import { View, Text, StyleSheet, Dimensions, ImageBackground } from 'react-native';

const { width } = Dimensions.get('window');

const Trending = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trending</Text>
      <View style={styles.trendingBox}>
        {/* Background Image with Gradient Overlay */}
        <ImageBackground
          source={require('../assets/images/electric_charge.jpg')} // Correct way to load local assets
          style={styles.backgroundImage}
          imageStyle={styles.imageStyle}
        >
          {/* Gradient Overlay */}
          <View style={styles.overlay} />
          {/* Content Over Image */}
          <View style={styles.content}>
            <Text style={styles.offerText}>Save ₹ 500</Text>
            <Text style={styles.subText}>On Your First EV Parking</Text>
            <Text style={styles.description}>
              We provide dedicated monthly parking with surveillance
            </Text>
            <View style={styles.happyCustomers}>
              <Text style={styles.happyCustomerText}>100 +</Text>
              <Text style={styles.happyCustomerSubText}>Happy Customers</Text>
            </View>
          </View>
        </ImageBackground>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'left',
  },
  trendingBox: {
    borderRadius: 10,
    overflow: 'hidden',
    height: 150,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
  },
  imageStyle: {
    borderRadius: 10,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(8, 208, 146, 0.6)', // Gradient overlay
    borderRadius: 10,
    zIndex: 1,
  },
  content: {
    padding: 15,
    justifyContent: 'space-between',
    zIndex: 2, // Ensures content is displayed above the overlay
  },
  offerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#EBFF00',
    marginBottom: 5,
  },
  subText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 5,
  },
  description: {
    fontSize: 12,
    color: '#fff',
    marginBottom: 10,
  },
  happyCustomers: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  happyCustomerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginRight: 5,
  },
  happyCustomerSubText: {
    fontSize: 12,
    color: '#fff',
  },
});

export default Trending;
