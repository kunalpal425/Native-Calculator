import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Stack } from "expo-router";

export default function App() {
  const [displayValue, setDisplayValue] = useState("");

  const appendValue = (value) => {
    setDisplayValue((prev) => prev + value);
  };

  const clearDisplay = () => {
    setDisplayValue("");
  };

  const backspace = () => {
    setDisplayValue((prev) => prev.slice(0, -1));
  };

  const calculateResult = () => {
    try {
      const result = eval(displayValue);
      setDisplayValue(result.toString());
    } catch (error) {
      setDisplayValue("Error");
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: "Calculator" }} />

      <View style={styles.container}>
        <Text style={styles.header}>Calculator App</Text>

        <TextInput
          style={styles.input}
          value={displayValue}
          editable={false}
          placeholder="0"
        />

        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.btn, styles.redBtn]}
            onPress={clearDisplay}
          >
            <Text style={styles.btnText}>AC</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.orangeBtn]}
            onPress={backspace}
          >
            <Text style={styles.btnText}>⌫</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("%")}
          >
            <Text style={styles.btnText}>%</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("/")}
          >
            <Text style={styles.btnText}>÷</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("7")}
          >
            <Text style={styles.btnText}>7</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("8")}
          >
            <Text style={styles.btnText}>8</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("9")}
          >
            <Text style={styles.btnText}>9</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("*")}
          >
            <Text style={styles.btnText}>×</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("4")}
          >
            <Text style={styles.btnText}>4</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("5")}
          >
            <Text style={styles.btnText}>5</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("6")}
          >
            <Text style={styles.btnText}>6</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("-")}
          >
            <Text style={styles.btnText}>−</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("1")}
          >
            <Text style={styles.btnText}>1</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("2")}
          >
            <Text style={styles.btnText}>2</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("3")}
          >
            <Text style={styles.btnText}>3</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("+")}
          >
            <Text style={styles.btnText}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue("0")}
          >
            <Text style={styles.btnText}>0</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => appendValue(".")}
          >
            <Text style={styles.btnText}>.</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.equalBtn]}
            onPress={calculateResult}
          >
            <Text style={styles.btnText}>=</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text>Name: Kunal Pal</Text>
          <Text>Email: kunalpal@gmail.com</Text>
          <Text>Description: My First React Native Calculator App</Text>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },

  header: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },

  input: {
    height: 80,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    fontSize: 28,
    textAlign: "right",
    paddingHorizontal: 15,
    backgroundColor: "#f2f2f2",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  btn: {
    width: 75,
    height: 75,
    borderRadius: 10,
    backgroundColor: "#eaeaea",
    justifyContent: "center",
    alignItems: "center",
  },

  btnText: {
    fontSize: 24,
    fontWeight: "bold",
  },

  redBtn: {
    backgroundColor: "#ff6b6b",
  },

  orangeBtn: {
    backgroundColor: "#ffa94d",
  },

  equalBtn: {
    backgroundColor: "#74c0fc",
    flex: 1,
    marginLeft: 15,
  },

  card: {
    marginTop: 30,
    padding: 15,
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
  },
});