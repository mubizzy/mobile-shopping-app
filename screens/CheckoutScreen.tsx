import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, StatusBar, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCartStore } from '../lib/store/cartStore';
import { useAuthStore } from '../lib/store/authStore';

export default function CheckoutScreen() {
  const navigation = useNavigation<any>();
  const { items, getTotal, checkout } = useCartStore();
  const { user } = useAuthStore();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handlePlaceOrder = async () => {
    if (items.length === 0) {
      Alert.alert('Cart Empty', 'Please add items to your cart before checkout');
      return;
    }
    
    setIsProcessing(true);
    
    try {
      const { success, error } = await checkout();
      
      if (success) {
        Alert.alert(
          'Order Placed!', 
          'Your order has been successfully placed.',
          [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
        );
      } else {
        // Check if it's a database setup error
        if (error?.message && error.message.includes('Database tables not set up')) {
          Alert.alert(
            'Database Setup Required', 
            'The necessary database tables are not set up. Please follow these steps:\n\n' +
            '1. Log in to your Supabase dashboard\n' +
            '2. Go to the SQL Editor\n' +
            '3. Copy the SQL from the supabase-schema.sql file in your project\n' +
            '4. Run the SQL in the editor to create the required tables\n' +
            '5. Try again after the tables are created',
            [{ text: 'OK' }]
          );
        } else {
          Alert.alert('Error', error?.message || 'Failed to place order. Please try again.');
        }
      }
    } catch (error: any) {
      Alert.alert('Error', error?.message || 'An unexpected error occurred');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
      
      {/* Header */}
      <View className="bg-white px-4 pt-12 pb-4 shadow-sm">
        <View className="flex-row justify-between items-center">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-800">Checkout</Text>
          <View style={{ width: 24 }} />
        </View>
      </View>
      
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        {/* Order Summary */}
        <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <Text className="text-lg font-bold text-gray-800 mb-4">Order Summary</Text>
          
          {items.map((item) => (
            <View key={item.id} className="flex-row justify-between mb-3">
              <Text className="text-gray-600">{item.name} x{item.quantity}</Text>
              <Text className="font-medium">${(item.price * item.quantity).toFixed(2)}</Text>
            </View>
          ))}
          
          <View className="border-t border-gray-200 my-3 pt-3">
            <View className="flex-row justify-between">
              <Text className="text-gray-600 font-medium">Subtotal</Text>
              <Text className="font-medium">${getTotal().toFixed(2)}</Text>
            </View>
            
            <View className="flex-row justify-between mt-2">
              <Text className="text-gray-600 font-medium">Shipping</Text>
              <Text className="font-medium">$0.00</Text>
            </View>
            
            <View className="flex-row justify-between mt-2">
              <Text className="text-gray-600 font-medium">Tax</Text>
              <Text className="font-medium">$0.00</Text>
            </View>
            
            <View className="flex-row justify-between mt-3 pt-3 border-t border-gray-200">
              <Text className="text-gray-800 font-bold">Total</Text>
              <Text className="text-xl font-bold text-blue-600">${getTotal().toFixed(2)}</Text>
            </View>
          </View>
        </View>
        
        {/* Customer Information */}
        <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <Text className="text-lg font-bold text-gray-800 mb-4">Customer Information</Text>
          
          <View className="mb-3">
            <Text className="text-gray-600 mb-1">Email</Text>
            <Text className="font-medium">{user?.email}</Text>
          </View>
          
          <View className="mb-3">
            <Text className="text-gray-600 mb-1">User ID</Text>
            <Text className="font-medium">{user?.id}</Text>
          </View>
        </View>
        
        {/* Payment Method */}
        <View className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <Text className="text-lg font-bold text-gray-800 mb-4">Payment Method</Text>
          
          <View className="bg-gray-100 p-3 rounded-lg border border-gray-200">
            <Text className="text-center text-gray-600">Demo Mode - No actual payment will be processed</Text>
          </View>
        </View>
      </ScrollView>
      
      {/* Place Order Button */}
      <View className="bg-white p-4 shadow-lg">
        <TouchableOpacity 
          className={`py-3 rounded-lg items-center ${isProcessing ? 'bg-blue-400' : 'bg-blue-600'}`}
          onPress={handlePlaceOrder}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <View className="flex-row items-center">
              <ActivityIndicator size="small" color="#ffffff" />
              <Text className="text-white font-bold text-lg ml-2">Processing...</Text>
            </View>
          ) : (
            <Text className="text-white font-bold text-lg">Place Order</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}