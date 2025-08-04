import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, SafeAreaView, StatusBar, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCartStore } from '../lib/store/cartStore';

export default function CartScreen() {
  const navigation = useNavigation<any>();
  const { items, removeItem, updateQuantity, getTotal, clearCart, checkTablesExist } = useCartStore();
  const [isChecking, setIsChecking] = useState(false);
  
  const handleCheckout = async () => {
    if (items.length === 0) {
      Alert.alert('Cart Empty', 'Please add items to your cart before checkout');
      return;
    }
    
    setIsChecking(true);
    
    try {
      // Check if the required tables exist before proceeding
      const { exists, error } = await checkTablesExist();
      
      if (!exists) {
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
        return;
      }
      
      // Navigate to checkout screen
      navigation.navigate('Checkout');
    } catch (error: any) {
      Alert.alert('Error', error?.message || 'An unexpected error occurred');
    } finally {
      setIsChecking(false);
    }
  };
  
  const renderCartItem = ({ item }: { item: any }) => (
    <View className="bg-white rounded-lg mb-3 p-4 flex-row">
      <View className="h-16 w-16 bg-gray-100 rounded-lg items-center justify-center mr-3">
        <Text className="text-3xl">{item.image || '📦'}</Text>
      </View>
      
      <View className="flex-1 justify-between">
        <View>
          <Text className="font-medium text-gray-800">{item.name}</Text>
          <Text className="text-blue-600 font-bold">${item.price.toFixed(2)}</Text>
        </View>
        
        <View className="flex-row items-center justify-between mt-2">
          <View className="flex-row items-center">
            <TouchableOpacity 
              className="bg-gray-200 w-8 h-8 rounded-full items-center justify-center"
              onPress={() => {
                if (item.quantity > 1) {
                  updateQuantity(item.productId, item.quantity - 1);
                } else {
                  removeItem(item.productId);
                }
              }}
            >
              <Text className="text-lg font-bold">-</Text>
            </TouchableOpacity>
            
            <Text className="mx-3 font-medium">{item.quantity}</Text>
            
            <TouchableOpacity 
              className="bg-gray-200 w-8 h-8 rounded-full items-center justify-center"
              onPress={() => updateQuantity(item.productId, item.quantity + 1)}
            >
              <Text className="text-lg font-bold">+</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            className="ml-4"
            onPress={() => removeItem(item.productId)}
          >
            <Text className="text-red-500">Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
      
      {/* Header */}
      <View className="bg-white px-4 pt-12 pb-4 shadow-sm">
        <View className="flex-row justify-between items-center">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-800">Shopping Cart</Text>
          <TouchableOpacity onPress={clearCart}>
            <Text className="text-blue-600 font-medium">Clear</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <FlatList
        data={items}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center py-10">
            <Text className="text-5xl">🛒</Text>
            <Text className="text-gray-500 mt-4 text-center text-lg">Your cart is empty</Text>
            <TouchableOpacity 
              className="mt-4 bg-blue-600 py-2 px-6 rounded-full"
              onPress={() => navigation.navigate('ProductList')}
            >
              <Text className="text-white font-medium">Browse Products</Text>
            </TouchableOpacity>
          </View>
        }
      />
      
      {items.length > 0 && (
        <View className="bg-white p-4 shadow-lg">
          <View className="flex-row justify-between mb-4">
            <Text className="text-gray-600 font-medium">Total</Text>
            <Text className="text-xl font-bold text-blue-600">${getTotal().toFixed(2)}</Text>
          </View>
          
          <TouchableOpacity 
            className={`bg-blue-600 py-3 rounded-lg items-center ${isChecking ? 'opacity-70' : ''}`}
            onPress={handleCheckout}
            disabled={isChecking}
          >
            {isChecking ? (
              <View className="flex-row items-center">
                <ActivityIndicator size="small" color="#ffffff" />
                <Text className="text-white font-bold text-lg ml-2">Checking...</Text>
              </View>
            ) : (
              <Text className="text-white font-bold text-lg">Proceed to Checkout</Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}