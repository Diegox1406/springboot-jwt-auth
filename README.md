# Spring Boot JWT Authentication with Angular

Sistema de autenticación completo con JWT (JSON Web Tokens) implementado con Spring Boot en el backend y Angular en el frontend.

## Características

- Autenticación con JWT
- Registro de usuarios
- Login seguro
- Protección de rutas con Guards
- Interceptores HTTP para agregar tokens automáticamente
- Dashboard protegido
- CORS configurado
- Integración con MySQL

## Tecnologías

### Backend
- Java 17
- Spring Boot 3.5.6
- Spring Security
- Spring Data JPA
- JWT (JSON Web Tokens)
- MySQL
- Lombok
- Maven

### Frontend
- Angular 19
- TypeScript
- RxJS
- Signals
- Standalone Components

## Requisitos Previos

- Java 17 o superior
- Node.js 18 o superior
- MySQL 8.0 o superior
- Maven 3.6 o superior
- Angular CLI 19

## Instalación

### 1. Configurar Base de Datos

Crear la base de datos en MySQL:

```sql
CREATE DATABASE jwtdb;
USE jwtdb;
```

### 2. Configurar Backend

```bash
cd backend
```

Editar `src/main/resources/application.properties` si es necesario:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/jwtdb?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=root
```

Compilar y ejecutar:

```bash
mvn clean install
mvn spring-boot:run
```

El backend estará disponible en `http://localhost:8080`

### 3. Configurar Frontend

```bash
cd frontend/login-angular
```

Instalar dependencias:

```bash
npm install
```

Ejecutar en modo desarrollo:

```bash
npm start
```

O con Angular CLI:

```bash
ng serve
```

El frontend estará disponible en `http://localhost:4200`


