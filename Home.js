import React, {useEffect, useState} from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View, Image} from 'react-native';
import {MaterialCommunityIcons} from '@expo/vector-icons';
import {datasource} from './Data';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        marginTop: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
    },
    headerText: {
        fontSize: 20,
        marginLeft: 5,
        fontWeight: 'bold',
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        backgroundColor: 'lavender',
        borderWidth: 1,
    },
    name: {
        fontSize: 20,
    },
    image: {
        width: 200,
        height: 250,
    },
});

const Home = ({navigation}) => {
    // forces a re-render when coming back from Add/Edit (datasource is mutated directly)
    const [, setRefresh] = useState(0);
    useEffect(() => {
        return navigation.addListener('focus', () => setRefresh((n) => n + 1));
    }, [navigation]);

    const renderItem = ({item, index, section}) => {
        return (
            <TouchableOpacity style={styles.item} onPress={() => {
                navigation.navigate('Edit', {index: index, type: section.title, name: item.name, card: item.card});
            }}>
                <Text style={styles.name}>{item.name}</Text>
                <Image
                    style={styles.image}
                    source={{
                        uri: `https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_${item.card}-2x.png`,
                    }}
                />
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar/>
            <Button title='Add Pokemon'
                    onPress={() => navigation.navigate('Add')}
            />
            <SectionList sections={datasource} renderItem={renderItem}
                         keyExtractor={(item) => item.id}
                         renderSectionHeader={({section: {title, icon, color}}) => (
                             <View style={[styles.header, {backgroundColor: color}]}>
                                 <MaterialCommunityIcons name={icon} size={24} color="black"/>
                                 <Text style={styles.headerText}>{title}</Text>
                             </View>
                         )}/>
        </View>
    );
};

export default Home;
