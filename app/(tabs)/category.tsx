import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image } from "expo-image";
import { Link, Stack } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import React from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';

interface Category {
  id: string;
  name: string;
  image: any;
}

const categories: Category[] = [
  { id: "1", name: "Xe mô hình", image: require("@/assets/images/download.png") },
  { id: "2", name: "Máy bay điều khiển", image: require("@/assets/images/download2.png") },
  { id: "3", name: "Robot lắp ráp", image: require("@/assets/images/download3.jpg") },
  { id: "4", name: "Đồ chơi giáo dục", image: require("@/assets/images/avatar.jpg") },
];

export default function CategoryScreen() {
  const renderItem = ({ item }: { item: Category }) => (
    <Link href={{ pathname: "/category/id", params: { id: item.id } }} asChild>
      <TouchableOpacity style={styles.card}>
        <Image source={item.image} style={styles.categoryImage} contentFit="cover" />
        <ThemedText style={styles.categoryName}>{item.name}</ThemedText>
      </TouchableOpacity>
    </Link>
  );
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
          <ThemedText type="title">Danh mục</ThemedText>
        </ThemedView>
      </View>
    );

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ title: 'Danh mục',  headerBackTitle: '' }} />
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        numColumns={2}
        ListHeaderComponent={renderHeader}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </ThemedView>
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
    flex: 1,
    padding: 10,
  },
  listContainer: {
    justifyContent: 'space-between',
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
  categoryImage: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 8,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 10,
    textAlign: "center",
  },
});