import React, { useState } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Modal, TextInput, Text, Alert, ListRenderItem, ScrollView } from 'react-native';


import { useClients, Client } from '../context/clients'; 

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const renderClientItem: ListRenderItem<Client> = ({ item }) => (
    <View style={styles.clientCard}>
        
        <View style={styles.clientInfoRow}>
            <ThemedText type="defaultSemiBold" style={styles.clientName}>{item.nome}</ThemedText>
            
            <Text style={styles.actionIcon}>...</Text>
        </View>
        <ThemedText style={styles.clientPhone}>📞 {item.telefone}</ThemedText>
        <ThemedText style={styles.clientAddress}>
            📍 {item.endereco || 'Endereço não informado'}
        </ThemedText>
    </View>
);

export default function ClientsScreen() {
    const { clients, addClient } = useClients(); 
    const [modalVisible, setModalVisible] = useState(false);
    const [nome, setNome] = useState('');
    const [telefone, setTelefone] = useState('');
    const [endereco, setEndereco] = useState('');

    const handleAdd = () => {
        if (!nome.trim() || !telefone.trim()) {
            Alert.alert("Erro", "Por favor, preencha o Nome e o Telefone para cadastrar o cliente.");
            return; 
        }
        
        addClient({ nome, telefone, endereco });
        
        setNome('');
        setTelefone('');
        setEndereco('');
        setModalVisible(false);
    };

    return (
        <ThemedView style={styles.container}>
            <ThemedText type="title" style={styles.headerTitle}>Gerenciamento de Clientes</ThemedText>
            
            <FlatList
                data={clients}
                keyExtractor={item => item.id}
                renderItem={renderClientItem}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={() => (
                    <ThemedText style={styles.emptyText}>Nenhum cliente cadastrado. Comece com o botão "+".</ThemedText>
                )}
            />

            
            <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>

            
            <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
                <View style={styles.modalContainer}>
                    <ScrollView contentContainerStyle={styles.scrollContent}>
                        <ThemedView style={styles.modalContent}>
                            <ThemedText type="title" style={styles.modalTitle}>Cadastrar Novo Cliente</ThemedText>
                            
                            <TextInput placeholder="Nome Completo *" value={nome} onChangeText={setNome} style={styles.input} />
                            <TextInput placeholder="Telefone *" value={telefone} onChangeText={setTelefone} style={styles.input} keyboardType="phone-pad" />
                            <TextInput placeholder="Endereço de Entrega" value={endereco} onChangeText={setEndereco} style={styles.input} />
                            
                            <TouchableOpacity onPress={handleAdd} style={styles.saveBtn}>
                                <Text style={styles.saveText}>Salvar Cliente</Text>
                            </TouchableOpacity>
                            
                            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.cancelBtn}>
                                <ThemedText type="link" style={{color: '#8B4513'}}>Cancelar</ThemedText>
                            </TouchableOpacity>
                        </ThemedView>
                    </ScrollView>
                </View>
            </Modal>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    
    container: { 
        flex: 1, 
        paddingHorizontal: 16, 
        backgroundColor: '#FFF7FB' 
    },
    headerTitle: { 
        color: '#8B4513', 
        marginVertical: 20, 
        fontSize: 26,
        fontWeight: 'bold',
    },
    listContent: { paddingBottom: 90 }, 
    emptyText: { textAlign: 'center', marginTop: 50, color: '#999' },

   
    clientCard: { 
        backgroundColor: '#FFFFFF', 
        padding: 18, 
        borderRadius: 12, 
        marginBottom: 12, 
        borderLeftWidth: 5, 
        borderLeftColor: '#F0E68C', 
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 4,
    },
    clientInfoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    clientName: { 
        fontSize: 18, 
        fontWeight: '800', 
        color: '#D2691E', 
    },
    clientPhone: { 
        fontSize: 14, 
        color: '#666',
        marginBottom: 4,
    },
    clientAddress: {
        fontSize: 13,
        marginTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#EBEBEB', 
        paddingTop: 8,
        color: '#999',
    },
    actionIcon: {
        fontSize: 20,
        color: '#999',
    },

    
    fab: {
        position: 'absolute',
        right: 25,
        bottom: 35,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#FF8DA1', 
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        zIndex: 10,
    },
    fabText: { color: '#fff', fontSize: 32, lineHeight: 34, fontWeight: 'bold' },
    
    // MODAL
    modalContainer: { 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.5)', 
        justifyContent: 'center', 
        alignItems: 'center',
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: { 
        width: '90%', 
        padding: 30, 
        borderRadius: 15, 
        backgroundColor: '#FFFFFF', 
        elevation: 15,
    },
    modalTitle: { 
        marginBottom: 25, 
        color: '#8B4513', 
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    input: { 
        borderWidth: 1, 
        borderColor: '#EBEBEB', 
        marginTop: 10, 
        padding: 15, 
        borderRadius: 8, 
        backgroundColor: '#FAFAFA', 
        fontSize: 16,
    },
    saveBtn: { 
        marginTop: 30, 
        backgroundColor: '#7fc7d9', 
        padding: 14, 
        alignItems: 'center', 
        borderRadius: 8 
    },
    saveText: { 
        color: '#fff', 
        fontWeight: 'bold', 
        fontSize: 16 
    },
    cancelBtn: { 
        marginTop: 15, 
        alignItems: 'center' 
    },
});