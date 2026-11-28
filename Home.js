import React, {useCallback, useState} from 'react';
import {StatusBar} from 'expo-status-bar';
import {Image, SectionList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {datasource} from './Data.js';

const Home = ({navigation}) => {
    const [sections, setSections] = useState([]);

    useFocusEffect(
        useCallback(() => {
            setSections(datasource.map(section => ({
                ...section,
                data: [...section.data]
            })));
        }, [])
    );

    const renderItem = ({item, index, section}) => {
        const sectionIndex = datasource.findIndex(dataSection => dataSection.title === section.title);

        return (
            <TouchableOpacity
                style={styles.item}
                onPress={() => navigation.navigate('Edit', {
                    sectionIndex,
                    itemIndex: index
                })}
                accessibilityRole="button"
                accessibilityLabel={`Edit ${item.name}`}
            >
                <Text style={styles.itemName}>{item.name}</Text>
                <Image
                    source={{
                        uri: `https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_${item.card}-2x.png`
                    }}
                    style={styles.cardImage}
                    resizeMode="contain"
                />
            </TouchableOpacity>
        );
    };

    const renderSectionHeader = ({section}) => (
        <View style={[styles.sectionHeader, {backgroundColor: section.bgcolor}]}>
            <Text style={styles.headerText}>{section.icon} {section.title}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate('Add')}
                accessibilityRole="button"
            >
                <Text style={styles.buttonText}>ADD POKEMON</Text>
            </TouchableOpacity>

            <SectionList
                sections={sections}
                renderItem={renderItem}
                renderSectionHeader={renderSectionHeader}
                keyExtractor={(item, index) => `${item.name}-${item.card}-${index}`}
            />
            <StatusBar style="auto" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgb(243, 78, 158)',
        padding: 10
    },
    button: {
        backgroundColor: 'lightpink',
        padding: 12,
        marginBottom: 15,
        alignItems: 'center'
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14
    },
    sectionHeader: {
        borderWidth: 1,
        borderColor: 'black'
    },
    headerText: {
        fontSize: 18,
        textAlign: 'center',
        fontWeight: 'bold'
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        backgroundColor: 'lavender',
        borderWidth: 1,
        borderColor: 'black',
        minHeight: 220,
        padding: 10
    },
    itemName: {
        fontSize: 16,
        fontWeight: 'bold'
    },
    cardImage: {
        width: 150,
        height: 200
    }
});

export default Home;
