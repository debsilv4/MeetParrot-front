import { StyleSheet } from 'react-native';

export const chatRoomStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0EFF5',
    },

    // Imagens decorativas
    decorOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
    },
    topImage: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: 160,
        height: 160,
    },
    bottomImage: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 160,
        height: 160,
    },

    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#E8E6F0',
        shadowColor: '#7C6FCD',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 4,
        zIndex: 2,
    },
    backButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F0EBF8',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    backIcon: {
        fontSize: 28,
        color: '#7C6FCD',
        lineHeight: 32,
        fontWeight: '300',
    },
    avatarBox: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#E8E3F8',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    avatarEmoji: {
        fontSize: 22,
    },
    headerInfo: {
        flex: 1,
    },
    partnerName: {
        fontSize: 15,
        fontWeight: '700',
        color: '#3D3466',
        letterSpacing: 0.3,
    },
    statusText: {
        fontSize: 11,
        color: '#9B8EC4',
        marginTop: 1,
    },
    nextButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#7C6FCD',
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 20,
    },
    nextButtonText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '600',
    },

    // Messages
    messageList: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 8,
    },
    messageListContent: {
        paddingBottom: 8,
    },

    // Input
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: '#E8E6F0',
        gap: 10,
        zIndex: 2,
    },
    textInput: {
        flex: 1,
        backgroundColor: '#F5F3FC',
        borderRadius: 24,
        paddingHorizontal: 18,
        paddingVertical: 10,
        fontSize: 14,
        color: '#3D3466',
        maxHeight: 100,
        borderWidth: 1,
        borderColor: '#E0DBF5',
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#4CAF50',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#4CAF50',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.35,
        shadowRadius: 6,
        elevation: 4,
    },
    sendButtonDisabled: {
        backgroundColor: '#C8C4DC',
        shadowOpacity: 0,
        elevation: 0,
    },
    sendIcon: {
        fontSize: 18,
        color: '#fff',
    },

    // Matching state
    matchingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },
    matchingEmoji: {
        fontSize: 48,
    },
    matchingText: {
        fontSize: 16,
        color: '#7C6FCD',
        fontWeight: '600',
    },
    matchingSubText: {
        fontSize: 13,
        color: '#9B8EC4',
    },
});