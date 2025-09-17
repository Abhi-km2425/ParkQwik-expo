import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const ParkingMadeEasy = () => {
  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>Parking Made Easy</Text>

      {/* Subtitle */}
      <View style={styles.subtitleContainer}>
        <Image
          source={require('../assets/images/indiaflag.png')} // Replace with the Indian flag image
          style={styles.flagIcon}
        />
        <Text style={styles.subtitle}>Made for India</Text>
      </View>

      {/* Society Image */}
      <Image
        source={require('../assets/images/EndFrame.png')} // Replace with your society image file
        style={styles.societyImage}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A9E75',
    marginBottom: 10,
  },
  subtitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  flagIcon: {
    width: 20,
    height: 15,
    resizeMode: 'contain',
    marginRight: 5,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2AB395',
  },
  societyImage: {
    width: '100%', // Full width of the container
    height: 150,   // Height of the image
    borderRadius: 10,
    resizeMode: 'cover',
  },
});

export default ParkingMadeEasy;
