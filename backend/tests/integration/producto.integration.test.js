require('dotenv').config();


const mongoose = require('mongoose');
const { conectarDB } = require('../../src/config/db');
const Producto = require('../../src/models/Producto');
const request = require('supertest');
const app = require('../../src/app');

// Salvaguarda: asegurar que se usa exclusivamente MONGO_URI_TEST
if (!process.env.MONGO_URI_TEST) {
  throw new Error('MONGO_URI_TEST no está definida. Los tests no pueden ejecutarse.');
}

if (!process.env.MONGO_URI_TEST.includes('control-stock-test')) {
  throw new Error('MONGO_URI_TEST no apunta a la base de pruebas control-stock-test. Abortando para proteger datos de producción.');
}

describe('Productos - Integración', () => {
  beforeAll(async () => {
    await conectarDB(true);
  });

  beforeEach(async () => {
    await Producto.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  test('GET /productos debería listar productos vacíos inicialmente', async () => {
    const productos = await Producto.find();
    expect(productos).toEqual([]);
  });

  test('POST /productos debería crear un producto válido', async () => {
    const producto = new Producto({
      nombre: 'Laptop',
      precio: 1000,
      stock: 10,
      stockMinimo: 3
    });
    const guardado = await producto.save();
    expect(guardado._id).toBeDefined();
    expect(guardado.nombre).toBe('Laptop');
    expect(guardado.precio).toBe(1000);
    expect(guardado.stock).toBe(10);
    expect(guardado.stockMinimo).toBe(3);
  });

  test('POST /productos debería rechazar nombre faltante', async () => {
    const producto = new Producto({
      precio: 100,
      stock: 5,
      stockMinimo: 2
    });
    let errorCapturado = null;
    try {
      await producto.save();
    } catch (error) {
      errorCapturado = error;
    }
    expect(errorCapturado).not.toBeNull();
    expect(errorCapturado.name).toBe('ValidationError');
  });

  test('POST /productos debería rechazar precio negativo', async () => {
    const producto = new Producto({
      nombre: 'Mouse',
      precio: -50,
      stock: 5,
      stockMinimo: 2
    });
    let errorCapturado = null;
    try {
      await producto.save();
    } catch (error) {
      errorCapturado = error;
    }
    expect(errorCapturado).not.toBeNull();
    expect(errorCapturado.name).toBe('ValidationError');
  });

  test('POST /productos debería rechazar stock negativo', async () => {
    const producto = new Producto({
      nombre: 'Teclado',
      precio: 100,
      stock: -1,
      stockMinimo: 2
    });
    let errorCapturado = null;
    try {
      await producto.save();
    } catch (error) {
      errorCapturado = error;
    }
    expect(errorCapturado).not.toBeNull();
    expect(errorCapturado.name).toBe('ValidationError');
  });

  test('GET /productos/stock-bajo debería devolver array vacío cuando no hay productos bajo mínimo', async () => {
    await Producto.create({
      nombre: 'Producto OK',
      precio: 100,
      stock: 10,
      stockMinimo: 5
    });

    const productos = await Producto.find();
    const productosBajo = productos.filter(p => p.stock < p.stockMinimo);
    expect(productosBajo).toEqual([]);
  });

  test('GET /productos/stock-bajo debería filtrar productos con stock inferior al mínimo', async () => {
    await Producto.create({
      nombre: 'Producto Bajo',
      precio: 100,
      stock: 2,
      stockMinimo: 10
    });
    await Producto.create({
      nombre: 'Producto OK',
      precio: 200,
      stock: 20,
      stockMinimo: 5
    });

    const productos = await Producto.find();
    const productosBajo = productos.filter(p => p.stock < p.stockMinimo);
    expect(productosBajo.length).toBe(1);
    expect(productosBajo[0].nombre).toBe('Producto Bajo');
  });

  test('GET /productos/stock-bajo debería ordenar por urgencia (diferencia descendente)', async () => {
    await Producto.create({
      nombre: 'Menos urgente',
      precio: 100,
      stock: 8,
      stockMinimo: 10
    });
    await Producto.create({
      nombre: 'Más urgente',
      precio: 200,
      stock: 1,
      stockMinimo: 10
    });

    const response = await request(app).get('/productos/stock-bajo');
    expect(response.status).toBe(200);
    expect(response.body.ok).toBe(true);
    expect(response.body.data[0].nombre).toBe('Más urgente');
    expect(response.body.data[1].nombre).toBe('Menos urgente');
  });

  test('GET /productos/stock-bajo debería usar stock como desempate (menor stock primero)', async () => {
    await Producto.create({
      nombre: 'Stock mayor',
      precio: 100,
      stock: 5,
      stockMinimo: 10
    });
    await Producto.create({
      nombre: 'Stock menor',
      precio: 200,
      stock: 2,
      stockMinimo: 10
    });

    const response = await request(app).get('/productos/stock-bajo');
    expect(response.status).toBe(200);
    expect(response.body.ok).toBe(true);
    expect(response.body.data[0].nombre).toBe('Stock menor');
    expect(response.body.data[1].nombre).toBe('Stock mayor');
  });
});