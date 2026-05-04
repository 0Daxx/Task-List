import { useState } from "react";
import {
  Alert,
  Button,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInput,
  StyleSheet,
  View,
  Image,
  StatusBar,
  FlatList,
} from "react-native";

import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const Index = () => {
  const pressMe = () => {
    Alert.alert("button clicked");
  };
  const [isDark, setIsDark] = useState(false);
  const toggleIsDark = () => {
    setIsDark(!isDark);
  };

  const DATA = [
    { id: "1", title: "first" },
    { id: "2", title: "first" },
    { id: "3", title: "first" },
    { id: "4", title: "first" },
    { id: "5", title: "first" },
  ];

  type ItemProps = { title: string };
  const Item = ({ title }: ItemProps) => (
    <View style={styles.item}>
      <Text style={styles.title}> {title} </Text>
    </View>
  );
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View
          style={{
            // flex: 3 ,
            justifyContent: "center",
            alignItems: "center",
            // gap:
            // backgroundColor: "blue",
          }}>
          {/* Flatlist  */}
          <FlatList
            data={DATA}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <Item title={item.title} />}
            horizontal
          />
          <Text> Hello world , hehe </Text>
          <Image
            source={{
              uri: "https://reactnative.dev/img/tiny_logo.png",
            }}
            style={{
              height: 150,
              width: 150,
              borderRadius: 4,
              borderColor: "red",
              resizeMode: "stretch",
            }}
          />

          <Button title="Click me " onPress={pressMe} />
          <View>
            <Switch
              style={{
                backgroundColor: isDark ? "black" : "red", // the backgroundColor property expects a string value, but the ternary expression is returning an object. Instead, use the conditional operator to return a string value.
              }}
              value={isDark}
              onValueChange={toggleIsDark}
            />
          </View>

          {/* PRess  */}
          <Pressable
            style={{ marginBottom: 24, marginTop: 24 }}
            onPress={() => {
              Alert.alert("pressed me carefully ");
            }}
            onLongPress={() => {
              Alert.alert("long pressed ");
            }}>
            <Text> press me </Text>
          </Pressable>

          {/* <View> */}
          {/* </View> */}

          <ScrollView>
            <TextInput
              style={{
                minWidth: 100,
                maxWidth: 120,
                overflow: "hidden",
                borderWidth: 3,
              }}
              numberOfLines={4}
            />
          </ScrollView>
          <ScrollView style={{ backgroundColor: "orange" }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Text style={{ fontSize: 24 }} key={i}>
                hello {i}
              </Text>
            ))}
          </ScrollView>
          {/* </View> */}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },
  item: {
    backgroundColor: "#f9c2ff",
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 32,
  },
});

export default Index;
/*
View -> div 
*/
