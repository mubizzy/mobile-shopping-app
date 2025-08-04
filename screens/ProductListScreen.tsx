import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, SafeAreaView, StatusBar, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { supabase } from '../lib/supabase';
import { useCartStore } from '../lib/store/cartStore';

type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  created_at: string;
};

export default function ProductListScreen() {
  const navigation = useNavigation<any>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  // Function to check if table exists and create it if needed
  const checkAndCreateTable = async () => {
    try {
      // This is a workaround to check if the table exists
      // In a real app, you would handle this server-side
      Alert.alert(
        'Table Not Found', 
        'The products table does not exist in your Supabase project. Please run the SQL in supabase-schema.sql to create it.',
        [
          { 
            text: 'OK', 
            onPress: () => {
              // After creating the table, try fetching again
              fetchProducts();
            } 
          }
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        // Check if the error is about missing table
        if (error.message && error.message.includes('could not find the table')) {
          await checkAndCreateTable();
          return;
        }
        throw error;
      }

      if (data) {
        setProducts(data);
      }
    } catch (error: any) {
      Alert.alert('Error fetching products', error.message);
    } finally {
      setLoading(false);
    }
  };

  const openAddProductModal = () => {
    // @ts-ignore - We'll update the navigation types later
    navigation.navigate('AddProduct');
  };

  const handleAddToCart = (item: Product) => {
    addItem({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image || '📦'
    });
    
    Alert.alert('Added to Cart', `${item.name} has been added to your cart.`);
  };

  const renderProductItem = ({ item }: { item: Product }) => (
    <View className="bg-white rounded-2xl mb-4 shadow-md overflow-hidden">
      <View className="bg-gray-100 h-32 items-center justify-center">
        <Text className="text-5xl">{item.image || '📦'}</Text>
      </View>
      <View className="p-4">
        <Text className="font-medium text-gray-800 text-lg">{item.name}</Text>
        <Text className="text-blue-600 font-bold mt-1">${item.price.toFixed(2)}</Text>
        <Text className="text-gray-500 mt-1" numberOfLines={2}>{item.description}</Text>
        
        <TouchableOpacity 
          className="bg-blue-600 py-2 rounded-lg items-center mt-3"
          onPress={() => handleAddToCart(item)}
        >
          <Text className="text-white font-medium">Add to Cart</Text>
        </TouchableOpacity>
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
          <Text className="text-xl font-bold text-gray-800">Products</Text>
          <View className="flex-row">
            <TouchableOpacity 
              className="mr-4"
              onPress={() => navigation.navigate('Cart')}
            >
              <Text className="text-xl">🛒</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={openAddProductModal}>
              <Text className="text-blue-600 font-medium">Add New</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      
      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#4F46E5" />
        </View>
      ) : (
        <FlatList
          data={products}
          renderItem={renderProductItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View className="flex-1 justify-center items-center py-10">
              <Text className="text-xl">📦</Text>
              <Text className="text-gray-500 mt-2 text-center">No products found</Text>
              <TouchableOpacity 
                className="mt-4 bg-blue-600 py-2 px-4 rounded-full"
                onPress={openAddProductModal}
              >
                <Text className="text-white font-medium">Add Product</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}