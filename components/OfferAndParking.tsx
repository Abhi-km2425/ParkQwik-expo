import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';

const { width } = Dimensions.get('window'); // Get screen width dynamically

const FASTagCards = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Offers</Text>

      <View style={styles.boxContainer}>
        {/* FASTag Recharge Offer */}
        <View style={styles.box}>
          <View style={styles.textContent}>
            <Text style={styles.boxTitle}>Get 15% off on FASTag Recharge</Text>
            <Text style={styles.boxDescription}>
              Pay using Axis Bank Credit & Debit Cards
            </Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Recharge Now</Text>
              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.imageContainer}>
            <Image
              source={require('../assets/images/Fastagicon.png')} // Adjust the path as needed
              style={styles.image}
            />
          </View>
        </View>

        {/* Reserve Parking Slot Offer */}
        <View style={[styles.box, styles.blueBox]}>
          <View style={styles.textContent}>
            <Text style={styles.boxTitle}>Reserve a Parking Slot</Text>
            <Text style={styles.boxDescription}>
              Win 300ml petrol on your first parking!
            </Text>
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Explore Now</Text>
              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.imageContainer}>
            <Image
              source={require('../assets/images/Fastagicon.png')} // Adjust the path as needed
              style={styles.image}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  boxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  box: {
    width: (width - 50) / 2,
    backgroundColor: '#44CB86', // Green box
    borderRadius: 8,
    padding: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    position: 'relative',
    overflow: 'hidden',
  },
  blueBox: {
    backgroundColor: '#0065FF', // Blue box
  },
  textContent: {
    flex: 1,
  },
  boxTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 3,
  },
  boxDescription: {
    fontSize: 11,
    color: '#fff',
    marginBottom: 8,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  buttonText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#44CB86',
  },
  arrow: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#44CB86',
    marginLeft: 3,
  },
  imageContainer: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 35,
    height: 35,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
});

export default FASTagCards;
