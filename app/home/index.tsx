import React from 'react';
import { Text, View, Image } from 'react-native';
import { useRouter } from 'expo-router';

import { Button } from '../../components/Button';
import { homeStyles as styles } from '../../styles/screens/homeStyles';

// import { useAuth } from '../../hooks/useAuth';

export default function Home() {
    const router = useRouter();

    // const { user, Logout } = useAuth();

    const user = {
        username: 'Debora',
    };

    const handleStartChat = () => {
        router.push('/chat/select');
    };

    const handleAbout = () => {
        router.push('/about');
    };

    const handleLogout = async () => {
        // await Logout();

        router.replace('/auth/login');
    };

    return (
        <View style={styles.container}>

            {/** HEADER */}
            <View style={styles.header}>

                <Image
                    source={require('../../assets/favicon.png')}
                    resizeMode='contain'
                    style={styles.logo}
                />

                <Text style={styles.welcome}>
                    Bem-vindo, {user?.username || 'Stranger'}
                </Text>

                <Text style={styles.subTitle}>
                    Pronto para se conectar com novas pessoas?
                </Text>

            </View>

            {/** CONTEÚDO */}
            <View style={styles.content}>

                {/** CARD PRINCIPAL */}
                <View style={styles.Card}>

                    <Text style={styles.cardTitle}>
                        MeetParrot
                    </Text>

                    <Text style={styles.cardDescription}>
                        Converse com pessoas ao redor do mundo e encontre
                        pessoas que gostam dos mesmos interesses que os seus!
                    </Text>

                </View>

                {/** FEATURES */}
                <View style={styles.feature}>

                    <View style={styles.featureItem}>

                        <Text style={styles.featureIcon}>
                            🌏
                        </Text>

                        <Text style={styles.featureText}>
                            Explore o mundo através do MeetParrot
                        </Text>

                    </View>

                    <View style={styles.featureItem}>

                        <Text style={styles.featureIcon}>
                            ⚡
                        </Text>

                        <Text style={styles.featureText}>
                            Converse com pessoas ao redor do mundo
                            de forma rápida e fácil
                        </Text>

                    </View>

                </View>

            </View>

            {/** BOTÕES */}
            <View style={styles.Buttons}>

                <Button
                    title='Começar a Conversar'
                    onPress={handleStartChat}
                />

                <Button
                    title='Conheça mais sobre o app'
                    onPress={handleAbout}
                    variant='outline'
                />

                <Button
                    title='Sair'
                    onPress={handleLogout}
                    variant='secondary'
                />

            </View>

        </View>
    );
}