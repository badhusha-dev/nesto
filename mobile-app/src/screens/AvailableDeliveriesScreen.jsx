
import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  RefreshControl,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDelivery } from '../contexts/DeliveryContext';

const AvailableDeliveriesScreen = ({ navigation }) => {
  const { 
    availableDeliveries, 
    acceptDelivery, 
    refreshAvailableDeliveries,
    activeDelivery
  } = useDelivery();

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    refreshAvailableDeliveries();
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleAcceptDelivery = (deliveryId) => {
    if (activeDelivery) {
      Alert.alert(
        'Active Delivery',
        'You already have an active delivery. Please complete it first.',
        [{ text: 'OK' }]
      );
      return;
    }

    Alert.alert(
      'Accept Delivery',
      'Are you sure you want to accept this delivery?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Accept',
          onPress: () => {
            acceptDelivery(deliveryId);
            Alert.alert('Success', 'Delivery accepted! Check the Active tab.');
          }
        }
      ]
    );
  };

  const DeliveryCard = ({ delivery }) => (
    <View className="bg-white rounded-xl p-4 mx-4 mb-4 shadow-sm border border-gray-100">
      {/* Header */}
      <View className="flex-row justify-between items-start mb-3">
        <View>
          <Text className="font-bold text-lg text-gray-900">
            {delivery.customerName}
          </Text>
          <Text className="text-gray-600">
            Order #{delivery.orderId}
          </Text>
        </View>
        <View className="bg-green-100 px-3 py-1 rounded-full">
          <Text className="text-green-800 font-semibold text-sm">
            ${delivery.deliveryFee.toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Restaurant Info */}
      <View className="flex-row items-center mb-2">
        <Ionicons name="restaurant" size={16} color="#6b7280" />
        <Text className="text-gray-600 ml-2">
          {delivery.restaurantName}
        </Text>
      </View>

      {/* Customer Address */}
      <View className="flex-row items-start mb-3">
        <Ionicons name="location" size={16} color="#6b7280" style={{ marginTop: 2 }} />
        <Text className="text-gray-600 ml-2 flex-1">
          {delivery.customerAddress}
        </Text>
      </View>

      {/* Distance and Time */}
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <Ionicons name="navigate" size={16} color="#6b7280" />
          <Text className="text-gray-600 ml-1">
            {delivery.distance}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="time" size={16} color="#6b7280" />
          <Text className="text-gray-600 ml-1">
            {delivery.estimatedTime}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="card" size={16} color="#6b7280" />
          <Text className="text-gray-600 ml-1">
            ${delivery.totalAmount.toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Items */}
      <View className="mb-4">
        <Text className="text-gray-500 text-sm mb-1">Items:</Text>
        {delivery.items.map((item, index) => (
          <Text key={index} className="text-gray-600 text-sm">
            • {item}
          </Text>
        ))}
      </View>

      {/* Accept Button */}
      <TouchableOpacity
        onPress={() => handleAcceptDelivery(delivery.id)}
        className="bg-coral-500 rounded-lg py-3 items-center"
      >
        <Text className="text-white font-semibold text-lg">
          Accept Delivery
        </Text>
      </TouchableOpacity>
    </View>
  );

  if (availableDeliveries.length === 0) {
    return (
      <ScrollView 
        className="flex-1 bg-gray-50"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
      >
        <View className="items-center px-6">
          <Ionicons name="bicycle-outline" size={80} color="#9ca3af" />
          <Text className="text-xl font-semibold text-gray-900 mt-4 mb-2">
            No Available Deliveries
          </Text>
          <Text className="text-gray-600 text-center mb-6">
            Pull down to refresh and check for new delivery opportunities.
          </Text>
          <TouchableOpacity
            onPress={onRefresh}
            className="bg-coral-500 px-6 py-3 rounded-lg"
          >
            <Text className="text-white font-semibold">
              Refresh
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Active delivery warning */}
      {activeDelivery && (
        <View className="bg-orange-100 border-orange-500 border-l-4 p-4 mx-4 mt-4 rounded">
          <Text className="text-orange-800 font-semibold">
            You have an active delivery in progress
          </Text>
          <Text className="text-orange-700 text-sm">
            Complete your current delivery before accepting new ones.
          </Text>
        </View>
      )}

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 16 }}
      >
        {/* Header */}
        <View className="px-4 mb-4">
          <Text className="text-2xl font-bold text-gray-900 mb-2">
            Available Deliveries
          </Text>
          <Text className="text-gray-600">
            {availableDeliveries.length} orders available near you
          </Text>
        </View>

        {/* Delivery Cards */}
        {availableDeliveries.map((delivery) => (
          <DeliveryCard key={delivery.id} delivery={delivery} />
        ))}

        {/* Refresh instruction */}
        <View className="px-4 mt-4 mb-8">
          <Text className="text-center text-gray-500 text-sm">
            Pull down to refresh for new deliveries
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default AvailableDeliveriesScreen;
