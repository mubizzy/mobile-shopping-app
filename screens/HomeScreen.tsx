import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, StatusBar, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../lib/store/authStore';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const { user, signOut } = useAuthStore();

  
  // Sample product data
  const featuredProducts = [
    { id: 1, name: 'Wireless Headphones', price: 129.99, discount: '15% OFF', image: '🎧' },
    { id: 2, name: 'Smart Watch', price: 199.99, discount: '10% OFF', image: '⌚' },
    { id: 3, name: 'Bluetooth Speaker', price: 79.99, discount: '20% OFF', image: '🔊' },
    { id: 4, name: 'Laptop Backpack', price: 59.99, discount: '', image: '🎒' },
  ];

  const categories = [
    { id: 1, name: 'Electronics', icon: '📱', color: 'bg-blue-100' },
    { id: 2, name: 'Clothing', icon: '👕', color: 'bg-green-100' },
    { id: 3, name: 'Home', icon: '🏠', color: 'bg-yellow-100' },
    { id: 4, name: 'Books', icon: '📚', color: 'bg-purple-100' },
    { id: 5, name: 'Sports', icon: '⚽', color: 'bg-red-100' },
    { id: 6, name: 'Beauty', icon: '💄', color: 'bg-pink-100' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
      
      {/* Header */}
      <View className="bg-white px-4 pt-12 pb-4 shadow-sm">
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-2xl font-bold text-blue-800">ShopApp</Text>
            <Text className="text-gray-500 text-xs">{user?.email}</Text>
          </View>
          <View className="flex-row space-x-4">
            <TouchableOpacity className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
              <Text className="text-xl">🔔</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
              onPress={() => navigation.navigate('Cart')}
            >
              <Text className="text-xl">🛒</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Search Bar */}
        <TouchableOpacity className="bg-gray-100 rounded-full flex-row items-center px-4 py-2 mt-4">
          <Text className="text-gray-400 mr-2">🔍</Text>
          <Text className="text-gray-400">Search products...</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Welcome Banner */}
        <View className="mx-4 mt-4 bg-gradient-to-r from-blue-500 to-blue-700 rounded-3xl p-5 shadow-md">
          <View className="w-3/4">
            <Text className="text-white text-xs font-semibold mb-1">SPECIAL OFFER</Text>
            <Text className="text-white text-xl font-bold mb-2">Welcome to ShopApp!</Text>
            <Text className="text-blue-100 mb-3">Get 20% off your first purchase with code: WELCOME20</Text>
            <TouchableOpacity className="bg-white py-2 px-4 rounded-full self-start">
              <Text className="text-blue-700 font-bold">Shop Now</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Categories */}
        <View className="mt-6 px-4">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-800">Categories</Text>
            <TouchableOpacity>
              <Text className="text-blue-600 font-medium">See All</Text>
            </TouchableOpacity>
          </View>
          
          <View className="flex-row flex-wrap justify-between">
            {categories.map((category) => (
              <TouchableOpacity 
                key={category.id}
                className={`${category.color} rounded-2xl p-4 w-[31%] mb-3 items-center shadow-sm`}
              >
                <Text className="text-3xl mb-1">{category.icon}</Text>
                <Text className="font-medium text-gray-800 text-sm">{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {/* Featured Products */}
        <View className="mt-6 px-4 ">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-800">Featured Products</Text>
            <TouchableOpacity onPress={() => navigation.navigate('ProductList')}>
              <Text className="text-blue-600 font-medium">Products</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={{ paddingRight: 20 }}
          >
            {featuredProducts.map((product) => (
              <TouchableOpacity 
                key={product.id}
                className="bg-white rounded-2xl mr-4 shadow-md overflow-hidden w-40"
              >
                <View className="bg-gray-100 h-32 items-center justify-center">
                  <Text className="text-5xl">{product.image}</Text>
                  {product.discount ? (
                    <View className="absolute top-2 right-2 bg-red-500 rounded-full px-2 py-1">
                      <Text className="text-white text-xs font-bold">{product.discount}</Text>
                    </View>
                  ) : null}
                </View>
                <View className="p-3">
                  <Text className="font-medium text-gray-800" numberOfLines={1}>{product.name}</Text>
                  <Text className="text-blue-600 font-bold mt-1">${product.price}</Text>
                  <View className="flex-row items-center mt-1">
                    <Text className="text-yellow-500 text-xs">★★★★★</Text>
                    <Text className="text-gray-500 text-xs ml-1">5.0</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
      
      {/* Bottom Navigation */}
      <View className="bg-white py-3 px-6 flex-row justify-between items-center shadow-lg border-t border-gray-100">
        <TouchableOpacity className="items-center">
          <Text className="text-xl">🏠</Text>
          <Text className="text-xs text-blue-600 font-medium">Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="items-center">
          <Text className="text-xl">🔍</Text>
          <Text className="text-xs text-gray-500">Search</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="items-center">
          <Text className="text-xl">❤️</Text>
          <Text className="text-xs text-gray-500">Wishlist</Text>
        </TouchableOpacity>
        
        <TouchableOpacity className="items-center" onPress={signOut}>
          <Text className="text-xl">👤</Text>
          <Text className="text-xs text-gray-500">Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}