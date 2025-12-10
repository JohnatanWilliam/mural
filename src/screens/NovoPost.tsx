import { useState } from "react";
import { View, TextInput, Button, Image, ActivityIndicator } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { storage, db } from "../../firebaseconfig";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export default function NewPost() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  }

  async function handlePost() {
    if (!imageUri || !caption) return;

    setIsUploading(true);

    const response = await fetch(imageUri);
    const blob = await response.blob();

    const filename = `${Date.now()}.jpg`;
    const storageRef = ref(storage, `atividade01/${filename}`);

    await uploadBytes(storageRef, blob);
    const downloadUrl = await getDownloadURL(storageRef);

    await addDoc(collection(db, "posts"), {
      imagemUrl: downloadUrl,
      legenda: caption,
      dataCriacao: serverTimestamp(),
    });

    setImageUri(null);
    setCaption("");
    setIsUploading(false);
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Escolher imagem" onPress={pickImage} />

      {imageUri && (
        <Image
          source={{ uri: imageUri }}
          style={{ width: "100%", height: 300, marginVertical: 20 }}
        />
      )}

      <TextInput
        placeholder="Digite a legenda"
        value={caption}
        onChangeText={setCaption}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          marginBottom: 20,
        }}
      />

      {isUploading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button
          title="Postar"
          onPress={handlePost}
          disabled={!imageUri || !caption}
        />
      )}
    </View>
  );
}
