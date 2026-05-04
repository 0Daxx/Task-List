import Colors from "@/constants/Colors";
import React from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
// import
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { TASKS } from "./components/Task";
import Header from "./components/Header";
import DateSelector from "./components/DateSelector";
import FilterTab from "./components/FilterTab";
import { FilterOptions } from "@/constants/tasks";
import TaskCard from "./components/TaskCard";

const App = () => {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = React.useState<FilterOptions>("All");
  return (
    // <SafeAreaProvider>
    // <SafeAreaView>
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* <View style={style.container } > */}
      {/* Top */}
      <View>
        <StatusBar style="light" />
        {/* <Image
          source={require("../assets/icons/back.png")}
          style={styles.image}
        /> */}
        <Text style={styles.text}> Todays Task </Text>

        {/* <Image
          source={require("../assets/icons/back.png")}
          style={styles.image} /> */}

        <FlatList
          data={TASKS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => < TaskCard task={item} /> }
          ListHeaderComponent={
            <>
              <Header /> 
              {/* Date Selector */}
              <DateSelector />
              {/* FilterTabs */}
              <FilterTab selected={activeFilter} onSelect={setActiveFilter} />
            </>
          }
          contentContainerStyle={styles.list}
        />
      </View>
    </View>
  );
};
{
  /* </SafeAreaView> */
}
{
  /* </SafeAreaProvider> */
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    // paddingTop: `${inset}`
    backgroundColor: Colors.background,
  },
  list: {
    padding: 10
  },  
  text: {
    color: "white",
  },
  image: {
    // height: "10%",
    width: "15%",
    height: "30%",
    resizeMode: "contain",
    // color: "black",
    // backgroundColor: "white",

    // minWidth: "200%"
  },
});

export default App;
