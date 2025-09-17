import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';

const services = [
  { id: '1', icon: require('../assets/icons/nearbyparking.png'), title: 'Nearby Parking' },
  { id: '2', icon: require('../assets/icons/evparking.png'), title: 'EV Parking' },
  { id: '3', icon: require('../assets/icons/valetparking.png'), title: 'Valet Parking' },
  { id: '4', icon: require('../assets/icons/carwash.png'), title: 'Car Wash' },
  { id: '5', icon: require('../assets/icons/Roadside_assistance.png'), title: 'Roadside Assistance' },
  { id: '6', icon: require('../assets/icons/paychallan.png'), title: 'Pay Challan' },
  { id: '7', icon: require('../assets/icons/Toll_estimator.png'), title: 'Toll Estimator' },
  { id: '8', icon: require('../assets/icons/fuel_price.png'), title: 'Fuel Price' },
  { id: '9', icon: require('../assets/icons/rentout_helmet.png'), title: 'Rentout Helmet' },
  { id: '10', icon: require('../assets/icons/vehicle.png'), title: 'Vehicle Insurance' },
  { id: '11', icon: require('../assets/icons/handbag.png'), title: 'Shop' },
];

const Services = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Services</Text>
      <FlatList
        data={services}
        numColumns={4} // 4 columns to match the grid
        renderItem={({ item }) => (
          <View style={styles.serviceBox}>
            <Image source={item.icon} style={styles.icon} />
            <Text style={styles.serviceText}>{item.title}</Text>
          </View>
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
      />
      <View style={styles.indicatorBar}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginHorizontal: 20,
    padding: 20,
    elevation: 3, // Android shadow
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    marginTop: -60, // Align over arc
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  grid: {
    justifyContent: 'center',
  },
  serviceBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 8,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 2, // Shadow for Android
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  icon: {
    width: 30,  // Adjust the icon size if needed
    height: 30,
    resizeMode: 'contain', // Ensures the PNG icons are not distorted
  },
  serviceText: {
    marginTop: 8,
    fontSize: 12,
    textAlign: 'center',
    color: '#333',
  },
  indicatorBar: {
    height: 4,
    width: 30,
    backgroundColor: '#2AB395',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 10,
  },
});

export default Services;
