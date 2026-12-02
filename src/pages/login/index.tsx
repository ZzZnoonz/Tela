import { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Input } from '../../components/input';
import { PrimaryButton } from '../../components/primaryButton';
import { themas } from '../../global/themes';
import type { RootStackParamList } from '../../routes/types';
import { style } from './styles';

const DEMO_EMAIL = 'admin@estoque.com';
const DEMO_PASSWORD = '123456';

type LoginNavigation = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export default function Login() {
  const navigation = useNavigation<LoginNavigation>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);
  const passwordRef = useRef<TextInput>(null);

  function validateFields() {
    if (!email.trim() || !password.trim()) {
      return 'Preencha o e-mail e a senha para continuar.';
    }

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!isValidEmail) {
      return 'Informe um endereço de e-mail válido.';
    }

    return null;
  }

  async function handleLogin() {
    if (loading) {
      return;
    }

    const validationMessage = validateFields();
    if (validationMessage) {
      setFeedback(validationMessage);
      return;
    }

    setFeedback('');
    setLoading(true);
    Keyboard.dismiss();

    await new Promise<void>((resolve) => {
      setTimeout(resolve, 700);
    });

    const validCredentials =
      email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;

    if (!validCredentials) {
      setFeedback('E-mail ou senha incorretos. Confira os dados de demonstração.');
      setLoading(false);
      return;
    }

    navigation.replace('Principal');
  }

  return (
    <SafeAreaView style={style.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={style.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={style.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={style.brand}>
            <View style={style.brandIcon}>
              <MaterialCommunityIcons
                name="warehouse"
                size={30}
                color={themas.Colors.text}
              />
            </View>
            <Text style={style.brandName}>STOCKFLOW</Text>
          </View>

          <View style={style.heading}>
            <Text style={style.eyebrow}>MINI ERP LOCAL</Text>
            <Text style={style.title}>Bem-vindo de volta</Text>
            <Text style={style.subtitle}>
              Entre para cadastrar produtos, consultar saldos e registrar baixas.
            </Text>
          </View>

          <View style={style.form}>
            <Text style={style.sectionTitle}>ACESSO AO SISTEMA</Text>

            <Input
              label="E-mail"
              icon="alternate-email"
              placeholder="seu@email.com"
              value={email}
              onChangeText={(value) => {
                setEmail(value);
                setFeedback('');
              }}
              editable={!loading}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
              submitBehavior="submit"
              accessibilityLabel="E-mail"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />

            <Input
              ref={passwordRef}
              label="Senha"
              icon="lock-outline"
              placeholder="Digite sua senha"
              value={password}
              onChangeText={(value) => {
                setPassword(value);
                setFeedback('');
              }}
              editable={!loading}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="password"
              textContentType="password"
              returnKeyType="done"
              accessibilityLabel="Senha"
              onSubmitEditing={handleLogin}
            />

            {feedback ? (
              <View style={style.feedback} accessibilityRole="alert">
                <MaterialCommunityIcons
                  name="alert-circle-outline"
                  size={18}
                  color={themas.Colors.red}
                />
                <Text style={style.feedbackText}>{feedback}</Text>
              </View>
            ) : null}

            <PrimaryButton
              label="ENTRAR"
              icon="login"
              loading={loading}
              accessibilityState={{ busy: loading, disabled: loading }}
              accessibilityLabel="Entrar no sistema"
              onPress={handleLogin}
            />
          </View>

          <View style={style.demoCard}>
            <MaterialCommunityIcons
              name="information-outline"
              size={20}
              color={themas.Colors.textMuted}
            />
            <View style={style.demoContent}>
              <Text style={style.demoTitle}>Acesso de demonstração</Text>
              <Text style={style.demoText}>{DEMO_EMAIL}</Text>
              <Text style={style.demoText}>Senha: {DEMO_PASSWORD}</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
