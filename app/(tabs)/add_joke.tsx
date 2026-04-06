/*
add_joke.tsx
Xinxu Chen (chenxin@bu.edu)

This file defines the Add Joke screen for the DadJokes app.
It lets the user submit a new joke to the REST API.
*/

import { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { styles } from '../../assets/my_styles';

const POST_URL = 'https://cs-webapps.bu.edu/chenxin/dadjokes/api/jokes';

export default function AddJokeScreen() {
  const [jokeText, setJokeText] = useState('');
  const [contributor, setContributor] = useState('');

  const submitJoke = async () => {
    if (!jokeText.trim() || !contributor.trim()) {
      Alert.alert('Missing information', 'Please fill in both fields.');
      return;
    }

    const newJoke = {
      joke_text: jokeText,
      contributor: contributor,
    };

    console.log('Submitting joke:', newJoke);

    try {
      const response = await fetch(POST_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newJoke),
      });

      const data = await response.json();
      console.log('Response:', data);

      if (response.ok) {
        Alert.alert('Success', 'Joke added successfully.');
        setJokeText('');
        setContributor('');
      } else {
        Alert.alert('Error', 'Could not add joke.');
      }
    } catch (error) {
      console.log('Error submitting joke:', error);
      Alert.alert('Error', 'Something went wrong while submitting.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.inputLabel}>What's your Joke?</Text>
        <TextInput
          style={styles.multilineInput}
          multiline
          value={jokeText}
          onChangeText={setJokeText}
          placeholder="Joke"
        />

        <Text style={styles.inputLabel}>Contributed by</Text>
        <TextInput
          style={styles.textInput}
          value={contributor}
          onChangeText={setContributor}
          placeholder="Your Name"
        />

        <Pressable style={styles.button} onPress={submitJoke}>
          <Text style={styles.buttonText}>Add Joke</Text>
        </Pressable>
      </View>
    </View>
  );
}