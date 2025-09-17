import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';

const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.header}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image
            source={require('../assets/images/profile.png')} // Update the path as needed
            style={styles.profileImage}
          />
          {/* Hamburger Icon */}
          <TouchableOpacity style={styles.hamburger}>
            <MaterialCommunityIcons name="menu" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Add Vehicle Button */}
        <TouchableOpacity style={styles.addVehicleButton}>
          <MaterialIcons name="add-circle" size={20} color="#2AB395" />
          <Text style={styles.addVehicleText}>Add Vehicle</Text>
        </TouchableOpacity>

        {/* Right Icons */}
        <View style={styles.iconsContainer}>
          <View style={styles.iconWithBadge}>
            <MaterialCommunityIcons name="wallet" size={24} color="#fff" />
            <View style={styles.notificationBadge}>
              <Text style={styles.badgeText}>1</Text>
            </View>
          </View>
          <MaterialIcons name="notifications" size={24} color="#fff" />
          <MaterialCommunityIcons name="share-variant" size={24} color="#fff" />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#2AB395',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingBottom: 100, // Extended arc background
    position: 'relative',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileSection: {
    position: 'relative', // To make hamburger icon absolute within profile
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20, // Make it circular
    resizeMode: 'cover',
  },
  hamburger: {
    position: 'absolute',
    right: -8, // Positioned closer to the right corner of the profile
    top: 25,
  },
  addVehicleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 20,
  },
  addVehicleText: {
    marginLeft: 5,
    color: '#2AB395',
    fontWeight: 'bold',
  },
  iconsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 100,
  },
  iconWithBadge: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -5,
    right: -10,
    backgroundColor: 'yellow',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#000',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default Header;
