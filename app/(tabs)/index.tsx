import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image } from "expo-image";
import { Link } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import React from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

// Định nghĩa kiểu dữ liệu cho sản phẩm
interface Product {
  id: string;
  name: string;
  price: string;
  image: any; // Có thể thay bằng kiểu cụ thể nếu cần
}

// Danh sách sản phẩm mẫu
const products: Product[] = [
  { id: "1", name: "Xe mô hình Ferrari", price: "350.000đ", image: require("@/assets/images/xe1.jpg") },
  { id: "2", name: "Xe cảnh sát điều khiển", price: "450.000đ", image: require("@/assets/images/xe2.jpg") },
  { id: "3", name: "Xe đua Lamborghini", price: "390.000đ", image: require("@/assets/images/xe3.jpg") },
  { id: "4", name: "Xe tải đồ chơi", price: "280.000đ", image: require("@/assets/images/xe4.jpg") },
  { id: "5", name: "Xe mô hình Ferrari", price: "350.000đ", image: require("@/assets/images/xe1.jpg") },
  { id: "6", name: "Xe cảnh sát điều khiển", price: "450.000đ", image: require("@/assets/images/xe2.jpg") },
  { id: "7", name: "Xe đua Lamborghini", price: "390.000đ", image: require("@/assets/images/xe3.jpg") },
  { id: "8", name: "Xe tải đồ chơi", price: "280.000đ", image: require("@/assets/images/xe4.jpg") },
];

export default function HomeScreen({ navigation }: { navigation: any }) {
  const player = useVideoPlayer(require("@/assets/images/video.mp4"), (player) => {
    player.play();
  });

  const renderHeader = () => (
    <View>
      <VideoView
        player={player}
        style={{ width: "100%", height: 250 }}
        allowsFullscreen
        allowsPictureInPicture
        contentFit="cover"
      />
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">CAR TOYS</ThemedText>
      </ThemedView>
      <TextInput
        style={styles.searchInput}
        placeholder="Tìm kiếm sản phẩm..."
      />
    </View>
  );

  const renderItem = ({ item }: { item: Product }) => (
  <Link href={{ pathname: "/product/id", params: { id: item.id } }} asChild>
    <TouchableOpacity style={styles.card}>
      <Image source={item.image} style={styles.productImage} contentFit="cover" />
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productPrice}>{item.price}</Text>
      <TouchableOpacity style={styles.buyButton}>
        <Text style={styles.buyButtonText}>Xem chi tiết</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  </Link>
);
  const renderFooter = () => (
    <ThemedView style={styles.footerContainer}>
        <ThemedText type="defaultSemiBold" style={styles.footerTitle}>About</ThemedText>
        <ThemedText style={styles.footerText}>Shop đồ chơi mô hình chuyên cung cấp các sản phẩm chất lượng cao, đa dạng mẫu mã.</ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.footerTitle}>Địa chỉ</ThemedText>
        <ThemedText style={styles.footerText}>316 Nguyễn Lương Bằng, TP. Hải Phòng</ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.footerTitle}>Liên hệ</ThemedText>
        <ThemedText style={styles.footerText}>090-123-4567</ThemedText>
    </ThemedView>
  );

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      numColumns={2}
      renderItem={renderItem}
      ListHeaderComponent={renderHeader}
      ListFooterComponent={renderFooter}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "center",
    gap: 8,
    padding: 10,
  },
  container: {
    padding: 10,
    backgroundColor: "#fff",
  },
  searchInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    margin: 5,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImage: {
    width: 120,
    height: 100,
    borderRadius: 8,
    marginBottom: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 14,
    color: "green",
    marginBottom: 10,
  },
  buyButton: {
    backgroundColor: "#db2017",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  buyButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  footerContainer: {
    alignItems: 'center',
    padding: 20,
    marginTop: 20,
    borderTopWidth: 3,
    borderTopColor: '#ff0000ff',
    backgroundColor: '#eaff00ff',
  },
  footerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
    marginBottom: 5,
  },
  footerText: {
    fontSize: 20,
    color: '#666',
    lineHeight: 20,
  }
});

