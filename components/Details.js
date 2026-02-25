import React, { useLayoutEffect } from "react";
import { View, Text, Button } from "react-native";
import styles from "./Styles";

export default function Details({ route, navigation }) {
  const { title, content, stock } = route.params;

  useLayoutEffect(() => {
    navigation.setOptions({
      title: title,
      headerRight: () => (
        <Button
          title="Buy"
          onPress={() => alert("Purchased!")}
          disabled={stock === 0}
        />
      ),
    });
  }, [navigation, title, stock]);

  return (
    <View style={styles.container}>
      <Text>{content}</Text>
      <Text>Stock: {stock}</Text>
    </View>
  );
}