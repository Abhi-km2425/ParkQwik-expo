import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';


const HowParkqwikWorks = () => {
  return (
    <View style={styles.container}>
      {/* Section Title */}
      <Text style={styles.title}>How parkqwik works ?</Text>

      {/* Video Placeholder */}
      <View style={styles.videoContainer}>
        <FontAwesome5 name="play-circle" size={48} color="#08D092" style={styles.playIcon} />
        <Image
          source={require('../assets/images/iPhone X Mockup Front View 3.png')}// Replace with your video thumbnail
          style={styles.videoThumbnail}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginHorizontal: 16,
    backgroundColor: '#DDF8E9',
    borderRadius: 10,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 20,
    textAlign: 'left', // Align the heading to the left
  },
  videoContainer: {
    width: '100%',
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  videoThumbnail: {
    width: '100%',
    height: '100%',
  },
  playIcon: {
    position: 'absolute',
    zIndex: 1,
    alignSelf: 'center',
  },
});

export default HowParkqwikWorks;
