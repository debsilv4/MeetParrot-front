import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Image,
    ImageBackground,
} from 'react-native';

import { useRouter } from 'expo-router';
import { profileStyles as styles } from '../../styles/screens/profileStyles';

export default function Profile() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#fff"
            />

            <ImageBackground
                source={require('../../assets/bg1.png')}
                style={styles.container}
                resizeMode="cover"
            >

                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => router.back()}
                    >
                        <Text style={styles.headerIcon}>
                            ‹
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity>
                        <Text style={styles.headerIcon}>
                            ⚙
                        </Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.title}>
                    Edite seu perfil
                </Text>

                {/* Card */}
                <View style={styles.card}>
                    {/* Foto perfil */}
                    <TouchableOpacity style={styles.avatarWrapper}>
                        <Image
                            source={require('../../assets/favicon.png')}
                            style={styles.avatar}
                        />

                        <View style={styles.editBadge}>
                            <Text style={styles.editText}>
                                ✏️
                            </Text>
                        </View>
                    </TouchableOpacity>

                    <Text style={styles.username}>
                        Animal#299
                    </Text>

                    <Text style={styles.sectionTitle}>
                        Plano de fundo do bate-papo
                    </Text>

                    {/* Seleção de background */}
                    <TouchableOpacity
                        style={styles.bgButton}
                    >
                        <Image
                            source={require('../../assets/bg1.png')}
                            style={styles.bgPreview}
                        />

                        <View style={styles.selectedDot} />
                    </TouchableOpacity>
                </View>
            </ImageBackground>
        </SafeAreaView>
    );
}