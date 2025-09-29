import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
} from "react-native";

// === ProfileScreen Component (Task 3) ===
const ProfileScreen = ({ name, email, imageUrl }) => {
  const handleEditProfile = () => {
    Alert.alert("Edit Profile", "This would open profile editing!");
  };

  return (
    <View style={styles.profileContainer}>
      <Image source={{ uri: imageUrl }} style={styles.profileImage} />
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.email}>{email}</Text>
      <TouchableOpacity style={styles.button} onPress={handleEditProfile}>
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  );
};

// === Counter Component (Task 4) ===
const Counter = ({ incrementLabel, decrementLabel }) => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Counter</Text>
      <Text style={styles.count}>{count}</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonText}>{incrementLabel}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => setCount(count - 1)}
        >
          <Text style={styles.buttonText}>{decrementLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// === Toggle Component (Task 4) ===
const ToggleText = ({ label }) => {
  const [visible, setVisible] = useState(true);

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Toggle</Text>
      <TouchableOpacity
        style={styles.smallButton}
        onPress={() => setVisible(!visible)}
      >
        <Text style={styles.buttonText}>{label}</Text>
      </TouchableOpacity>
      {visible && <Text style={styles.toggleText}>Hello! You toggled me </Text>}
    </View>
  );
};

// === Jokes Component (Task 5) ===
const JokeFetcher = () => {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchJoke = async () => {
    try {
      setLoading(true);
      setError(null);
      setJoke(null);

      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );
      if (!response.ok) throw new Error("Failed to fetch joke");

      const data = await response.json();
      setJoke(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Random Joke</Text>
      <TouchableOpacity style={styles.smallButton} onPress={fetchJoke}>
        <Text style={styles.buttonText}>Get Joke</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#007BFF" />}
      {error && <Text style={{ color: "red", marginTop: 10 }}>⚠️ {error}</Text>}
      {joke && (
        <View style={{ marginTop: 10 }}>
          <Text style={styles.jokeSetup}>{joke.setup}</Text>
          <Text style={styles.jokePunchline}>{joke.punchline}</Text>
        </View>
      )}
    </View>
  );
};

// === Main App (Combined Tasks 3, 4, 5) ===
export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Task 3: Profile */}
      <ProfileScreen
        name="Bryan Copper"
        email="brcopper@gmail.com"
        imageUrl="https://randomuser.me/api/portraits/men/32.jpg"
      />

      {/* Task 4: Counter and Toggle */}
      <Counter incrementLabel="Increase" decrementLabel="Decrease" />
      <ToggleText label="Show/Hide Text" />

      {/* Task 5: Joke Fetcher */}
      <JokeFetcher />
    </ScrollView>
  );
}

// === Styles ===
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f5f5f5",
    flexGrow: 1,
    alignItems: "center",
  },
  profileContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: "#333",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#222",
  },
  email: {
    fontSize: 16,
    marginBottom: 15,
    color: "#555",
  },
  button: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  count: {
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
  },
  smallButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginHorizontal: 5,
    marginTop: 10,
  },
  toggleText: {
    fontSize: 16,
    marginTop: 15,
    color: "#333",
  },
  jokeSetup: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 5,
    textAlign: "center",
  },
  jokePunchline: {
    fontSize: 16,
    color: "#007BFF",
    fontStyle: "italic",
    textAlign: "center",
  },
});
