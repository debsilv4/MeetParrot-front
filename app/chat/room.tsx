import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StatusBar,
} from 'react-native';

import { useRouter, useLocalSearchParams } from 'expo-router';
import { ChatMessage } from '../../components/ChatMessage';
import { chatRoomStyles as styles } from '../../styles/screens/chatRoomStyles';

const categories = [
    { id: 'movies', name: 'Filmes', icon: '🎬' },
    { id: 'games', name: 'Jogos', icon: '🎮' },
    { id: 'series', name: 'Séries', icon: '📺' },
];

export default function ChatRoom() {
    const router = useRouter();

    const { category } = useLocalSearchParams<{ category: string }>();

    const categoryInfo = categories.find(
        cat => cat.id === category?.toLowerCase()
    );

    const [inputText, setInputText] = useState('');

    const flatListRef = useRef<FlatList>(null);

    // MENSAGENS MOCKADAS
    const mockMessages = [
        {
            id: '1',
            text: 'Oi 👋',
            sender: 'other',
            timestamp: new Date(),
        },
        {
            id: '2',
            text: 'Oi, tudo bem?',
            sender: 'me',
            timestamp: new Date(),
        },
        {
            id: '3',
            text: 'Tudo sim 😄 e você?',
            sender: 'other',
            timestamp: new Date(),
        },
        {
            id: '4',
            text: 'Também kkk',
            sender: 'me',
            timestamp: new Date(),
        },
        {
            id: '5',
            text: 'Você gosta de filmes?',
            sender: 'other',
            timestamp: new Date(),
        },
        {
            id: '6',
            text: 'Gosto bastante, principalmente ficção científica 🚀',
            sender: 'me',
            timestamp: new Date(),
        },
        {
            id: '7',
            text: 'Nossa eu também 😮',
            sender: 'other',
            timestamp: new Date(),
        },
        {
            id: '8',
            text: 'Qual seu favorito?',
            sender: 'other',
            timestamp: new Date(),
        },
        {
            id: '9',
            text: 'Interestelar sem dúvidas.',
            sender: 'me',
            timestamp: new Date(),
        },
        {
            id: '10',
            text: 'ESSE FILME É MUITO BOM 😭',
            sender: 'other',
            timestamp: new Date(),
        },
        {
            id: '11',
            text: 'A trilha sonora dele é perfeita.',
            sender: 'other',
            timestamp: new Date(),
        },
        {
            id: '12',
            text: 'Hans Zimmer nunca erra 🎵',
            sender: 'me',
            timestamp: new Date(),
        },
        {
            id: '13',
            text: 'Você já assistiu Blade Runner 2049?',
            sender: 'other',
            timestamp: new Date(),
        },
        {
            id: '14',
            text: 'Simmm, visual absurdo 🔥',
            sender: 'me',
            timestamp: new Date(),
        },
        {
            id: '15',
            text: 'A fotografia daquele filme é linda.',
            sender: 'other',
            timestamp: new Date(),
        },
        {
            id: '16',
            text: 'Verdade, parece wallpaper toda cena kkk',
            sender: 'me',
            timestamp: new Date(),
        },
    ];

    useEffect(() => {
        if (mockMessages.length > 0) {
            setTimeout(() => {
                flatListRef.current?.scrollToEnd({
                    animated: true,
                });
            }, 50);
        }
    }, []);

    const handleSendMessage = () => {
        if (inputText.trim() === '') return;

        console.log('Mensagem enviada:', inputText);

        setInputText('');
    };

    const canSend = inputText.trim() !== '';

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#fff"
            />

            {/* Fundo decorativo */}
            <View
                style={styles.decorOverlay}
                pointerEvents="none"
            />

            <KeyboardAvoidingView
                style={{ flex: 1, zIndex: 1 }}
                behavior={
                    Platform.OS === 'ios'
                        ? 'padding'
                        : 'height'
                }
                keyboardVerticalOffset={
                    Platform.OS === 'android'
                        ? -85
                        : 0
                }
            >
                {/* HEADER */}
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => router.push('/')}
                    >
                        <Text style={styles.backIcon}>‹</Text>
                    </TouchableOpacity>

                    <View style={styles.avatarBox}>
                        <Text style={styles.avatarEmoji}>
                            {categoryInfo?.icon ?? '💬'}
                        </Text>
                    </View>

                    <View style={styles.headerInfo}>
                        <Text style={styles.partnerName}>
                            João
                        </Text>

                        <Text style={styles.statusText}>
                            Conectado • {categoryInfo?.name}
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.nextButton}
                    >
                        <Text style={styles.nextButtonText}>
                            Próximo ›
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* LISTA DE MENSAGENS */}
                <FlatList
                    ref={flatListRef}
                    data={mockMessages}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ChatMessage message={item} />
                    )}
                    contentContainerStyle={
                        styles.messageListContent
                    }
                    style={styles.messageList}
                    showsVerticalScrollIndicator={false}
                />

                {/* INPUT */}
                <View style={styles.inputRow}>
                    <TextInput
                        style={styles.textInput}
                        value={inputText}
                        onChangeText={setInputText}
                        placeholder="Envie uma mensagem"
                        placeholderTextColor="#B0A8D0"
                        multiline
                        maxLength={500}
                        onSubmitEditing={handleSendMessage}
                    />

                    <TouchableOpacity
                        style={[
                            styles.sendButton,
                            !canSend &&
                                styles.sendButtonDisabled,
                        ]}
                        onPress={handleSendMessage}
                        disabled={!canSend}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.sendIcon}>
                            ▶
                        </Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}