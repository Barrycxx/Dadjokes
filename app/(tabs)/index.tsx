/*
index.tsx
Xinxu Chen (chenxin@bu.edu)

This file defines the Index screen for the DadJokes app.
It shows one random joke and one random picture from the REST API.
*/

import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, Text, View } from 'react-native';
import { styles } from '../../assets/my_styles';

type Joke = {
  id: number;
  joke_text: string;
  contributor: string;
  created_at: string;
};

type Picture = {
  id: number;
  image_url: string;
  contributor: string;
  created_at: string;
};

const JOKE_URL = 'https://cs-webapps.bu.edu/chenxin/dadjokes/api/random';
const PICTURE_URL = 'https://cs-webapps.bu.edu/chenxin/dadjokes/api/random_picture';

export default function IndexScreen() {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [picture, setPicture] = useState<Picture | null>(null);
  const [loading, setLoading] = useState(true);

  const loadRandomContent = async () => {
    try {
      setLoading(true);

      const jokeResponse = await fetch(JOKE_URL);
      const jokeData = await jokeResponse.json();

      const pictureResponse = await fetch(PICTURE_URL);
      const pictureData = await pictureResponse.json();

      setJoke(jokeData);
      setPicture(pictureData);
    } catch (error) {
      console.log('Error loading random joke or picture:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRandomContent();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.smallText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {joke ? (
          <>
            <Text style={styles.jokeText}>{joke.joke_text}</Text>

            {picture ? (
              <Image source={{ uri: picture.image_url }} style={styles.image} />
            ) : null}

            <Text style={styles.smallText}>added by {joke.contributor}</Text>
          </>
        ) : (
          <Text style={styles.smallText}>Could not load joke.</Text>
        )}
      </View>

      <Pressable style={styles.button} onPress={loadRandomContent}>
        <Text style={styles.buttonText}>Tell me another!</Text>
      </Pressable>
    </View>
  );
}