// app/product/[id].tsx
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image } from "expo-image";
import { Stack, useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  image: any;
}

// Dữ liệu sản phẩm giả lập
const mockProducts: Product[] = [
  { 
    id: "1", 
    name: "Xe mô hình Ferrari", 
    price: "350.000đ", 
    description: "Xe mô hình tĩnh tỉ lệ 1:24, được làm từ hợp kim và nhựa cao cấp. Chi tiết sắc sảo, thích hợp để trưng bày hoặc làm quà tặng.", 
    image: require("@/assets/images/xe1.jpg") 
  },
  { 
    id: "2", 
    name: "Xe cảnh sát điều khiển", 
    price: "450.000đ", 
    description: "Xe điều khiển từ xa có đèn và còi hú, sử dụng sóng 2.4Ghz. Pin sạc dung lượng cao, chơi được 25 phút liên tục.", 
    image: require("@/assets/images/xe2.jpg") 
  },
  { 
    id: "3", 
    name: "Xe đua Lamborghini", 
    price: "390.000đ", 
    description: "Xe đua mô hình được thiết kế theo mẫu xe Lamborghini Aventador. Màu sắc nổi bật, lốp xe cao su, giúp xe bám đường tốt hơn.", 
    image: require("@/assets/images/xe3.jpg") 
  },
  { 
    id: "4", 
    name: "Xe tải đồ chơi", 
    price: "280.000đ", 
    description: "Xe tải đồ chơi cỡ lớn, có thể chở được nhiều vật dụng nhỏ. Chất liệu nhựa an toàn, không độc hại.", 
    image: require("@/assets/images/xe4.jpg") 
  },
];

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const product = mockProducts.find(p => p.id === id);

  if (!product) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Không tìm thấy sản phẩm!</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ title: product.name }} />
      <Image source={product.image} style={styles.productImage} contentFit="cover" />
      <View style={styles.infoContainer}>
        <ThemedText type="title" style={styles.productName}>{product.name}</ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.productPrice}>{product.price}</ThemedText>
        <ThemedText style={styles.descriptionTitle}>Mô tả sản phẩm:</ThemedText>
        <ThemedText style={styles.descriptionText}>{product.description}</ThemedText>
        
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => alert(`Đã thêm ${product.name} vào giỏ hàng!`)}
        >
          <Text style={styles.addButtonText}>Thêm vào giỏ hàng</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.buyButton}
          onPress={() => alert(`Chuyển đến trang thanh toán!`)}
        >
          <Text style={styles.buyButtonText}>Mua ngay</Text>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  productImage: {
    width: '100%',
    height: 300,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoContainer: {
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 20,
    color: 'green',
    marginBottom: 15,
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
    marginTop: 5,
  },
  addButton: {
    backgroundColor: '#2e86de',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buyButton: {
    backgroundColor: '#db2017',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});