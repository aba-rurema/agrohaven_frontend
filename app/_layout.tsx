import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { TransitionSpec, CardStyleInterpolator } from '@react-navigation/stack';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

// Keep the splash screen visible while we fetch resources
if (Platform.OS !== 'web') {
  SplashScreen.preventAutoHideAsync();
}

// Slide from bottom animation (for splash screen)
const slideFromBottom: CardStyleInterpolator = ({ current, layouts }) => {
  return {
    cardStyle: {
      transform: [
        {
          translateY: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [layouts.screen.height, 0],
          }),
        },
      ],
    },
  };
};

// Slide from right animation (for login and signup)
const slideFromRight: CardStyleInterpolator = ({ current, layouts }) => {
  return {
    cardStyle: {
      transform: [
        {
          translateX: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [layouts.screen.width, 0],
          }),
        },
      ],
    },
  };
};

// Transition configuration
const transitionConfig: TransitionSpec = {
  animation: 'timing',
  config: {
    duration: 300,
    useNativeDriver: true,
  },
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  
  // Load fonts (empty array since we're using system fonts)
  // On web, this will resolve immediately without trying to observe fonts
  const [fontsLoaded, fontError] = useFonts({});

  useEffect(() => {
    if (Platform.OS === 'web') {
      // On web, hide splash screen immediately to avoid font loading timeout
      SplashScreen.hideAsync().catch(() => {
        // Ignore errors when hiding splash screen
      });
    } else if (fontsLoaded || fontError) {
      // On native platforms, hide splash screen once fonts are loaded
      SplashScreen.hideAsync().catch(() => {
        // Ignore errors when hiding splash screen
      });
    }
  }, [fontsLoaded, fontError]);

  // On web, always render (fonts resolve immediately)
  // On native, wait for fonts to load
  if (Platform.OS !== 'web' && !fontsLoaded && !fontError) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
          transitionSpec: {
            open: transitionConfig,
            close: transitionConfig,
          },
        }}>
        <Stack.Screen 
          name="index" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromBottom,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="login" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="create-account" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="connect" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="qr-scan" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="qr-success" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="home" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="overview" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="insights" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="ai-chat" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="settings" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="energy-details" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
        <Stack.Screen 
          name="update-profile" 
          options={{ 
            headerShown: false,
            cardStyleInterpolator: slideFromRight,
            transitionSpec: {
              open: transitionConfig,
              close: transitionConfig,
            },
          }} 
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
