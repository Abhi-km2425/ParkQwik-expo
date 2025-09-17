import React from 'react';
import { View, Text, StyleSheet, Dimensions, Image } from 'react-native';

const { width } = Dimensions.get('window');

const CarsCenter = () => {
  return (
    <View style={styles.container}>
      {/* Left-aligned heading */}
      <Text style={styles.title}>Your Car's Center</Text>
      <View style={styles.iconRow}>
        {/* Pay Challans */}
        <View style={styles.iconContainer}>
          <Image source={require('../assets/icons/paychallan.png')} style={styles.icon} />
          <Text style={styles.iconLabel}>Pay Challans</Text>
        </View>
        {/* Crime Reporter */}
        <View style={styles.iconContainer}>
          <Image source={require('../assets/icons/crime-reporter.png')} style={styles.icon} />
          <Text style={styles.iconLabel}>Crime Reporter</Text>
        </View>
        {/* RTO Center */}
        <View style={styles.iconContainer}>
          <Image source={require('../assets/icons/rto-center.png')} style={styles.icon} />
          <Text style={styles.iconLabel}>RTO Center</Text>
        </View>
        {/* PUCC Center */}
        <View style={styles.iconContainer}>
          <Image source={require('../assets/icons/pucc-center.png')} style={styles.icon} />
          <Text style={styles.iconLabel}>PUCC Center</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 10,
    marginHorizontal: 20,
    marginTop: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'left', // Align the title to the left
    paddingLeft: 10,   // Add padding to align with the section's content
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  iconContainer: {
    alignItems: 'center',
    width: (width - 80) / 4, // Divide the row into 4 equal sections with spacing
  },
  icon: {
    width: 30,  // Adjust the icon size if needed
    height: 30,
    resizeMode: 'contain', // Ensures the PNG icons are not distorted
  },
  iconLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
});

export default CarsCenter;
