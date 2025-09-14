import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Animated from 'react-native-reanimated';

type Props = {
  item: any;
  paginationIndex?: number;
};
const PaginationComponent = ({ item, paginationIndex }: Props) => {
  return (
    <View style={styles.container}>
      {item.map((_: any, index: number) => (
        <Animated.View
          style={[
            styles.dot,
            {
              backgroundColor:
                index === paginationIndex ? 'black' : 'lightgray',
            },
          ]}
          key={index}
        />
      ))}
    </View>
  );
};

export default PaginationComponent;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    backgroundColor: '#333',
    height: 8,
    width: 8,
    borderRadius: 8,
    marginHorizontal: 2,
  },
});
