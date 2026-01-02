# 🏎️ Sistema ABM – Fórmula 1

## 📌 Descripción General

Este proyecto consiste en una aplicación **ABM (Alta, Baja y Modificación)** con temática de **Fórmula 1**, desarrollada bajo una arquitectura **Full Stack**. El sistema permite gestionar información del dominio de la Fórmula 1, incluyendo **equipos, automóviles, circuitos, grandes premios, entre otros**, mediante una interfaz web que consume una **API REST**.

El proyecto tiene un enfoque **académico**, orientado a aplicar buenas prácticas de diseño, separación de responsabilidades y comunicación cliente-servidor.

---

## 🏗️ Arquitectura del Proyecto

La aplicación está dividida en dos módulos independientes:

### 🔹 Backend (API REST)

* Desarrollado con **Node.js** y **Express**
* Expone endpoints REST para cada entidad del dominio
* Maneja la lógica de negocio y los datos
* Arquitectura en capas: modelos, servicios, rutas y middlewares

### 🔹 Frontend (Cliente Web)

* Desarrollado con **React**
* Utiliza **Vite** como entorno de desarrollo
* Consume la API REST mediante servicios específicos
* Implementa vistas ABM para cada entidad

---

## ⚙️ Funcionalidades

* ✅ Alta de registros
* ✏️ Modificación de registros existentes
* ❌ Baja de registros
* 📄 Listado y consulta de datos
* 🔄 Comunicación Frontend ↔ Backend mediante API REST
* 🧱 Separación clara entre lógica de negocio y presentación

---

## 🚀 Puesta en Marcha

### 📌 Requisitos

* Node.js 
* npm

### ▶️ Backend

```bash
cd backend
npm install
npm start
```

### ▶️ Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend se ejecuta en:

```
http://localhost:5173
```

⚠️ Para el correcto funcionamiento del sistema, **backend y frontend deben ejecutarse simultáneamente**.

---

## 🧪 Testing

El backend cuenta con configuración para pruebas utilizando **Jest**, ubicadas en la carpeta `test`.

---

## 🎯 Objetivos Académicos

* Implementar un sistema ABM completo
* Aplicar arquitectura cliente-servidor
* Diseñar una API REST
* Modelar un dominio real (Fórmula 1)
* Organizar un proyecto Full Stack de forma modular

---

## ✍️ Autoría

Proyecto realizado con fines académicos para la carrera **Ingeniería en Sistemas**.

---

🏁 *"En la Fórmula 1, como en el desarrollo de software, la precisión lo es todo."*
