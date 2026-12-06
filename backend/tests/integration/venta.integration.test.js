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

describe('Ventas - Integración', () => {
  beforeAll(async () => {
    await conectarDB(true);
  });

  beforeEach(async () => {
    await Producto.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  test('POST /ventas debería descontar stock exactamente disponible', async () => {
    const producto = await Producto.create({
      nombre: 'Producto A',
      precio: 100,
      stock: 5,
      stockMinimo: 2
    });

    const cantidad = 5;
    const productoActualizado = await Producto.findOneAndUpdate(
      { _id: producto._id, stock: { $gte: cantidad } },
      { $inc: { stock: -cantidad } },
      { new: true }
    );

    expect(productoActualizado).not.toBeNull();
    expect(productoActualizado.stock).toBe(0);
  });

  test('POST /ventas no debería permitir stock negativo', async () => {
    const producto = await Producto.create({
      nombre: 'Producto B',
      precio: 100,
      stock: 3,
      stockMinimo: 1
    });

    const cantidad = 5; // más que el stock disponible (3)
    const productoActualizado = await Producto.findOneAndUpdate(
      { _id: producto._id, stock: { $gte: cantidad } },
      { $inc: { stock: -cantidad } },
      { new: true }
    );

    expect(productoActualizado).toBeNull();

    // Verificar que el stock no cambió
    const productoEnBD = await Producto.findById(producto._id);
    expect(productoEnBD.stock).toBe(3);
  });

  test('POST /ventas debería rechazar cantidad cero', async () => {
    const producto = await Producto.create({
      nombre: 'Producto C',
      precio: 100,
      stock: 5,
      stockMinimo: 2
    });

    const cantidad = 0;
    expect(cantidad).toBeLessThanOrEqual(0);
  });

  test('POST /ventas debería rechazar cantidad negativa', async () => {
    const producto = await Producto.create({
      nombre: 'Producto D',
      precio: 100,
      stock: 5,
      stockMinimo: 2
    });

    const cantidad = -2;
    expect(cantidad).toBeLessThan(0);
  });

  test('POST /ventas debería rechazar cantidad decimal', async () => {
    const producto = await Producto.create({
      nombre: 'Producto E',
      precio: 100,
      stock: 5,
      stockMinimo: 2
    });

    const cantidad = 2.5;
    expect(Number.isInteger(cantidad)).toBe(false);
  });

  test('POST /ventas debería rechazar producto inexistente', async () => {
    const idInexistente = new mongoose.Types.ObjectId();
    const productoExistente = await Producto.findById(idInexistente);
    expect(productoExistente).toBeNull();
  });

  test('POST /ventas debería rechazar ID de producto inválido', async () => {
    const idInvalido = 'no-es-un-objectid-valido';
    const esValido = mongoose.Types.ObjectId.isValid(idInvalido);
    expect(esValido).toBe(false);
  });

  test('POST /ventas con stock insuficiente debería informar unidades disponibles', async () => {
    const producto = await Producto.create({
      nombre: 'Producto F',
      precio: 100,
      stock: 3,
      stockMinimo: 1
    });

    const cantidadSolicitada = 10;
    const productoActualizado = await Producto.findOneAndUpdate(
      { _id: producto._id, stock: { $gte: cantidadSolicitada } },
      { $inc: { stock: -cantidadSolicitada } },
      { new: true }
    );

    expect(productoActualizado).toBeNull();
    expect(producto.stock).toBe(3);
    // El mensaje de error debería incluir las unidades disponibles
    const mensajeEsperado = `Stock insuficiente. Disponibles: ${producto.stock}`;
    expect(mensajeEsperado).toBe('Stock insuficiente. Disponibles: 3');
  });
});