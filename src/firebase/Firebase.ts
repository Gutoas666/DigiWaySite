import { initializeApp, getApps, getApp, FirebaseError } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// Credenciais protegidas em variáveis de ambiente (.env.local).
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENTID,
}

// Mesma validação da versão App.
const obrigatorias = {
  VITE_FIREBASE_API_KEY: firebaseConfig.apiKey,
  VITE_FIREBASE_PROJECT_ID: firebaseConfig.projectId,
  VITE_FIREBASE_APP_ID: firebaseConfig.appId,
}

const ausentes = Object.entries(obrigatorias)
  .filter(([, valor]) => !String(valor ?? '').trim())
  .map(([nome]) => nome)

if (ausentes.length > 0) {
  const mensagem = 'Configuração do Firebase incompleta: ' + ausentes.join(', ')
  console.error(mensagem)
  throw new Error(mensagem)
}

const conexao = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)

// Autenticação (a persistência local é o padrão no navegador).
const autenticacao = getAuth(conexao)

// Banco de dados Firestore.
const bancoDados = getFirestore(conexao)

export { conexao, autenticacao, bancoDados, FirebaseError }
