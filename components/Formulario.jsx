import React, { useState } from "react";
import {Text, View, TextInput, TouchableOpacity, Alert} from "react-native"
import {globalStyles} from '../styles/globalStyles.js'

export default function Formulario(){

    // nome
    const [nome, setNome] = useState('');
    const [nomeError, setNomeError] = useState('')

    //email

    const [email, setEmail] = useState('');
    const [emailError, setEMailError] = useState('')

    // nome

    const validateteForm = () =>{
        let isValid = true;

        if(!nome.trim()){
            setNomeError("Nome é obrigatório");

            isValid = false;
        }
        else{
            setNomeError("");
        }

        return isValid;
    }

    // email

    const validateteFormEmail = () =>{
        let isValid = true;

        if(!nome.trim()){
            setNomeError("Email é obrigatório");

            isValid = false;
        }
        else{
            setNomeError("");
        }

        return isValid;
    }

    // Nome

    const handleSubmit = () => {

        if(validateteForm()){
            const dados = {nome}
            console.log("Dados do formulário válidos", dados)
            Alert.alert("Sucesso", "Formulário sucesso")
            alert("Sucesso")

            // Reset Form
            setNome("")
        }
        else{
            Alert.alert("Error", "Formulário Error")
            alert("Algum campo vazio")
        }
    }

    // Email

    const handleSubmitEmail = () => {

        if(validateteForm()){
            const dados = {email}
            console.log("Dados do formulário válidos", dados)
            Alert.alert("Sucesso", "Formulário sucesso")
            alert("Sucesso")

            // Reset Form
            setNome("")
        }
        else{
            Alert.alert("Error", "Formulário Error")
            alert("Algum campo vazio")
        }
    }

    // Nome

    return(
        <View style={globalStyles.container}>
            <View style={globalStyles.scrollContent}>
                <Text style={globalStyles.title}>
                    Formulário
                </Text>
                <View style={globalStyles.inputContainer}>
                    <TextInput style={[globalStyles.input, nomeError && globalStyles.inputError]}
                    placeholder="Nome completo"
                    value={nome}
                    onChangeText={setNome}>

                    </TextInput>
                    {nomeError ? <Text style={globalStyles.errorText}>{nomeError}</Text> : null}
                </View>

                <TouchableOpacity style={globalStyles.button}
                onPress={handleSubmit}>
                    <Text style={globalStyles.inputContainer}>
                        Enviar
                    </Text>
                </TouchableOpacity>

            </View>
        </View>
    )

    // Email

    return(
        <View style={globalStyles.container}>
            <View style={globalStyles.scrollContent}>
                <Text style={globalStyles.title}>
                    Formulário
                </Text>
                <View style={globalStyles.inputContainer}>
                    <TextInput style={[globalStyles.input, emailError && globalStyles.inputError]}
                    placeholder="Email completo"
                    value={email}
                    onChangeText={setEmail}>

                    </TextInput>
                    {emailError ? <Text style={globalStyles.errorText}>{emailError}</Text> : null}
                </View>

                <TouchableOpacity style={globalStyles.button}
                onPress={handleSubmit}>
                    <Text style={globalStyles.inputContainer}>
                        Enviar
                    </Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

