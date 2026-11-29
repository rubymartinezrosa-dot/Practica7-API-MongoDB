# Práctica 7 - API REST de productos con MongoDB

## Descripción

En esta práctica adapté la API REST de productos que había realizado anteriormente para trabajar con una base de datos MongoDB. Utilicé Mongoose para conectar el proyecto con MongoDB Atlas y guardar la información de los productos.

## Todo lo que utilicé:

Node.js
Express
MongoDB Atlas
Mongoose
dotenv

## Cómo ejecutar

```bash
npm install
npm start
```

El servidor corre en http://localhost:3000

## Endpoints

| Método | Ruta              | Estado        |
|--------|-------------------|---------------|
| GET    | /productos        | Implementado  |
| GET    | /productos/:id    | Implementado  |
| POST   | /productos        | Implementado  |
| PUT    | /productos/:id    | Implementado  |
| DELETE | /productos/:id    | Implementado  |

## Funcionalidades que implementé

GET: me permite consultar todos los productos guardados en MongoDB o buscar uno específico utilizando su id.

POST: me permite registrar productos nuevos, comprobando que se completen todos los campos obligatorios.

PUT: me permite actualizar la información de un producto que ya existe en la base de datos.

DELETE: me permite eliminar un producto utilizando su id y devuelve los datos del producto eliminado.