
import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  RefreshControl
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDelivery } from '../contexts/DeliveryContext';

const DeliveryHistoryScreen = () => {
  const { deliveryHistory, todayEarnings, weeklyEarnings } = useDelivery();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    // In real app, fetch updated history from API
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Ionicons
          key={i}
          name={i <= rating ? 'star' : 'star-outline'}
          size={14}
          color="#FFD700"
        />
      );
    }
    return stars;
  };

  const HistoryCard = ({ delivery }) => (
    <View className="bg-white rounded-xl p-4 mx-4 mb-3 shadow-sm border border-gray-100">
      {/* Header */}
      <View className="flex-row justify-between items-start mb-3">
        <View>
          <Text className="font-semibold text-lg text-gray-900">
            {delivery.customerName}
          </Text>
          <Text className="text-gray-600 text-sm">
            Order #{delivery.orderId}
          </Text>
        </View>
        <View className="items-end">
          <Text className="text-green-600 font-bold text-lg">
            ${delivery.totalEarnings.toFixed(2)}
          </Text>
          <View className="flex-row">
            {renderStars(delivery.rating)}
          </View>
        </View>
      </View>

      {/* Details */}
      <View className="flex-row justify-between items-center mb-2">
        <View className="flex-row items-center">
          <Ionicons name="calendar" size={16} color="#6b7280" />
          <Text className="text-gray-600 ml-2">
            {formatDate(delivery.date)}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="time" size={16} color="#6b7280" />
          <Text className="text-gray-600 ml-2">
            {delivery.time}
          </Text>
        </View>
      </View>

      <View className="flex-row justify-between items-center">
        <View className="flex-row items-center">
          <Ionicons name="navigate" size={16} color="#6b7280" />
          <Text className="text-gray-600 ml-2">
            {delivery.distance}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Ionicons name="cash" size={16} color="#6b7280" />
          <Text className="text-gray-600 ml-2">
            Fee: ${delivery.deliveryFee.toFixed(2)}
            {delivery.tip > 0 && ` + $${delivery.tip.toFixed(2)} tip`}
          </Text>
        </View>
      </View>
    </View>
  );

  const EarningsCard = ({ title, amount, icon, color }) => (
    <View className={`${color} rounded-xl p-4 flex-1 mx-2 shadow-sm`}>
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-white text-2xl font-bold">
            ${amount.toFixed(2)}
          </Text>
          <Text className="text-white opacity-90 text-sm mt-1">
            {title}
          </Text>
        </View>
        <Ionicons name={icon} size={32} color="white" />
      </View>
    </View>
  );

  if (deliveryHistory.length === 0) {
    return (
      <ScrollView 
        className="flex-1 bg-gray-50"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
      >
        <View className="items-center px-6">
          <Ionicons name="time-outline" size={80} color="#9ca3af" />
          <Text className="text-xl font-semibold text-gray-900 mt-4 mb-2">
            No Delivery History
          </Text>
          <Text className="text-gray-600 text-center">
            Complete your first delivery to see it here.
          </Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView 
      className="flex-1 bg-gray-50"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      showsVerticalScrollIndicator={false}
    >
      {/* Earnings Summary */}
      <View className="px-4 pt-6 pb-4">
        <Text className="text-xl font-bold text-gray-900 mb-4">
          Earnings Summary
        </Text>
        <View className="flex-row mb-6">
          <EarningsCard
            title="Today"
            amount={todayEarnings}
            icon="wallet"
            color="bg-green-500"
          />
          <EarningsCard
            title="This Week"
            amount={weeklyEarnings}
            icon="trending-up"
            color="bg-blue-500"
          />
        </View>
      </View>

      {/* History Header */}
      <View className="px-4 pb-4">
        <View className="flex-row justify-between items-center">
          <Text className="text-xl font-bold text-gray-900">
            Delivery History
          </Text>
          <Text className="text-gray-600">
            {deliveryHistory.length} deliveries
          </Text>
        </View>
      </View>

      {/* History List */}
      {deliveryHistory.map((delivery) => (
        <HistoryCard key={delivery.id} delivery={delivery} />
      ))}

      {/* Bottom padding */}
      <View className="h-8" />
    </ScrollView>
  );
};

export default DeliveryHistoryScreen;
