import { useEffect, useState } from "react";
import { View, Text, Image, FlatList, Button } from "react-native";
import { db } from "../../firebaseconfig";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";

export default function Feed({ navigation }: any) {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("dataCriacao", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(lista);
    });

    return unsubscribe;
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <Button
        title="Novo Post"
        onPress={() => navigation.navigate("NewPost")}
      />

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 12 }}>
            <Image
              source={{ uri: item.imagemUrl }}
              style={{ width: "100%", height: 250, borderRadius: 10 }}
            />
            <Text style={{ marginTop: 8, fontSize: 16 }}>{item.legenda}</Text>
          </View>
        )}
      />
    </View>
  );
}
