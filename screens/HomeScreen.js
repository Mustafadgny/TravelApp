import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Select a Destination</Text>

            {/* Paris Butonu: Veri olarak Paris ve 5 puan gönderiyor */}
            <View style={styles.buttonSpacer}>
                <Button
                    title="Go to Paris"
                    onPress={() => navigation.navigate('Details', { place: 'Paris', rating: 5 })}
                />
            </View>

            {/* London Butonu: Veri olarak London ve 4 puan gönderiyor */}
            <View style={styles.buttonSpacer}>
                <Button
                    title="Go to London"
                    onPress={() => navigation.navigate('Details', { place: 'London', rating: 4 })}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        marginBottom: 20,
        fontWeight: 'bold',
    },
    buttonSpacer: {
        marginVertical: 10,
        width: '80%',
    }
});