import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

const brandItems = [
  { id: '1', image: require('../assets/images/trends.png'), name: '5% off' },
  { id: '2', image: require('../assets/images/Myntra.png'), name: '10% off' },
  { id: '3', image: require('../assets/images/BMyshow.png'), name: '8% off' },
  { id: '4', image: require('../assets/images/Paytm.png'), name: '18% off' },
];

const BrandSection = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Brand Vouchers</Text>
      {/* Brand Icons in a Grid */}
      <View style={styles.brandGrid}>
        {brandItems.map((item) => (
          <View key={item.id} style={styles.brandBox}>
            <Image source={item.image} style={styles.brandImage} />
            <Text style={styles.brandName}>{item.name}</Text>
          </View>
        ))}
      </View>
      {/* View All Button */}
      <TouchableOpacity style={styles.viewAllButton}>
        <Text style={styles.viewAllText}>View All</Text>
      </TouchableOpacity>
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
  brandGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  brandBox: {
    width: '22%', // Adjust width to fit 4 items in a row
    alignItems: 'center',
    marginVertical: 10,
  },
  brandImage: {
    width: 40,
    height: 40,
    borderRadius: 80,
  },
  brandName: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 5,
  },
  viewAllButton: {
    marginTop: 15,
    alignSelf: 'center',
    backgroundColor: '#44CB86',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
  },
  viewAllText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default BrandSection;
