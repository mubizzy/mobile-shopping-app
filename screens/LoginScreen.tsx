import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useAuthStore } from '../lib/store/authStore';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { signIn } = useAuthStore();
  
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    setLoading(true);
    
    try {
      const { error } = await signIn(email, password);
      
      if (error) {
        Alert.alert('Login Error', error.message);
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
            <Text className="text-gray-500 text-center mt-2">Sign in to continue shopping sa</Text>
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
            </View>
            
            <TouchableOpacity className="items-end">
              <Text className="text-blue-600 font-medium">Forgot Password?</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              className="bg-gradient-to-r from-blue-600 to-blue-700 py-4 rounded-xl mt-2 shadow-md"
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-black text-center font-bold text-lg">Sign In</Text>
              )}
            </TouchableOpacity>
          </View>
          
          {/* Social Login Options */}
          <View className="mt-8">
            <Text className="text-center text-gray-500 mb-4">Or sign in with</Text>
            <View className="flex-row justify-center space-x-4">
              <TouchableOpacity className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-md">
                <Text className="text-2xl">G</Text>
              </TouchableOpacity>
              <TouchableOpacity className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-md">
                <Text className="text-2xl">f</Text>
              </TouchableOpacity>
              <TouchableOpacity className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-md">
                <Text className="text-2xl">in</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Sign Up Link */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-gray-600">Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
              <Text className="text-blue-600 font-bold">Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}