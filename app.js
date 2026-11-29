
// aqui cargo las variables del archivo .env 
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()
const PORT = process.env.PORT || 3000

// esto me permite trabajar con datos json
app.use(express.json())


// esta parte es para conectarme con mongo usando la direccion que guarde en el .env
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conexion exitosa con MongoDB')

        // el servidor solamente va a iniciar cuando la conexion con MongoDB funcione
        app.listen(PORT, () => {
             console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        // si ocurre algun problema al conectarme con mongo, aqui muestro el error
        console.error('Error al conectar con MongoDB:', error.message)
    })

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        // aqui busco todos los productos que estan guardados en mongo
        const productos = await Producto.find()

        // y aqui devuelvo la lista de productos en formato json
        res.json(productos)

    } catch (error) {
        // si ocurre algun error al consultar los productos, respondo con un 500
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
})

// GET - Obtener un producto por id
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        // para comprobar si el producto existe, si no existe respondo con un 404
        if (!producto) {
            return res.status(404).json({ mensaje: 'No se encontro el producto que estabas buscando' })
        }

        res.json(producto)

    } catch (error) {
        // si el id tiene un formato incorrecto, respondo con un 400
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

// POST - Crear nuevo producto

app.post('/productos', async (req, res) => {
    try {
      
        const { nombre, descripcion, precio } = req.body

        // aqui reviso que no falte ningun campo, si falta alguno respondo 400
        if (!nombre || !descripcion || precio === undefined || precio === null || precio === '') {
            return res.status(400).json({ mensaje: 'Debes completar todos los campos del producto' })
        }

        // aqui creo el producto y lo guardo directamente en mongo
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio: Number(precio)
        })

        // devuelvo el producto creado con el codigo 201
        res.status(201).json(nuevoProducto)

    } catch (error) {
        // si ocurre algun error al guardar el producto, respondo con un 400
        res.status(400).json({ mensaje: 'Error al crear el producto' })
    }
})

// PUT - Actualizar producto

app.put('/productos/:id', async (req, res) => {
    try {
       
        const id = req.params.id

        // primero busco el producto para comprobar si existe
        const productoExistente = await Producto.findById(id)

        // si no encuentro el producto respondo con un 404
        if (!productoExistente) {
            return res.status(404).json({ mensaje: 'No se encontro el producto que estabas buscando' })
        }

        // aqui obtengo los nuevos datos que quiero colocarle al producto
        const { nombre, descripcion, precio } = req.body

        // para comprobar que no falte ninguno de los campos obligatorios
        if (!nombre || !descripcion || precio === undefined || precio === null || precio === '') {
            return res.status(400).json({ mensaje: 'Debes completar todos los campos del producto' })
        }

        // aqui actualizo el producto que encontre en MongoDB
        const productoActualizado = await Producto.findByIdAndUpdate(
            id,
            { nombre, descripcion, precio: Number(precio) },
            { new: true, runValidators: true }
        )

        // devuelvo los datos del producto ya actualizado con un 200
        res.status(200).json(productoActualizado)

    } catch (error) {
        // si el id no es valido o los datos tienen algun problema, respondo con un 400
        res.status(400).json({ mensaje: 'Id no valido o datos incorrectos' })
    }
})

// DELETE - Eliminar producto

app.delete('/productos/:id', async (req, res) => {
    try {
        // aqui busco el producto por su id y lo elimino de MongoDB
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        // si no encuentro el producto, respondo con un 404
        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'No se encontro el producto que estabas buscando' })
        }

        // aqui confirmo que el producto fue eliminado
        // tambien devuelvo los datos que tenia antes de eliminarlo
        res.status(200).json({
            mensaje: 'El producto fue eliminado',
            producto: productoEliminado
        })

    } catch (error) {
        // si el id tiene un formato incorrecto, respondo con un 400
        res.status(400).json({ mensaje: 'El Id no es valido' })
    }
})
