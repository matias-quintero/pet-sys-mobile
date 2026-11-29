import { DarkTheme, DefaultTheme, NavigationContainer, Theme } from '@react-navigation/native';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AuthenticationContextProvider from '@/contexts/AuthenticationContextProvider';
import { Palette } from '@/constants/theme';
import AppNavigator from '@/navigation/AppNavigator';

const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Palette.primary,
    background: Palette.muted,
    card: Palette.muted,
    text: Palette.primary,
    border: Palette.border,
  },
};

export default function App() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthenticationContextProvider>
          <NavigationContainer theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <AppNavigator />
          </NavigationContainer>
        </AuthenticationContextProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
