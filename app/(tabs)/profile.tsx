import ParallaxScrollView from '@/components/ParallaxScrollView';
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { VideoView, useVideoPlayer } from "expo-video";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  const [name, setName] = useState("Đào Thế Anh");
  const [email, setEmail] = useState("theanh55@example.com");
  const [isEditing, setIsEditing] = useState(false);

  const [tempName, setTempName] = useState(name);
  const [tempEmail, setTempEmail] = useState(email);

  const handleSave = () => {
    setName(tempName);
    setEmail(tempEmail);
    setIsEditing(false);
  };

  const player = useVideoPlayer(require("@/assets/images/video.mp4"), (player) => {
  player.play(); // Tự động play
  });

  return (
    <ParallaxScrollView
          headerBackgroundColor={{ light: '#db2017', dark: '#eeff00ff' }}
          headerImage={
            <VideoView
              player={player}
              style={{ width: "100%", height: 300 }}
              allowsFullscreen
              allowsPictureInPicture
              contentFit="cover"
            />
          }>
      <View style={styles.container}>
      {/* Avatar với khung + glow */}
      <View style={styles.avatarWrapper}>
        <Image
          source={require('@/assets/images/avatar.jpg')}
          style={styles.avatar}
          contentFit="cover"
        />
      </View>

      {isEditing ? (
        <>
          <TextInput
            style={styles.input}
            value={tempName}
            onChangeText={setTempName}
            placeholder="Enter your name"
          />
          <TextInput
            style={styles.input}
            value={tempEmail}
            onChangeText={setTempEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
          />

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "green" }]}
              onPress={handleSave}
            >
              <Ionicons name="save-outline" size={20} color="white" />
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, { backgroundColor: "gray" }]}
              onPress={() => setIsEditing(false)}
            >
              <Ionicons name="close-outline" size={20} color="white" />
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{email}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setTempName(name);
              setTempEmail(email);
              setIsEditing(true);
            }}
          >
            <Ionicons name="create-outline" size={20} color="white" />
            <Text style={styles.buttonText}>Edit Profile</Text>
          </TouchableOpacity>
        </>
      )}
    </View>    
          
    </ParallaxScrollView>
    
    
  );
}

const styles = StyleSheet.create({
  reactLogo: {
    height: 219,
    width: "100%",
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 5,
    backgroundColor: "#ffffffff",
  },
  avatarWrapper: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: "#3cff32ff", // màu viền
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#fff",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  email: {
    fontSize: 16,
    color: "#777",
    marginBottom: 20,
  },
  input: {
    width: "80%",
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginVertical: 8,
    backgroundColor: "white",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4a90e2",
    padding: 12,
    borderRadius: 10,
    marginVertical: 8,
    marginHorizontal: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    marginLeft: 10,
  },
  row: {
    flexDirection: "row",
    marginTop: 10,
  },
});
