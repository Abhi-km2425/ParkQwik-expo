import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const BottomNavBar = () => {
  return (
    <View style={styles.navBar}>
      {/* Home Icon */}
      <TouchableOpacity style={styles.navItem}>
        <Image source={require('../assets/icons/home.png')} style={styles.icon} />
        <Text style={styles.navText}>Home</Text>
      </TouchableOpacity>

      {/* Card Icon */}
      <TouchableOpacity style={styles.navItem}>
        <Image source={require('../assets/icons/card.png')} style={styles.icon} />
        <Text style={styles.navText}>Card</Text>
      </TouchableOpacity>

      {/* Go Premium Icon */}
      <View style={styles.premiumIconContainer}>
        <View style={styles.premiumIconWrapper}>
          <Image
            source={require('../assets/icons/green-bg.png')} // Local green background image
            style={styles.premiumBackground}
          />
          <Image
            source={require('../assets/icons/crown.png')} // Local crown icon image
            style={styles.premiumIcon}
          />
        </View>
        <Text style={styles.premiumText}>Go Premium</Text>
      </View>

      {/* Pay Bills Icon */}
      <TouchableOpacity style={styles.navItem}>
        <Image source={require('../assets/icons/paybills.png')} style={styles.icon} />
        <Text style={styles.navText}>Pay Bills</Text>
      </TouchableOpacity>

      {/* Rewards Icon */}
      <TouchableOpacity style={styles.navItem}>
        <Image source={require('../assets/icons/rewards.png')} style={styles.icon} />
        <Text style={styles.navText}>Rewards</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  navBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    justifyContent: 'space-between', // Space between the items
    alignItems: 'center',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: -2 },
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
  },
  navText: {
    fontSize: 10,
    color: '#7F7F7F',
    marginTop: 2,
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain', // Fits the PNG icons
  },
  premiumIconContainer: {
    alignItems: 'center',
    position: 'absolute', // Center absolute positioning
    top: -30, // Raise above the navbar
    left: '50%',
    transform: [{ translateX: -35 }], // Shift back to center
  },
  premiumIconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 70,
    height: 70,
    borderRadius: 35,
    overflow: 'hidden', // Ensures the background image fits perfectly in the circle
  },
  premiumBackground: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover', // Ensures the green background fits the circle
  },
  premiumIcon: {
    position: 'absolute', // Positioned on top of the background
    width: 28,
    height: 28,
    resizeMode: 'contain', // Fits the crown image
  },
  premiumText: {
    marginTop: 5,
    fontSize: 10,
    fontWeight: 'bold',
    color: '#7F7F7F',
  },
});

export default BottomNavBar;
