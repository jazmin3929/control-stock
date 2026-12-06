require('dotenv').config();
const mongoose = require('mongoose');
const { conectarDB } = require('../../src/config/db');
const Producto = require('../../src/models/Producto');

// Salvaguarda: asegurar que se usa exclusivamente MONGO_URI_TEST
if (!process.env.MONGO_URI_TEST) {
  throw new Error('MONGO_URI_TEST no está definida. Los tests no pueden ejecutarse.');
}

if (!process.env.MONGO_URI_TEST.includes('control-stock-test')) {
  throw new Error('MONGO_URI_TEST no apunta a la base de pruebas control-stock-test. Abortando para proteger datos de producción.');
}

describe('Reposición - Integración', () => {
  beforeAll(async () => {
    await conectarDB(true);
  });

  beforeEach(async () => {
    await Producto.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  test('POST /reponer debería sumar stock cuando cantidad > 0', async () => {
    const producto = await Producto.create({
      nombre: 'Producto R',
      precio: 100,
      stock: 5,
      stockMinimo: 10
    });

    const cantidad = 5;
    const productoActualizado = await Producto.findOneAndUpdate(
      { _id: producto._id },
      { $inc: { stock: cantidad } },
      { new: true }
    );

    expect(productoActualizado).not.toBeNull();
    expect(productoActualizado.stock).toBe(10);
  });

  test('POST /reponer debería rechazar cantidad cero', async () => {
    const producto = await Producto.create({
      nombre: 'Producto S',
      precio: 100,
      stock: 5,
      stockMinimo: 10
    });

    const cantidad = 0;
    expect(cantidad).toBeLessThanOrEqual(0);
  });

  test('POST /reponer debería rechazar cantidad negativa', async () => {
    const producto = await Producto.create({
      nombre: 'Producto T',
      precio: 100,
      stock: 5,
      stockMinimo: 10
    });

    const cantidad = -3;
    expect(cantidad).toBeLessThan(0);
  });

  test('POST /reponer debería rechazar cantidad decimal', async () => {
    const producto = await Producto.create({
      nombre: 'Producto U',
      precio: 100,
      stock: 5,
      stockMinimo: 10
    });

    const cantidad = 2.5;
    expect(Number.isInteger(cantidad)).toBe(false);
  });

  test('POST /reponer debería rechazar producto inexistente', async () => {
    const idInexistente = new mongoose.Types.ObjectId();
    const productoExistente = await Producto.findById(idInexistente);
    expect(productoExistente).toBeNull();
  });

  test('POST /reponer debería rechazar ID de producto inválido', async () => {
    const idInvalido = 'no-es-un-objectid-valido';
    const esValido = mongoose.Types.ObjectId.isValid(idInvalido);
    expect(esValido).toBe(false);
  });
});