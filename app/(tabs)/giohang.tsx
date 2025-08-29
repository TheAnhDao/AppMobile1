import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image } from 'expo-image';
import { VideoView, useVideoPlayer } from "expo-video";
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CartItem {
    id: string;
    name: string;
    price: number;
    image: any;
    quantity: number;
}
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
        <ThemedText type="title">Giỏ hàng</ThemedText>
      </ThemedView>
    </View>
  );
const initialCart: CartItem[] = [
    {
        id: "1",
        name: "Xe mô hình Ferrari",
        price: 350000,
        image: require("@/assets/images/download.png"),
        quantity: 1
    },
    {
        id: "2",
        name: "Xe cảnh sát điều khiển",
        price: 450000,
        image: require("@/assets/images/download2.png"),
        quantity: 2
    },
];

const formatCurrency = (amount: number) => {
    return `${amount.toLocaleString('vi-VN')}đ`;
};

export default function CartScreen() {
    const [cartItems, setCartItems] = useState(initialCart);

    const handleQuantityChange = (id: string, newQuantity: number) => {
        if (newQuantity <= 0) {
            setCartItems(cartItems.filter(item => item.id !== id));
        } else {
            setCartItems(
                cartItems.map(item =>
                    item.id === id ? { ...item, quantity: newQuantity } : item
                )
            );
        }
    };

    const totalAmount = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const renderItem = ({ item }: { item: CartItem }) => (
        <View style={styles.cartItemContainer}>
            <Image source={item.image} style={styles.productImage} contentFit="cover" />
            <View style={styles.itemDetails}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>{formatCurrency(item.price)}</Text>
            </View>
            <View style={styles.quantityControl}>
                <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => handleQuantityChange(item.id, item.quantity - 1)}
                >
                    <Text style={styles.buttonText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => handleQuantityChange(item.id, item.quantity + 1)}
                >
                    <Text style={styles.buttonText}>+</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderFooter = () => (
        <View style={styles.footerContainer}>
            <View style={styles.totalContainer}>
                <Text style={styles.totalText}>Tổng cộng:</Text>
                <Text style={styles.totalAmount}>{formatCurrency(totalAmount)}</Text>
            </View>
            <TouchableOpacity
                style={styles.checkoutButton}
                onPress={() => alert('Thanh toán thành công!')}
            >
                <Text style={styles.checkoutButtonText}>Thanh toán ngay</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={cartItems}
                ListHeaderComponent={renderHeader}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                ListFooterComponent={renderFooter}
                ListEmptyComponent={<Text style={styles.emptyCartText}>Giỏ hàng của bạn đang trống.</Text>}
            />
        </View>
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
  searchInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    cartItemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 10,
        marginVertical: 5,
        marginHorizontal: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    productImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
    },
    itemDetails: {
        flex: 1,
        marginLeft: 10,
    },
    productName: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    productPrice: {
        fontSize: 14,
        color: 'green',
        marginTop: 5,
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    quantityButton: {
        backgroundColor: '#ddd',
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    quantityText: {
        fontSize: 16,
        marginHorizontal: 10,
    },
    footerContainer: {
        padding: 20,
        backgroundColor: '#fff',
        marginTop: 10,
        borderTopWidth: 1,
        borderColor: '#eee',
        alignItems: 'center',
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 15,
    },
    totalText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    totalAmount: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#db2017',
    },
    checkoutButton: {
        backgroundColor: '#db2017',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 10,
        width: '90%',
        alignItems: 'center',
    },
    checkoutButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    emptyCartText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#777',
    }
});