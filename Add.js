import React, {useState} from 'react';
import {View, Text, TextInput, Button} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from './Data';

const Add = ({navigation}) => {
    const [pokemon, setPokemon] = useState('');
    const [card, setCard] = useState('');
    const [type, setType] = useState('ELECTRIC');
    return (
        <View style={{marginTop: 40}}>
            <Text>Pokemon: </Text>
            <TextInput style={{borderWidth: 1}}
                       onChangeText={text => setPokemon(text)}
            />
            <Text>Card Number: </Text>
            <TextInput style={{borderWidth: 1}}
                       keyboardType='numeric'
                       onChangeText={text => setCard(text)}
            />
            <Picker selectedValue={type} onValueChange={(text) => setType(text)}>
                <Picker.Item label="Electric" value="ELECTRIC" />
                <Picker.Item label="Fire" value="FIRE" />
            </Picker>
            <Button title="Submit"
                    onPress={() => {
                        if (pokemon === '' || card === '') {
                            return;
                        }
                        let indexnum = 1;
                        if (type === "ELECTRIC") {
                            indexnum = 0;
                        }
                        let id = Date.now().toString();
                        let item = {id: id, name: pokemon, card: parseInt(card)};
                        datasource[indexnum].data.push(item);
                        navigation.navigate('Home');
                    }}
            />
        </View>
    );
};

export default Add;
