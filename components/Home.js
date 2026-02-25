import React from "react";
import { View, Button } from "react-native";
import styles from "./Styles";

const items = [
  { title: "First Item", content: "First Item Content", stock: 1 },
  { title: "Second Item", content: "Second Item Content", stock: 0 },
  { title: "Third Item", content: "Third Item Content", stock: 200 },
];

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <Button
          key={index}
          title={item.title}
          onPress={() => navigation.navigate("Details", item)}
        />
      ))}
    </View>
  );
}