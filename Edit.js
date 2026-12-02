import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { datasource } from "./Data";

const Edit = ({ navigation, route }) => {
    const [pokemon, setPokemon] = useState(route.params.name);
    const [card, setCard] = useState(String(route.params.card));
    return (
        <View style={{ marginTop: 40 }}>
            <Text>Pokemon: </Text>
            <TextInput
                value={pokemon}
                style={{ borderWidth: 1 }}
                onChangeText={(text) => setPokemon(text)}
            />
            <Text>Card Number: </Text>
            <TextInput
                value={card}
                keyboardType="numeric"
                style={{ borderWidth: 1 }}
                onChangeText={(text) => setCard(text)}
            />

            <Button
                title="Save"
                onPress={() => {
                    let indexnum = 1;
                    if (route.params.type === "ELECTRIC") {
                        indexnum = 0;
                    }
                    datasource[indexnum].data[route.params.index].name = pokemon;
                    datasource[indexnum].data[route.params.index].card = parseInt(card);
                    navigation.navigate("Home");
                }}
            />

            <Button
                title="Delete"
                onPress={() => {
                    let indexnum = 1;
                    if (route.params.type === "ELECTRIC") {
                        indexnum = 0;
                    }
                    Alert.alert("Are you sure?", "", [
                        {
                            text: "Yes",
                            onPress: () => {
                                datasource[indexnum].data.splice(route.params.index, 1);
                                navigation.navigate("Home");
                            },
                        },
                        { text: "No" },
                    ]);
                }}
            />
        </View>
    );
};

export default Edit;
