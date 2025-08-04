import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useAuthStore } from '../lib/store/authStore';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type SignupScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Signup'>;

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigation = useNavigation<SignupScreenNavigationProp>();
  const { signUp, signIn } = useAuthStore();
  
  const handleSignup = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    
    setLoading(true);
    
    try {
      const { error } = await signUp(email, password);
      
      if (error) {
        Alert.alert('Signup Error', error.message);
      } else {
        Alert.alert(
          'Signup Successful', 
          'Please check your email for verification and then log in.',
          [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
        );
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        className="bg-gradient-to-b from-blue-50 to-white"
      >
        <View className="flex-1 justify-center px-8 py-12">
          {/* Logo/Brand Section */}
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-blue-600 rounded-2xl items-center justify-center mb-4 shadow-lg">
              <Text className="text-white text-3xl font-bold">S</Text>
            </View>
            <Text className="text-3xl font-bold text-blue-800">ShopApp</Text>
            <Text className="text-gray-500 text-center mt-2">Create a new account now</Text>
          </View>
          
          {/* Form Section */}
          <View className="bg-white p-6 rounded-3xl shadow-lg space-y-5">
            <View>
              <Text className="text-gray-700 mb-2 font-medium ml-1">Email</Text>
              <View className="flex-row items-center border border-gray-200 rounded-xl bg-gray-50 px-3 overflow-hidden">
                <Text className="text-gray-400 mr-2">📧</Text>
                <TextInput
                  className="flex-1 py-3.5 text-gray-800"
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>
            
            <View>
              <Text className="text-gray-700 mb-2 font-medium ml-1">Password</Text>
              <View className="flex-row items-center border border-gray-200 rounded-xl bg-gray-50 px-3 overflow-hidden">
                <Text className="text-gray-400 mr-2">🔒</Text>
                <TextInput
                  className="flex-1 py-3.5 text-gray-800"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  placeholderTextColor="#9CA3AF"
                />
              </View>
              <Text className="text-xs text-gray-500 mt-1 ml-1">Password must be at least 6 characters</Text>
            </View>
            
            <View>
              <Text className="text-gray-700 mb-2 font-medium ml-1">Confirm Password</Text>
              <View className="flex-row items-center border border-gray-200 rounded-xl bg-gray-50 px-3 overflow-hidden">
                <Text className="text-gray-400 mr-2">🔒</Text>
                <TextInput
                  className="flex-1 py-3.5 text-gray-800"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>
            
            <TouchableOpacity
              className="bg-gradient-to-r from-blue-600 to-blue-700 py-4 rounded-xl mt-4 shadow-md"
              onPress={handleSignup}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="black" />
              ) : (
                <Text className="text-black text-center font-bold text-lg">Create Account</Text>
              )}
            </TouchableOpacity>
          </View>
          
          {/* Terms and Conditions */}
          <View className="mt-6">
            <Text className="text-center text-xs text-gray-500">By signing up, you agree to our Terms of Service and Privacy Policy</Text>
          </View>
          
          {/* Login Link */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-gray-600">Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text className="text-blue-600 font-bold">Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}