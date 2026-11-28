import React, {useState} from 'react';
import {Alert, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from './Data.js';

const Edit = ({navigation, route}) => {
    const {sectionIndex, itemIndex} = route.params;
    const initialSection = datasource[sectionIndex];
    const initialPokemon = initialSection && initialSection.data[itemIndex];
    const [name, setName] = useState(initialPokemon ? initialPokemon.name : '');
    const [card, setCard] = useState(initialPokemon ? initialPokemon.card : '');
    const [element, setElement] = useState(initialSection ? initialSection.title : datasource[0].title);

    const savePokemon = () => {
        const trimmedName = name.trim();
        const trimmedCard = String(card).trim();

        if (!trimmedName || !trimmedCard) {
            Alert.alert('Missing details', 'Please enter the Pokemon name and card number.');
            return;
        }

        const sourceSection = datasource[sectionIndex];
        const destinationSection = datasource.find(section => section.title === element);
        if (!sourceSection || !sourceSection.data[itemIndex] || !destinationSection) {
            Alert.alert('Unable to save Pokemon', 'The selected Pokemon or element is no longer available.');
            return;
        }

        const updatedPokemon = {name: trimmedName, card: trimmedCard};
        if (sourceSection === destinationSection) {
            sourceSection.data[itemIndex] = updatedPokemon;
        } else {
            sourceSection.data.splice(itemIndex, 1);
            destinationSection.data.push(updatedPokemon);
        }

        Alert.alert('Pokemon updated', `${trimmedName} has been updated!`);
        navigation.goBack();
    };

    const deletePokemon = () => {
        Alert.alert(
            'Delete Pokemon',
            `Are you sure you want to delete ${initialPokemon ? initialPokemon.name : 'this Pokemon'}?`,
            [
                {text: 'Cancel', style: 'cancel'},
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        const section = datasource[sectionIndex];
                        if (!section || !section.data[itemIndex]) {
                            Alert.alert('Unable to delete Pokemon', 'The selected Pokemon is no longer available.');
                            return;
                        }
                        section.data.splice(itemIndex, 1);
                        navigation.goBack();
                    }
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Edit Pokemon</Text>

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
                value={String(card)}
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

            <TouchableOpacity style={styles.button} onPress={savePokemon} accessibilityRole="button">
                <Text style={styles.buttonText}>SAVE CHANGES</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={deletePokemon} accessibilityRole="button">
                <Text style={styles.buttonText}>DELETE POKEMON</Text>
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
    deleteButton: {
        backgroundColor: '#b00020',
        padding: 12,
        alignItems: 'center',
        marginTop: 8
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

export default Edit;