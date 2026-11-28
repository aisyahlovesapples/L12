import React, {useState} from 'react';
import {Alert, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from './Data.js';

const Add = ({navigation}) => {
    const [name, setName] = useState('');
    const [card, setCard] = useState('');
    const [element, setElement] = useState(datasource[0].title);

    const addPokemon = () => {
        const trimmedName = name.trim();
        const trimmedCard = card.trim();

        if (!trimmedName || !trimmedCard) {
            Alert.alert('Missing details', 'Please enter the Pokemon name and card number.');
            return;
        }

        const section = datasource.find(item => item.title === element);
        if (!section) {
            Alert.alert('Unable to add Pokemon', 'Please choose a valid element.');
            return;
        }

        section.data.push({name: trimmedName, card: trimmedCard});
        Alert.alert('Pokemon added', `${trimmedName} has been added!`);
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add Pokemon</Text>

            <Text style={styles.label}>Pokemon Name:</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Enter Pokemon name"
                accessibilityLabel="Pokemon name"
            />

            <Text style={styles.label}>Card Number:</Text>
            <TextInput
                style={styles.input}
                value={card}
                onChangeText={setCard}
                placeholder="Enter card number"
                keyboardType="numeric"
                accessibilityLabel="Card number"
            />

            <Text style={styles.label}>Element:</Text>
            <Picker selectedValue={element} onValueChange={setElement}>
                {datasource.map(section => (
                    <Picker.Item key={section.title} label={section.title} value={section.title} />
                ))}
            </Picker>

            <TouchableOpacity style={styles.button} onPress={addPokemon} accessibilityRole="button">
                <Text style={styles.buttonText}>ADD</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()} accessibilityRole="button">
                <Text style={styles.cancelText}>CANCEL</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgb(243, 78, 158)',
        padding: 20
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 24
    },
    label: {
        fontWeight: 'bold',
        marginBottom: 6
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: 'black',
        padding: 10,
        marginBottom: 16
    },
    button: {
        backgroundColor: 'lightpink',
        padding: 12,
        alignItems: 'center',
        marginTop: 16
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold'
    },
    cancelButton: {
        padding: 12,
        alignItems: 'center',
        marginTop: 8
    },
    cancelText: {
        fontWeight: 'bold'
    }
});

export default Add;
