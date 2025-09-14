import {
  Dimensions,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFavorites } from '../../components/favouritesContext';

type ParamList = {
  NewsScreen: {
    item: any;
  };
};
const { width, height } = Dimensions.get('screen');

const NewsScreen = () => {
  const { favorites, addToFavorites, removeFromFavorites } = useFavorites();
  const route = useRoute<RouteProp<ParamList, 'NewsScreen'>>();
  const navigation = useNavigation();
  const { item } = route.params;
  //const [news, setNews] = useState([]);
  //const [bookmarked, setBookmarked] = useState(false);
  //const [isFavorite, setIsFavorite] = useState(false);
  const isFavorite = favorites.some(fav => fav.url === item.url);
  //   useEffect(() => {
  //     getNews();
  //   }, []);

  //   const getNews = async () => {
  //     try {
  //       const URL = `https://newsdata.io/api/1/latest?apikey=pub_7fc97fd465a34a4db2fdcfe0318804d9&id=${id}`;
  //       const response = await axios.get(URL);
  //       console.log(response.data.results);
  //       if (response && response.data) {
  //         setNews(response.data.results);
  //         setIsLoading(false);
  //       }
  //     } catch (err: any) {
  //       console.log('Error while fetching breaking news', err.message);
  //     }
  //   };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          style={{ marginRight: 15 }}
          onPress={() => {
            isFavorite ? removeFromFavorites(item) : addToFavorites(item);
          }}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={isFavorite ? 'red' : 'black'}
          />
        </TouchableOpacity>
      ),
    });
  }, [navigation, isFavorite]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.itemContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
        {item.urlToImage && (
          <Image
            source={{ uri: item.urlToImage }}
            style={styles.image}
            resizeMode="cover"
          />
        )}

        {item.author && <Text style={styles.content}>By : {item.author}</Text>}

        <Text style={styles.content}>{item.content}</Text>
        <TouchableOpacity
          style={styles.content}
          onPress={() => {
            Linking.openURL(item.url).catch(err =>
              console.error('Failed to open URL:', err),
            );
          }}
        >
          <Text style={{ color: 'blue' }}>
            View for more details:{item.url}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default NewsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  itemContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
    marginHorizontal: 10,
    marginBottom: 20,
  },
  image: {
    width: width - 20,
    height: 250,
    borderRadius: 20,
    marginBottom: 20,
  },
  description: {
    fontSize: 14,
    fontWeight: '600',
    color: 'black',
    marginHorizontal: 10,
    marginBottom: 20,
  },
  content: {
    fontSize: 14,
    fontWeight: '400',
    color: 'black',
    marginHorizontal: 10,
    marginBottom: 20,
  },
});
