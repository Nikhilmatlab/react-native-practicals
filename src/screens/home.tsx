import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Switch,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { globalStyle } from '../module/style/style';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export const Home = () => {
  const [data, setData] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [disabledIds, setDisabledIds] = useState<string[]>([]);
  const navigation = useNavigation<HomeScreenNavigationProp>();

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/photos')
      .then(res => res.json())
      .then(json => {
        const patched = json.slice(0, 100).map((item: any) => ({
          ...item,
          url: `https://picsum.photos/600/400?random=${item.id}`,
        }));
        setData(patched);
      })
      .catch(e => console.log(e));
  }, []);

  useEffect(() => {
    const visible = data.filter(
      item => !disabledIds.includes(`${item.albumId}_${item.id}`)
    );
    setFiltered(
      visible.filter(i => i.title.toLowerCase().includes(search.toLowerCase()))
    );
  }, [data, search, disabledIds]);

  const toggleItem = (albumId: number, id: number) => {
    const key = `${albumId}_${id}`;
    setDisabledIds(prev =>
      prev.includes(key) ? prev.filter(i => i !== key) : [...prev, key]
    );
  };

  const renderItem = ({ item }: any) => (
    <View style={globalStyle.card}>
      <Image source={{ uri: item.url }} style={globalStyle.image} />
      <Text>ID: {item.id}</Text>
      <Text>Album ID: {item.albumId}</Text>
      <Text style={globalStyle.title}>{item.title}</Text>
      <Switch
        value={!disabledIds.includes(`${item.albumId}_${item.id}`)}
        onValueChange={() => toggleItem(item.albumId, item.id)}
        style={globalStyle.toggle}
      />
    </View>
  );

  return (
    <SafeAreaView style={globalStyle.screen}>
      <TextInput
        placeholder="Search by title..."
        style={globalStyle.input}
        value={search}
        onChangeText={setSearch}
      />
      <TouchableOpacity onPress={() => navigation.navigate('Disabled', { disabledIds })}>
        <Text style={{ textAlign: 'right', marginBottom: 10 }}>Go to Disabled ➤</Text>
      </TouchableOpacity>
      <FlatList
        data={filtered}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
};
