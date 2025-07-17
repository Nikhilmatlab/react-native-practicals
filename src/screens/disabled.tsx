import React from 'react';
import { View, Text, FlatList, Image, SafeAreaView } from 'react-native';
import { globalStyle } from '../module/style/style';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';

type DisabledScreenRouteProp = RouteProp<RootStackParamList, 'Disabled'>;

export const Disabled = () => {
  const route = useRoute<DisabledScreenRouteProp>();
  const { disabledIds } = route.params;
  const [disabledData, setDisabledData] = React.useState<any[]>([]);

  React.useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/photos')
      .then(res => res.json())
      .then(json => {
        const limited = json.slice(0, 100).map((item: any) => ({
          ...item,
          url: `https://picsum.photos/600/400?random=${item.id}`, // ✅ Replace image URL
        }));
        const filtered = limited.filter((item: any) =>
          disabledIds.includes(`${item.albumId}_${item.id}`)
        );
        setDisabledData(filtered);
      });
  }, []);

  return (
    <SafeAreaView style={globalStyle.screen}>
      <Text style={globalStyle.title}>Disabled Cards</Text>
      <FlatList
        data={disabledData}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={globalStyle.card}>
            <Image source={{ uri: item.url }} style={globalStyle.image} />
            <Text>ID: {item.id}</Text>
            <Text>Album ID: {item.albumId}</Text>
            <Text style={globalStyle.title}>{item.title}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};
