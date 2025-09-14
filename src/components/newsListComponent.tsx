import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import LoadingComponent from './loadingComponent';
import { useNavigation } from '@react-navigation/native';

type Props = {
  newsList?: any[];
};
const NewsListComponent = ({ newsList }: Props) => {
  const navigation = useNavigation<any>();
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      {newsList?.length === 0 ? (
        <LoadingComponent size={'large'} color={'black'} />
      ) : (
        newsList?.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.itemContainer}
            onPress={() => navigation.navigate('NewsScreen', { item: item })}
          >
            <Image source={{ uri: item.urlToImage }} style={styles.itemImage} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemCategory}>{item.category}</Text>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <View style={styles.source_info}>
                <Text style={styles.sourceName}>{item.author}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
};

export default NewsListComponent;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginBottom: 25,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    marginBottom: 20,
  },
  itemInfo: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 10,
  },
  itemCategory: {
    fontSize: 12,
    color: 'darkgray',
    textTransform: 'capitalize',
  },
  itemTitle: {
    fontSize: 12,
    color: 'black',
    fontWeight: '600',
  },
  itemImage: {
    width: 90,
    height: 100,
    borderRadius: 20,
    marginRight: 10,
  },
  source_icon: {
    width: 15,
    height: 15,
    borderRadius: 10,
  },
  source_info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sourceName: {
    color: 'darkgray',
    fontSize: 10,
    fontWeight: '400',
  },
});
