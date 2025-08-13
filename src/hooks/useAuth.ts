import { useState, useEffect } from 'react';
import { User } from '../types';
import { storage } from '../utils/storage';
import * as LocalAuthentication from 'expo-local-authentication';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);

  useEffect(() => {
    loadUser();
    checkBiometricSupport();
  }, []);



  const loadUser = async () => {
    try {
      const savedUser = await storage.getUser();
      if (savedUser) {
        console.log('Found saved user:', savedUser.name);
        setUser(savedUser);
        setIsAuthenticated(true);
      } else {
        console.log('No saved user found');
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const checkBiometricSupport = async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      setIsBiometricEnabled(hasHardware && isEnrolled);
    } catch (error) {
      console.error('Error checking biometric support:', error);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      console.log('Starting login process...');
      console.log('Login attempt with:', { email, password });
      
      // Mock authentication - in real app, this would be an API call
      if (email === 'demo@example.com' && password === 'password') {
        const mockUser: User = {
          id: '1',
          name: 'Demo User',
          email: email,
          favorites: [],
        };
        
        console.log('Credentials valid, creating user object:', mockUser);
        await storage.saveUser(mockUser);
        console.log('User saved to storage');
        
        // Update state immediately
        setUser(mockUser);
        setIsAuthenticated(true);
        console.log('Login successful, isAuthenticated set to true');
        
        return true;
      }
      
      console.log('Invalid credentials');
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithBiometric = async (): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to login',
        fallbackLabel: 'Use password',
      });

      if (result.success) {
        const savedUser = await storage.getUser();
        if (savedUser) {
          setUser(savedUser);
          setIsAuthenticated(true);
          return true;
        }
      }
      
      return false;
    } catch (error) {
      console.error('Biometric login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      console.log('Starting signup process...');
      
      // Mock signup - in real app, this would be an API call
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        favorites: [], // Array of favorite event IDs
      };
      
      console.log('Created user object:', newUser);
      await storage.saveUser(newUser);
      console.log('User saved to storage');
      
      // Update state immediately
      setUser(newUser);
      setIsAuthenticated(true);
      console.log('Signup successful, isAuthenticated set to true');
      
      return true;
    } catch (error) {
      console.error('Signup error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      console.log('Starting logout process...');
      await storage.removeUser();
      await storage.removeAuthToken();
      console.log('User data removed from storage');
      
      // Update state immediately
      setUser(null);
      setIsAuthenticated(false);
      console.log('Logout successful, isAuthenticated set to false');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateUser = async (updatedUser: User) => {
    try {
      await storage.saveUser(updatedUser);
      setUser(updatedUser);
    } catch (error) {
      console.error('Update user error:', error);
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    isBiometricEnabled,
    login,
    loginWithBiometric,
    signup,
    logout,
    updateUser,
  };
};
