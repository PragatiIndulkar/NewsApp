import { StatusBar, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchContainer from '../../components/searchContainer';
import axios from 'axios';
import LoadingComponent from '../../components/loadingComponent';
import NewsListComponent from '../../components/newsListComponent';
import debounce from 'lodash/debounce';
import { useFocusEffect } from '@react-navigation/native';
const SearchNewsScreen = () => {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // useEffect(() => {
  //   getNews();
  // }, []);
  useFocusEffect(
    React.useCallback(() => {
      // Reset search when screen gains focus
      setSearchQuery('');
      setNews([]);
      setIsLoading(false);
    }, []),
  );
  // const getNews = async () => {
  //   try {
  //     if (!searchQuery) return;
  //     setIsLoading(true);
  //     const URL = `https://newsapi.org/v2/everything?q=${searchQuery}&apiKey=445efc35e1b84df89576b7d9cae305f5`;
  //     console.log(URL);
  //     const response = await axios.get(URL);
  //     console.log('breaking news', response.data.articles);
  //     if (response && response.data) {
  //       setNews(response.data.articles);
  //       setIsLoading(false);
  //     }
  //   } catch (err: any) {
  //     console.log('Error while fetching breaking news', err.message);
  //   }
  // };
  // const demoData = {
  //   status: 'ok',
  //   totalResults: 31,
  //   articles: [
  //     {
  //       source: { id: 'the-washington-post', name: 'The Washington Post' },
  //       author: 'Kareem Fahim, Louisa Loveluck, Heidi Levine, Lior Soroka',
  //       title:
  //         'Israel threatens ‘enemies everywhere’ after strike against Hamas in Qatar - The Washington Post',
  //       description:
  //         'Qatar’s prime minister, Mohammed bin Abdulrahman al-Thani, said in an interview with CNN that the Israeli strike in Doha was “state terror.”',
  //       url: 'https://www.washingtonpost.com/world/2025/09/10/israel-qatar-strike-hamas/',
  //       urlToImage:
  //         'https://www.washingtonpost.com/wp-apps/imrs.php?src=https://arc-anglerfish-washpost-prod-washpost.s3.amazonaws.com/public/INRXJL26XFIEXFEBZUBDASQ4LI.jpg&w=1440',
  //       publishedAt: '2025-09-11T06:09:24Z',
  //       content:
  //         'DOHA, Qatar A day after blasts boomed through Qatars usually quiet capital, ...',
  //     },
  //     {
  //       source: { id: 'al-jazeera-english', name: 'Al Jazeera English' },
  //       author: 'Yashraj Sharma',
  //       title:
  //         'Poland shoots down Russian drones: Will NATO enter war in Ukraine? - Al Jazeera',
  //       description:
  //         'Poland to invoke article 4 of the NATO treaty, calling for consultation within the alliance over security.',
  //       url: 'https://www.aljazeera.com/news/2025/9/10/poland-shoots-down-russian-drones-will-nato-enter-war-in-ukraine',
  //       urlToImage:
  //         'https://www.aljazeera.com/wp-content/uploads/2025/09/2025-09-10T084330Z_958348507_RC2WOGAEJ33K_RTRMADP_3_UKRAINE-CRISIS-POLAND-ATTACK-1757494160.jpg?resize=1920%2C1440',
  //       publishedAt: '2025-09-11T05:15:00Z',
  //       content:
  //         'Polish and NATO forces scrambled to intercept Russian drones which entered Polands airspace early on Tuesday night ...',
  //     },
  //     // Add the other articles here similarly
  //   ],
  // };

  const debouncedSearch = useRef(
    debounce(async text => {
      if (!text) {
        setNews([]);
        setIsLoading(false);
        return;
      }
      // setNews(demoData.articles);
      // setIsLoading(false);
      const URL = `https://newsapi.org/v2/everything?q=${text}&apiKey=445efc35e1b84df89576b7d9cae305f5`;
      axios
        .get(URL)
        .then(res => {
          setNews(res.data.articles);
          setIsLoading(false);
        })
        .catch(err => console.log('Error : getVideos api error' + err));
    }, 500),
  ).current;

  const handleChange = text => {
    setIsLoading(true);
    setSearchQuery(text);
    debouncedSearch(text);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" />
      <SearchContainer onChangeText={handleChange} searchQuery={searchQuery} />
      {isLoading ? (
        <LoadingComponent size="large" color="black" />
      ) : searchQuery === '' ? (
        <View style={styles.itemContainer}>
          <Text style={styles.text}>Search For News Articles</Text>
        </View>
      ) : news.length === 0 ? (
        <View style={styles.itemContainer}>
          <Text style={styles.text}>No News Found</Text>
        </View>
      ) : (
        <NewsListComponent newsList={news} />
      )}
    </SafeAreaView>
  );
};

export default SearchNewsScreen;

const styles = StyleSheet.create({
  container: { backgroundColor: 'white', flex: 1 },
  itemContainer: { flex: 1, marginTop: 20 },
  text: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    color: 'darkgray',
  },
});
