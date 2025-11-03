<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-6 col-xl-4">
        <div class="card shadow-sm border-0">
          <div class="card-body p-4">
            <h1 class="h3 text-center mb-3">Pokeguía</h1>
            <p class="text-center text-muted mb-4">
              Inicia sesión para buscar pokémon y revisar sus movimientos.
            </p>
            <form @submit.prevent="handleLogin">
              <div class="mb-3">
                <label class="form-label" for="email">Correo electrónico</label>
                <input
                  id="email"
                  v-model="email"
                  class="form-control"
                  type="email"
                  placeholder="Ej: ash.ketchum@poke.com"
                  required
                />
              </div>
              <div class="mb-3">
                <label class="form-label" for="password">Contraseña</label>
                <input
                  id="password"
                  v-model="password"
                  class="form-control"
                  type="password"
                  placeholder="Ingresa tu contraseña"
                  minlength="6"
                  required
                />
              </div>
              <button class="btn btn-success w-100" type="submit" :disabled="loading">
                <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                Ingresar
              </button>
            </form>
            <button class="btn btn-outline-primary w-100 mt-3" type="button" @click="handleRegister" :disabled="loading">
              Crear nueva cuenta
            </button>
            <div class="d-flex align-items-center justify-content-between mt-4">
              <button class="btn btn-link px-0" type="button" @click="checkConnection">
                Probar conexión Firebase
              </button>
              <span v-if="connectionStatus" :class="statusClass">
                {{ connectionStatus }}
              </span>
            </div>
            <p v-if="errorMessage" class="alert alert-danger mt-3 mb-0" role="alert">
              {{ errorMessage }}
            </p>
            <p v-if="successMessage" class="alert alert-success mt-3 mb-0" role="alert">
              {{ successMessage }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import {
  auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  testFirebaseConnection,
} from '../services/firebase.js';

const router = useRouter();

const email = ref('');
const password = ref('');
const loading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');
const connectionMessage = ref('');

const connectionStatus = computed(() => connectionMessage.value);
const statusClass = computed(() =>
  connectionMessage.value.includes('OK') ? 'text-success fw-semibold' : 'text-danger fw-semibold',
);

const resetMessages = () => {
  errorMessage.value = '';
  successMessage.value = '';
};

const handleLogin = async () => {
  resetMessages();
  loading.value = true;
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value);
    successMessage.value = 'Inicio de sesión exitoso. Redirigiendo...';
    await router.push({ name: 'home' });
  } catch (error) {
    errorMessage.value = mapFirebaseError(error);
  } finally {
    loading.value = false;
  }
};

const handleRegister = async () => {
  resetMessages();
  loading.value = true;
  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value);
    successMessage.value = 'Cuenta creada correctamente. Ahora puedes iniciar sesión.';
  } catch (error) {
    errorMessage.value = mapFirebaseError(error);
  } finally {
    loading.value = false;
  }
};

const checkConnection = () => {
  const isConnected = testFirebaseConnection();
  connectionMessage.value = isConnected
    ? 'Conexión a Firebase OK'
    : 'No fue posible validar la conexión';
};

const mapFirebaseError = (error) => {
  if (!error?.code) {
    return 'Ocurrió un error inesperado. Inténtalo nuevamente.';
  }
  switch (error.code) {
    case 'auth/user-not-found':
      return 'El usuario no existe. Puedes crearlo con el botón "Crear nueva cuenta".';
    case 'auth/wrong-password':
      return 'La contraseña es incorrecta.';
    case 'auth/email-already-in-use':
      return 'Ese correo ya está registrado.';
    case 'auth/invalid-email':
      return 'El formato del correo no es válido.';
    case 'auth/weak-password':
      return 'La contraseña debe tener al menos 6 caracteres.';
    default:
      return 'Error de autenticación. Revisa los datos e inténtalo nuevamente.';
  }
};
</script>
