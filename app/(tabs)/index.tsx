import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import Header from '../../components/Header';   // Adjusted relative path
import Services from '../../components/Services';  // Adjusted relative path
import FASTag from '../../components/FASTag';
import Discover from '../../components/Discover';
import RechargeFASTag from '../../components/RechargeFASTag';
import BrandSection from '../../components/BrandSection';
// import OthersSection from '../../components/OthersSection';
import DealsForYou from  '../../components/DealsForYou';
import GonnaTravel from '../../components/GonnaTravel';
import PremiumPlans from '../../components/PremiumPlans';
import RechargeBillPayments from '../../components/RechargeBillPayments';
import OfferAndParking from '../../components/OfferAndParking';
import CarsCenter from '../../components/CarsCenter';
import Trending from '../../components/Trending';
import ExclusiveOffers from '../../components/ExclusiveOffers';
import HowParkqwikWorks from '../../components/HowParkqwikWorks';
import ParkingMadeEasy from '../../components/ParkingMadeEasy';
import BottomNavBar from '../../components/BottomNavBar';

const App = () => {
  return (
    <View style={styles.container}>
    <ScrollView style={styles.container}>
      <Header />
      <Services />
      <FASTag/>
      <Discover/>
      <RechargeFASTag/>
      <BrandSection/>
      <DealsForYou/>
      <GonnaTravel/>
      <PremiumPlans/>
      <RechargeBillPayments/>
      <OfferAndParking/>
      <CarsCenter/>
      <Trending/>
      <ExclusiveOffers/>
      <HowParkqwikWorks/>
      <ParkingMadeEasy/>
    </ScrollView>
    <BottomNavBar/>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
});

export default App;
