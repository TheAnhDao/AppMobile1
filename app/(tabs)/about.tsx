import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image } from 'expo-image';
import { Stack } from 'expo-router';
import React from "react";
import { StyleSheet } from "react-native";

export default function AboutScreen() {
  return (
    <ParallaxScrollView
          headerBackgroundColor={{ light: '#db2017', dark: '#eeff00ff' }}
          headerImage={
            <Image
            source={require('@/assets/images/download.png')}
            style={styles.reactLogo}
            />
        }>
        <Stack.Screen options={{ title: 'Về chúng tôi' }} />
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Cửa Hàng CAR TOYS</ThemedText>
      </ThemedView>
      <ThemedView>
        <ThemedText style={styles.sectionTitle}>Giới thiệu</ThemedText>
        <ThemedText style={styles.sectionText}>
          Chào mừng bạn đến với CAR TOYS - thiên đường đồ chơi mô hình và xe điều khiển!
          Chúng tôi tự hào là điểm đến lý tưởng cho những người đam mê mô hình,
          mang đến bộ sưu tập đa dạng từ các dòng xe cổ điển đến siêu xe hiện đại.
          Mỗi sản phẩm đều được chọn lọc kỹ lưỡng, đảm bảo chất lượng và an toàn.
        </ThemedText>
        <>
            <Image
            source={require('@/assets/images/images2.jpg')}
            style={styles.image1}
            />
        </>
        <ThemedText style={styles.sectionTitle}>Sứ mệnh của chúng tôi</ThemedText>
        <ThemedText style={styles.sectionText}>
          Sứ mệnh của chúng tôi là mang lại niềm vui và sự sáng tạo cho mọi lứa tuổi
          thông qua những món đồ chơi chất lượng. Chúng tôi tin rằng mỗi chiếc xe mô hình
          không chỉ là một món đồ chơi, mà còn là một tác phẩm nghệ thuật, là niềm đam mê
          và là cầu nối giữa các thế hệ.
        </ThemedText>
        <>
            <Image
            source={require('@/assets/images/trecon1.jpg')}
            style={styles.image1}
            />
        </>
        <ThemedText style={styles.sectionTitle}>Thông tin liên hệ</ThemedText>
        <ThemedText style={styles.sectionText}>
          Địa chỉ: 123 Đường ABC, Quận 1, TP. Hồ Chí Minh
        </ThemedText>
        <ThemedText style={styles.sectionText}>
          Điện thoại: 090-123-4567
        </ThemedText>
        <ThemedText style={styles.sectionText}>
          Email: contact@cartoys.com
        </ThemedText>
      </ThemedView>  
    </ParallaxScrollView>    
  );
}

const styles = StyleSheet.create({
  reactLogo: {
    height: 178,
    width: '100%',
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  titleContainer: {
    padding: 15,
    alignItems: 'center',
  },
  image1:{
    height: 178,
    width: '100%',
    bottom: 0,
    left: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 5,
    color: '#db2017',
  },
  sectionText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 10,
    color: '#333',
  },
});
