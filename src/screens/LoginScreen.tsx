import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, DIMENSIONS } from '../constants';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../hooks/useLanguage';
import i18n from '../utils/localization';

interface LoginScreenProps {
  navigation: any;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const { login, loginWithBiometric, isBiometricEnabled } = useAuth();
  const { isRTL } = useLanguage();

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    console.log('LoginScreen: handleLogin called');
    if (!validateForm()) {
      console.log('LoginScreen: Form validation failed');
      return;
    }

    setIsLoading(true);
    try {
      console.log('LoginScreen: Calling login with:', { email, password });
      const success = await login(email, password);
      console.log('LoginScreen: Login result:', success);
      
      if (!success) {
        Alert.alert('Error', 'Invalid email or password. Try demo@example.com / password');
      } else {
        console.log('LoginScreen: Login successful, authentication state should change');
        // The AppNavigator will handle navigation automatically when isAuthenticated becomes true
      }
    } catch (error) {
      console.error('LoginScreen: Login error:', error);
      Alert.alert('Error', 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBiometricLogin = async () => {
    setIsLoading(true);
    try {
      const success = await loginWithBiometric();
      if (!success) {
        Alert.alert('Error', 'Biometric authentication failed');
      }
    } catch (error) {
      Alert.alert('Error', 'Biometric authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = () => {
    navigation.navigate('SignUp');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Ionicons name="pulse" size={60} color={COLORS.primary} />
          <Text style={styles.title}>City Pulse</Text>
          <Text style={styles.subtitle}>{i18n.t('login')}</Text>
        </View>

        <View style={styles.form}>
          <Input
            label={i18n.t('email')}
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            leftIcon="mail-outline"
            error={errors.email}
          />

          <Input
            label={i18n.t('password')}
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            leftIcon="lock-closed-outline"
            error={errors.password}
          />

          <Button
            title={i18n.t('login')}
            onPress={handleLogin}
            loading={isLoading}
            fullWidth
            style={styles.loginButton}
          />

          {isBiometricEnabled && (
            <Button
              title={i18n.t('biometricLogin')}
              onPress={handleBiometricLogin}
              variant="outline"
              fullWidth
              style={styles.biometricButton}
            />
          )}

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          <Button
            title={i18n.t('signup')}
            onPress={handleSignUp}
            variant="ghost"
            fullWidth
          />

          <View style={styles.demoInfo}>
            <Text style={styles.demoText}>
              Demo credentials: demo@example.com / password
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: DIMENSIONS.padding,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.textSecondary,
  },
  form: {
    flex: 1,
  },
  loginButton: {
    marginTop: 24,
  },
  biometricButton: {
    marginTop: 12,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    marginHorizontal: 16,
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  demoInfo: {
    marginTop: 24,
    padding: 16,
    backgroundColor: `${COLORS.primary}10`,
    borderRadius: DIMENSIONS.borderRadius,
  },
  demoText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
