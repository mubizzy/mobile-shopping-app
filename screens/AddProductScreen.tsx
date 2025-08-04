import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, SafeAreaView, StatusBar, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { supabase } from '../lib/supabase';

type ProductFormData = {
  name: string;
  price: string;
  description: string;
  image: string;
};

export default function AddProductScreen() {
  const navigation = useNavigation<any>();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    price: '',
    description: '',
    image: '📦', // Default emoji
  });

  const updateFormField = (field: keyof ProductFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isFormValid = () => {
    return (
      formData.name.trim() !== '' && 
      formData.price.trim() !== '' && 
      !isNaN(parseFloat(formData.price)) &&
      formData.description.trim() !== ''
    );
  };

  // Function to check if table exists and show instructions
  const checkAndCreateTable = async () => {
    try {
      Alert.alert(
        'Table Not Found', 
        'The products table does not exist in your Supabase project. Please run the SQL in supabase-schema.sql to create it.',
        [{ text: 'OK' }]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleSubmit = async () => {
    if (!isFormValid()) {
      Alert.alert('Validation Error', 'Please fill all required fields with valid data');
      return;
    }

    try {
      setLoading(true);
      
      const productData = {
        name: formData.name.trim(),
        price: parseFloat(formData.price),
        description: formData.description.trim(),
        image: formData.image,
      };

      const { data, error } = await supabase
        .from('products')
        .insert(productData)
        .select();

      if (error) {
        // Check if the error is about missing table
        if (error.message && error.message.includes('could not find the table')) {
          await checkAndCreateTable();
          return;
        }
        throw error;
      }

      Alert.alert(
        'Success', 
        'Product added successfully',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error: any) {
      Alert.alert('Error adding product', error.message);
    } finally {
      setLoading(false);
    }
  };

  // Array of emoji options for product images
  const emojiOptions = ['📱', '💻', '⌚', '🎧', '📷', '🎮', '📦', '🛒', '👕', '👟', '🧢', '👜'];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
      
      {/* Header */}
      <View className="bg-white px-4 pt-12 pb-4 shadow-sm">
        <View className="flex-row justify-between items-center">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-800">Add New Product</Text>
          <View style={{ width: 20 }} />
        </View>
      </View>
      
      <ScrollView className="flex-1 p-4">
        {/* Product Image Selection */}
        <View className="mb-6 items-center">
          <View className="bg-gray-100 w-24 h-24 rounded-full items-center justify-center mb-4">
            <Text className="text-5xl">{formData.image}</Text>
          </View>
          
          <Text className="font-medium text-gray-700 mb-2">Select Product Image</Text>
          <View className="flex-row flex-wrap justify-center">
            {emojiOptions.map((emoji, index) => (
              <TouchableOpacity 
                key={index}
                className={`m-2 p-2 rounded-full ${formData.image === emoji ? 'bg-blue-100 border-2 border-blue-500' : 'bg-gray-100'}`}
                onPress={() => updateFormField('image', emoji)}
              >
                <Text className="text-2xl">{emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {/* Form Fields */}
        <View className="mb-4">
          <Text className="font-medium text-gray-700 mb-2">Product Name *</Text>
          <TextInput
            className="bg-white p-4 rounded-xl border border-gray-200"
            placeholder="Enter product name"
            value={formData.name}
            onChangeText={(text) => updateFormField('name', text)}
          />
        </View>
        
        <View className="mb-4">
          <Text className="font-medium text-gray-700 mb-2">Price *</Text>
          <TextInput
            className="bg-white p-4 rounded-xl border border-gray-200"
            placeholder="Enter price"
            keyboardType="decimal-pad"
            value={formData.price}
            onChangeText={(text) => updateFormField('price', text)}
          />
        </View>
        
        <View className="mb-6">
          <Text className="font-medium text-gray-700 mb-2">Description *</Text>
          <TextInput
            className="bg-white p-4 rounded-xl border border-gray-200"
            placeholder="Enter product description"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            value={formData.description}
            onChangeText={(text) => updateFormField('description', text)}
          />
        </View>
        
        {/* Submit Button */}
        <TouchableOpacity 
          className={`py-4 rounded-xl ${isFormValid() ? 'bg-blue-600' : 'bg-gray-400'}`}
          onPress={handleSubmit}
          disabled={!isFormValid() || loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-center">Add Product</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}