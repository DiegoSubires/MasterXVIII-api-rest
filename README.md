# Rick & Morty Explorer 🚀

Proyecto desarrollado para la práctica de **API REST & GraphQL** con React, TypeScript y Vite. La aplicación permite explorar el universo de Rick y Morty, paginar personajes y guardar frases célebres personalizadas localmente.

---

## 📌 Enfoque de la Práctica

El objetivo principal ha sido aprender a consumir servicios web bajo **tres metodologías de arquitectura distintas**, integrando además un servidor Mock local para la persistencia de datos propia (`bestSentence`).

1. **REST (Axios):** Consumo del endpoint REST oficial de Rick & Morty combinado con peticiones a un servidor `json-server` local.
2. **GraphQL (Fetch Nativo):** Peticiones `POST` manuales utilizando la API nativa de JavaScript hacia el endpoint de GraphQL.
3. **GraphQL (Apollo Client):** Uso del cliente oficial de Apollo con sus hooks (`useQuery`) e integración tipada con `TypedDocumentNode`.

---

## 🔀 Estructura de Ramas

El repositorio está organizado en las siguientes ramas para facilitar la revisión de cada metodología:

| Rama                    | Descripción                                                                  |
| :---------------------- | :--------------------------------------------------------------------------- |
| `main`                  | Código base y documentación global del repositorio.                          |
| `feature/rest`          | Implementación del consumo mediante **REST** con Axios.                      |
| `feature/graphql-fetch` | Implementación de **GraphQL** mediante `fetch` nativo.                       |
| `feature/apollo`        | Implementación activa con **Apollo Client** y tipado estricto.               |
| `feature/challenges`    | Resolución de los **desafíos y retos opcionales** propuestos en la práctica. |

---

## ⚙️ Instalación y Puesta en Marcha

### 1. Requisitos Previos

- Node.js (v18 o superior)
- npm o pnpm

### 2. Instalación de dependencias

```bash
npm install
```

### 3. Ejecutar la aplicación en desarrollo

Lanza tanto el servidor de Vite como el servidor Mock (json-server) para la persistencia local:

Bash

# Servidor de desarrollo (Frontend)

```bash
npm run dev
```

# Servidor Mock local (JSON Server en puerto 3000)

```bash
npm run start:mock
```

## 🛠️ Tecnologías Utilizadas

Frontend: React 19, TypeScript, Vite.

Estilos: SCSS Modules.

GraphQL: Apollo Client, @apollo/client/react.

REST & Mocking: Axios, JSON Server.

Routing: React Router DOM v7.
