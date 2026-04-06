/*
jokes_list.tsx
Xinxu Chen (chenxin@bu.edu)

This file defines the Joke List screen for the DadJokes app.
It shows a list of jokes from the REST API.
*/

import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { styles } from '../../assets/my_styles';

type Joke = {
  id: number;
  joke_text: string;
  contributor: string;
  created_at: string;
};

const JOKES_URL = 'https://cs-webapps.bu.edu/chenxin/dadjokes/api/jokes';

export default function JokeListScreen() {
  const [jokes, setJokes] = useState<Joke[]>([]);
  const [loading, setLoading] = useState(true);

  const loadJokes = async () => {
    try {
      const response = await fetch(JOKES_URL);
      const data = await response.json();
      setJokes(data);
    } catch (error) {
      console.log('Error loading jokes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJokes();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.smallText}>Loading jokes...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.listContainer}>
      {jokes.map((joke) => (
        <View key={joke.id} style={styles.listCard}>
          <Text style={styles.jokeText}>{joke.joke_text}</Text>
          <Text style={styles.smallText}>added by {joke.contributor}</Text>
        </View>
      ))}
    </ScrollView>
  );
}