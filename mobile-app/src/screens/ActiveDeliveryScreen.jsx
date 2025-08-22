
import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  Alert,
  Linking
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDelivery } from '../contexts/DeliveryContext';

const ActiveDeliveryScreen = () => {
  const { 
    activeDelivery, 
    updateDeliveryStage, 
    completeDelivery, 
    cancelDelivery 
  } = useDelivery();

  const handleStageUpdate = (newStage) => {
    updateDeliveryStage(newStage);
  };

  const handleCompleteDelivery = () => {
    Alert.alert(
      'Complete Delivery',
      'Mark this delivery as completed?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Complete',
          onPress: () => {
            // In a real app, you might ask for rating/tip input
            completeDelivery(5, 3.00); // 5-star rating, $3 tip
            Alert.alert('Success', 'Delivery completed! Great job!');
          }
        }
      ]
    );
  };

  const handleCancelDelivery = () => {
    Alert.alert(
      'Cancel Delivery',
      'Are you sure you want to cancel this delivery? It will be returned to available deliveries.',
      [
        { text: 'No', style: 'cancel' },
        { 
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            cancelDelivery();
            Alert.alert('Cancelled', 'Delivery has been cancelled.');
          }
        }
      ]
    );
  };

  const handleCallCustomer = () => {
    if (activeDelivery?.customerPhone) {
      Linking.openURL(`tel:${activeDelivery.customerPhone}`);
    }
  };

  const getStageInfo = (stage) => {
    const stages = {
      going_to_restaurant: {
        title: 'Going to Restaurant',
        description: 'Head to the restaurant to pick up the order',
        icon: 'restaurant',
        color: 'bg-orange-500',
        nextStage: 'at_restaurant',
        nextButton: 'Arrived at Restaurant'
      },
      at_restaurant: {
        title: 'At Restaurant',
        description: 'Waiting for the order to be ready',
        icon: 'time',
        color: 'bg-yellow-500',
        nextStage: 'picked_up',
        nextButton: 'Order Picked Up'
      },
      picked_up: {
        title: 'Order Picked Up',
        description: 'Delivering to customer',
        icon: 'bicycle',
        color: 'bg-blue-500',
        nextStage: 'delivered',
        nextButton: 'Delivered'
      }
    };
    return stages[stage] || stages.going_to_restaurant;
  };

  if (!activeDelivery) {
    return (
      <ScrollView className="flex-1 bg-gray-50">
        <View className="flex-1 justify-center items-center px-6">
          <Ionicons name="bicycle-outline" size={80} color="#9ca3af" />
          <Text className="text-xl font-semibold text-gray-900 mt-4 mb-2">
            No Active Delivery
          </Text>
          <Text className="text-gray-600 text-center">
            Accept a delivery from the Available tab to get started.
          </Text>
        </View>
      </ScrollView>
    );
  }

  const stageInfo = getStageInfo(activeDelivery.stage);

  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* Status Header */}
      <View className={`${stageInfo.color} px-6 py-8 rounded-b-3xl`}>
        <View className="items-center">
          <View className="w-16 h-16 bg-white rounded-full items-center justify-center mb-4">
            <Ionicons name={stageInfo.icon} size={32} color={stageInfo.color.replace('bg-', '#')} />
          </View>
          <Text className="text-white text-xl font-bold mb-2">
            {stageInfo.title}
          </Text>
          <Text className="text-white opacity-90 text-center">
            {stageInfo.description}
          </Text>
        </View>
      </View>

      {/* Order Details */}
      <View className="mx-6 mt-6 bg-white rounded-xl p-4 shadow-sm">
        <Text className="text-lg font-bold text-gray-900 mb-3">
          Order Details
        </Text>
        
        <View className="border-b border-gray-200 pb-3 mb-3">
          <Text className="text-gray-600 text-sm">Order Number</Text>
          <Text className="text-gray-900 font-semibold">
            #{activeDelivery.orderId}
          </Text>
        </View>

        <View className="border-b border-gray-200 pb-3 mb-3">
          <Text className="text-gray-600 text-sm">Customer</Text>
          <Text className="text-gray-900 font-semibold">
            {activeDelivery.customerName}
          </Text>
          <Text className="text-gray-600">
            {activeDelivery.customerPhone}
          </Text>
        </View>

        <View className="border-b border-gray-200 pb-3 mb-3">
          <Text className="text-gray-600 text-sm mb-1">Items</Text>
          {activeDelivery.items.map((item, index) => (
            <Text key={index} className="text-gray-900">
              • {item}
            </Text>
          ))}
        </View>

        <View className="flex-row justify-between">
          <View>
            <Text className="text-gray-600 text-sm">Total Amount</Text>
            <Text className="text-gray-900 font-semibold">
              ${activeDelivery.totalAmount.toFixed(2)}
            </Text>
          </View>
          <View>
            <Text className="text-gray-600 text-sm">Delivery Fee</Text>
            <Text className="text-green-600 font-semibold">
              ${activeDelivery.deliveryFee.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>

      {/* Restaurant Details */}
      <View className="mx-6 mt-4 bg-white rounded-xl p-4 shadow-sm">
        <View className="flex-row items-center mb-2">
          <Ionicons name="restaurant" size={20} color="#6b7280" />
          <Text className="text-lg font-bold text-gray-900 ml-2">
            Restaurant
          </Text>
        </View>
        <Text className="text-gray-900 font-semibold">
          {activeDelivery.restaurantName}
        </Text>
        <Text className="text-gray-600">
          {activeDelivery.restaurantAddress}
        </Text>
      </View>

      {/* Delivery Address */}
      <View className="mx-6 mt-4 bg-white rounded-xl p-4 shadow-sm">
        <View className="flex-row items-center mb-2">
          <Ionicons name="location" size={20} color="#6b7280" />
          <Text className="text-lg font-bold text-gray-900 ml-2">
            Delivery Address
          </Text>
        </View>
        <Text className="text-gray-900 font-semibold">
          {activeDelivery.customerName}
        </Text>
        <Text className="text-gray-600">
          {activeDelivery.customerAddress}
        </Text>
      </View>

      {/* Map Placeholder */}
      <View className="mx-6 mt-4 bg-white rounded-xl p-4 shadow-sm">
        <Text className="text-lg font-bold text-gray-900 mb-3">
          Navigation
        </Text>
        <View className="bg-gray-100 h-40 rounded-lg items-center justify-center">
          <Ionicons name="map" size={48} color="#9ca3af" />
          <Text className="text-gray-500 mt-2">Map Integration</Text>
          <Text className="text-gray-400 text-sm">
            Google Maps / Apple Maps would go here
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View className="mx-6 mt-6 mb-8">
        {/* Primary Action Button */}
        {activeDelivery.stage !== 'delivered' && (
          <TouchableOpacity
            onPress={() => {
              if (stageInfo.nextStage === 'delivered') {
                handleCompleteDelivery();
              } else {
                handleStageUpdate(stageInfo.nextStage);
              }
            }}
            className={`${stageInfo.color} rounded-lg py-4 items-center mb-3`}
          >
            <Text className="text-white text-lg font-semibold">
              {stageInfo.nextButton}
            </Text>
          </TouchableOpacity>
        )}

        {/* Call Customer Button */}
        <TouchableOpacity
          onPress={handleCallCustomer}
          className="bg-green-600 rounded-lg py-4 items-center mb-3"
        >
          <View className="flex-row items-center">
            <Ionicons name="call" size={20} color="white" />
            <Text className="text-white text-lg font-semibold ml-2">
              Call Customer
            </Text>
          </View>
        </TouchableOpacity>

        {/* Cancel Button */}
        <TouchableOpacity
          onPress={handleCancelDelivery}
          className="border border-red-500 rounded-lg py-4 items-center"
        >
          <Text className="text-red-500 text-lg font-semibold">
            Cancel Delivery
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ActiveDeliveryScreen;
