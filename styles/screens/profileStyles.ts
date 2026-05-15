import { StyleSheet } from 'react-native';

export const profileStyles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F7F6FA',
    },

    container: {
        flex: 1,
    },

    topImage: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: 165,
        height: 165,
    },

    bottomImage: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 175,
        height: 175,
    },

    header: {
        marginTop: 15,
        paddingHorizontal: 18,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    headerIcon: {
        fontSize: 32,
        color: '#4020D8',
        fontWeight: '700',
    },

    title: {
        marginTop: 18,
        marginLeft: 52,
        fontSize: 24,
        fontWeight: '800',
        color: '#8C39FF',
    },

    card: {
        marginTop: 30,
        marginHorizontal: 22,
        backgroundColor: '#D9D9D9',
        borderRadius: 42,
        paddingTop: 38,
        alignItems: 'center',

    },

    avatarWrapper: {
        position: 'relative',
    },

    avatar: {
        width: 90,
        height: 90,
        borderRadius: 26,
    },

    editBadge: {
        position: 'absolute',
        right: -8,
        top: -5,
    },

    editText: {
        fontSize: 18,
    },

    username: {
        marginTop: 14,
        fontSize: 18,
        fontWeight: '700',
        color: '#7A64FF',
    },

    sectionTitle: {
        marginTop: 55,
        fontSize: 16,
        fontWeight: '700',
        color: '#7A64FF',
    },

    bgButton: {
        marginTop: 35,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 18,
        marginBottom: 300,
    },

    bgPreview: {
        width: 82,
        height: 120,
        borderRadius: 18,
        borderWidth: 5,
        borderColor: '#12C76A',
    },

    selectedDot: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: '#7A64FF',
        marginTop: 10,
    },
});