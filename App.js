import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';

import { LoanProvider } from './src/context/LoanContext';
import { colors } from './src/theme';

import HomeScreen from './src/screens/HomeScreen';
import InputScreen from './src/screens/InputScreen';
import HousingLoanScreen from './src/screens/HousingLoanScreen';
import {
  VehicleLoanScreen,
  PersonalLoanScreen,
  EducationLoanScreen,
  SummaryScreen,
} from './src/screens/OtherScreens';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const screenOptions = {
  headerStyle: { backgroundColor: colors.primary },
  headerTintColor: colors.white,
  headerTitleStyle: { fontWeight: '700', fontSize: 16 },
  cardStyle: { backgroundColor: colors.gray100 },
};

function MainStack() {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="Home" component={HomeScreen}
        options={{ title: 'Canara Loan Eligibility', headerTitleAlign: 'center' }} />
      <Stack.Screen name="Input" component={InputScreen}
        options={{ title: 'Customer Details', headerTitleAlign: 'center' }} />
      <Stack.Screen name="HousingLoan" component={HousingLoanScreen}
        options={{ title: 'Housing Loan Assessment', headerTitleAlign: 'center' }} />
      <Stack.Screen name="VehicleLoan" component={VehicleLoanScreen}
        options={{ title: 'Vehicle Loan Assessment', headerTitleAlign: 'center' }} />
      <Stack.Screen name="PersonalLoan" component={PersonalLoanScreen}
        options={{ title: 'Personal Loan Assessment', headerTitleAlign: 'center' }} />
      <Stack.Screen name="EducationLoan" component={EducationLoanScreen}
        options={{ title: 'Education Loan Assessment', headerTitleAlign: 'center' }} />
      <Stack.Screen name="Summary" component={SummaryScreen}
        options={{ title: 'Full Summary', headerTitleAlign: 'center' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <LoanProvider>
        <NavigationContainer>
          <StatusBar style="light" backgroundColor={colors.primary} />
          <MainStack />
        </NavigationContainer>
      </LoanProvider>
    </SafeAreaProvider>
  );
}
