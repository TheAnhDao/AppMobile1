// app/category/[id].tsx
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Stack, useLocalSearchParams } from "expo-router";
import { FlatList, StyleSheet } from "react-native";

interface Product {
  id: string;
  name: string;
  price: string;
  image: any;
}

export default function CategoryProductsScreen() {
  // Lấy tham số 'id' từ URL
  const { id } = useLocalSearchParams(); 
  
  // Dựa vào 'id', bạn sẽ gọi API hoặc lọc dữ liệu để hiển thị
  // các sản phẩm thuộc danh mục đó.
  const filteredProducts: Product[] = [];

  return (
    <ThemedView style={styles.container}>
      {/* Tùy chỉnh tiêu đề màn hình */}
      <Stack.Screen options={{ title: `Sản phẩm danh mục: ${id}` }} />
      {/* Hiển thị danh sách sản phẩm đã lọc */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ThemedText>{item.name}</ThemedText>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
});