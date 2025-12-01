// src/auth/users.ts
// Lista de usuarios autorizados para iniciar sesión

export interface AuthUser {
  email: string;
  password: string;
  name: string;
  role: string;
}

// NOTA: En producción, las contraseñas deben estar hasheadas y almacenadas de forma segura
// Este es un sistema temporal para desarrollo
export const authorizedUsers: AuthUser[] = [
  {
    email: "ramireznicc@proton.me",
    password: "messi4395",
    name: "Nicolás Ramírez",
    role: "Administrador"
  },
  {
    email: "test@test.com",
    password: "1234",
    name: "Juan Perez",
    role: "Ventas"
  }
];

export const validateUser = (email: string, password: string): AuthUser | null => {
  const user = authorizedUsers.find(
    (u) => u.email === email && u.password === password
  );

  return user || null;
};
