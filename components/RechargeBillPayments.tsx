import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions, Image } from 'react-native';

const { width } = Dimensions.get('window');

const rechargeItems = [
  { id: '1', icon: require('../assets/icons/car-connected.png'), title: 'FASTag Recharge' },
  { id: '2', icon: require('../assets/icons/cellphone.png'), title: 'Mobile Recharge' },
  { id: '3', icon: require('../assets/icons/lightbulb.png'), title: 'Electricity' },
  { id: '4', icon: require('../assets/icons/water.png'), title: 'Water' },
  { id: '5', icon: require('../assets/icons/gas-cylinder.png'), title: 'Gas Cylinder' },
  { id: '6', icon: require('../assets/icons/bank.png'), title: 'Loan Payment' },
  { id: '7', icon: require('../assets/icons/satellite-uplink.png'), title: 'DTH' },
  { id: '8', icon: require('../assets/icons/house.png'), title: 'House Rent' },
];

const RechargeBillPayments = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recharge & Bill Payments</Text>

      <FlatList
        data={rechargeItems}
        numColumns={4} // 4 items per row
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.iconBox}>
            <Image source={item.icon} style={styles.icon} />
            <Text style={styles.iconText}>{item.title}</Text>
          </View>
        )}
        contentContainerStyle={styles.iconList}
      />

      <TouchableOpacity style={styles.viewAllButton}>
        <Text style={styles.viewAllText}>View All</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginHorizontal: 20,
    marginTop: 20,
    elevation: 5, // Shadow for Android
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  iconList: {
    alignItems: 'center', // Center the list items
  },
  iconBox: {
    width: (width - 60) / 4, // Adjust to fit 4 items in a row
    alignItems: 'center',
    marginVertical: 10,
  },
  icon: {
    width: 30, // Adjust to your preferred size
    height: 30,
    resizeMode: 'contain', // Ensures the images are not distorted
  },
  iconText: {
    marginTop: 5,
    fontSize: 10,
    color: '#333',
    textAlign: 'center',
  },
  viewAllButton: {
    marginTop: 15,
    alignSelf: 'center',
    backgroundColor: '#2AB395',
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  viewAllText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default RechargeBillPayments;
