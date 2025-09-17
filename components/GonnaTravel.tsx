import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';

const travelItems = [
  { id: '1', icon: require('../assets/icons/carwash.png'), title: 'Car Wash' },
  { id: '2', icon: require('../assets/icons/Toll_estimator.png'), title: 'Estimate Toll' },
  { id: '3', icon: require('../assets/icons/handbag.png'), title: 'Shop' },
  { id: '4', icon: require('../assets/icons/protocol.png'), title: 'Protocol' },
];

const GonnaTravel = () => {
  return (
    <View style={styles.travelContainer}>
      <Text style={styles.title}>Gonna Travel</Text>
      <FlatList
        data={travelItems}
        numColumns={4}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.travelBox}>
            <Image source={item.icon} style={styles.icon} />
            <Text style={styles.travelText}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  travelContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginTop: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  travelBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 5,
    paddingVertical: 15,
    backgroundColor: 'transparent',  // Ensures no background color
    shadowColor: 'transparent', // Remove shadow color
    borderRadius: 10,
    elevation: 3, // Shadow for Android
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  icon: {
    width: 30,
    height: 30,
    resizeMode: 'contain', // Ensures the PNG icons fit properly
  },
  travelText: {
    marginTop: 5,
    fontSize: 12,
    textAlign: 'center',
    color: '#333',
  },
});

export default GonnaTravel;
