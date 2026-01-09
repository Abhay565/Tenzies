import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {

const [selectedNum, setSelectedNum] = useState([]);

  const chunkArray = (arr, size) => {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  };
  const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 2];
  const columns = chunkArray(data, 2);
  return (
    <View style={styles.mainContainer}>
      <View style={styles.constainer}>
        <View style={styles.titleContainer}>
          <Text style={styles.text}>Tenzies</Text>
        </View>
        <View style={styles.innerConatainer}>
          <Text style={styles.innerText}>
            Roll untill the dice are the same. Click each die to freeze it at
            its current value between rolls
          </Text>
        </View>
        <FlatList
          data={columns}
          horizontal
          keyExtractor={(_, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item,index }) => (
            <View style={styles.column}>
              {item.map((num: any) => (
                <TouchableOpacity
                  key={index}
                  style={num === selectedNum ? [styles.touchableListItem, {backgroundColor: "#7fe75cff"}] : styles.touchableListItem}
                  // onDoubleClick={() => {
                  //   setSelectedNum([]);
                  //   console.log("deselected",selectedNum);
                  // }}
                  onPress={() => {
                    if (selectedNum.length >1 ) {
                    console.log("already selected",selectedNum.push(num));
                    } else {
                      setSelectedNum(num);
                      console.log("selected",selectedNum);
                    }
                  }}
                >
                  <Text style={styles.touchableText}>{num}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Roll</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0b2434",
  },
  constainer: {
    height: "50%",
    width: "85%",
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
  },
  titleContainer: {
    marginTop: 16,
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "600",
    color: "#120909ff",
  },
  innerConatainer: {
    marginTop: 16,
    alignItems: "center",
    marginHorizontal: 8,
    marginBottom: 16,
  },
  column: {
    justifyContent: "space-between",
    gap: 4,
    marginHorizontal: 4,
  },
  innerText: {
    fontSize: 16,
    fontWeight: "400",
    color: "#120909ff",
    textAlign: "center",
  },
  button: {
    marginHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: "#5035ff",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 32,
    marginBottom: 16,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "500",
    color: "white",
  },
  touchableListItem: {
    width: 30,
    height: 30,
    margin: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 8,
    shadowOpacity: 0,
    shadowOffset: { width: 2, height: 2 },
  },
  touchableText: {
    fontSize: 24,
    fontWeight: "600",
    color: "black",
  },
});
