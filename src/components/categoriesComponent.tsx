import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useRef, useState } from 'react';
import { CategoriesList } from '../constants/categoriesConstant';

type Props = {
  onCategoryChanged?: (category: string) => void;
};
const CategoriesComponent = ({ onCategoryChanged }: Props) => {
  const scrollRef = useRef<ScrollView>(null);
  const itemRef = useRef<TouchableOpacity[] | null[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSelectedCategory = (index: number) => {
    const selected = itemRef.current[index];
    setActiveIndex(index);
    selected?.measure(x => {
      scrollRef.current?.scrollTo({ x: x - 20, y: 0, animated: true });
    });
    onCategoryChanged && onCategoryChanged(CategoriesList[index].slug);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trending Right Now</Text>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.itemsWrapper}
      >
        {CategoriesList.map((category, index) => (
          <TouchableOpacity
            ref={el => (itemRef.current[index] = el)}
            key={index}
            style={[
              styles.categoryItem,
              activeIndex === index && styles.itemActive,
            ]}
            onPress={() => handleSelectedCategory(index)}
          >
            <Text
              style={
                activeIndex === index
                  ? styles.itemTitleActive
                  : styles.categoryTitle
              }
            >
              {category.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default CategoriesComponent;

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    marginHorizontal: 15,
    fontWeight: 'bold',
    color: 'black',
  },
  itemsWrapper: {
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 10,
  },
  categoryItem: {
    borderWidth: 1,
    borderColor: 'darkgray',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },
  categoryTitle: {
    fontSize: 16,
    color: 'darkgray',
  },
  itemActive: {
    backgroundColor: 'black',
    borderColor: 'black',
  },
  itemTitleActive: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
  },
});
