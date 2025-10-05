import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SORT_OPTIONS, FILTER_CATEGORIES } from '../types/index';

export default function FilterSort({ 
  selectedCategory, 
  onCategoryChange, 
  selectedSort, 
  onSortChange 
}) {
  const categories = [
    { key: FILTER_CATEGORIES.ALL, label: 'All' },
    { key: FILTER_CATEGORIES.ELECTRONICS, label: 'Electronics' },
    { key: FILTER_CATEGORIES.JEWELERY, label: 'Jewelery' },
    { key: FILTER_CATEGORIES.MENS_CLOTHING, label: "Men's Clothing" },
    { key: FILTER_CATEGORIES.WOMENS_CLOTHING, label: "Women's Clothing" },
  ];

  const sortOptions = [
    { key: SORT_OPTIONS.NAME, label: 'Name' },
    { key: SORT_OPTIONS.PRICE_LOW, label: 'Price: Low to High' },
    { key: SORT_OPTIONS.PRICE_HIGH, label: 'Price: High to Low' },
    { key: SORT_OPTIONS.RATING, label: 'Rating' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollView}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.key}
            style={[
              styles.filterButton,
              selectedCategory === category.key && styles.activeFilter
            ]}
            onPress={() => onCategoryChange(category.key)}
          >
            <Text style={[
              styles.filterText,
              selectedCategory === category.key && styles.activeFilterText
            ]}>
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Sort By</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollView}>
        {sortOptions.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.filterButton,
              selectedSort === option.key && styles.activeFilter
            ]}
            onPress={() => onSortChange(option.key)}
          >
            <Text style={[
              styles.filterText,
              selectedSort === option.key && styles.activeFilterText
            ]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  scrollView: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  filterButton: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  activeFilter: {
    backgroundColor: '#5352ed',
    borderColor: '#5352ed',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#fff',
  },
});