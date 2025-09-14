import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { SharedValue } from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import { Link, useNavigation } from '@react-navigation/native';

type Props = {
  slideItem: any;
  index: number;
};

const { width, height } = Dimensions.get('screen');

const SlideItemComponent = ({ slideItem, index }: Props) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('NewsScreen', { item: slideItem })}
    >
      <View style={styles.itemWrapper} key={slideItem.article_id}>
        <Image source={{ uri: slideItem.urlToImage }} style={styles.image} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.background}
        >
          <View style={styles.source_info}>
            {/* {slideItem.source_icon && (
              <Image
                source={{ uri: slideItem.source_icon }}
                style={styles.source_icon}
              />
            )} */}
            <Text style={styles.sourceName}>{slideItem.author}</Text>
          </View>
          <Text style={styles.sourceName}>{slideItem.title}</Text>
        </LinearGradient>
      </View>
    </TouchableOpacity>
  );
};

export default SlideItemComponent;

const styles = StyleSheet.create({
  itemWrapper: {
    position: 'relative',
    width: width,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  image: {
    width: width - 40,
    height: 200,
    borderRadius: 20,
  },
  background: {
    position: 'absolute',
    left: 20,
    right: 0,
    top: 0,
    width: width - 40,
    height: 200,
    borderRadius: 20,
    justifyContent: 'flex-end',
    padding: 20,
  },
  source_icon: {
    width: 25,
    height: 25,
    borderRadius: 20,
  },
  source_info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 5,
  },
  sourceName: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
