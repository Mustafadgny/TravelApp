import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
    // route.params içinden gönderilen verileri alıyoruz
    const { place, rating } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to {place}</Text>
            <Text style={styles.text}>Rating: {rating} Stars</Text>

            {/* Challenge: Puan 5 ise farklı, değilse farklı mesaj göster */}
            {rating === 5 ? (
                <Text style={styles.excellentText}>Wow! Excellent Choice! ⭐</Text>
            ) : (
                <Text style={styles.goodText}>Good Choice! 👍</Text>
            )}

            <View style={{ marginTop: 20 }}>
                <Button title="Go Back" onPress={() => navigation.goBack()} />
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
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    text: {
        fontSize: 20,
        marginBottom: 10,
    },
    excellentText: {
        fontSize: 18,
        color: 'green',
        marginBottom: 20,
        fontWeight: 'bold',
    },
    goodText: {
        fontSize: 18,
        color: 'blue',
        marginBottom: 20,
    }
});