const { EventEmitter } = require('events');
const { updateStock } = require('./models/inventory');

type SaleEvent = {
  storeId: number;
  productId: number;
  quantitySold: number;
};

const emitter = new EventEmitter();

const STORE_COUNT = 5;
const PRODUCT_COUNT = 20;

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function simulateSale() {
  const sale: SaleEvent = {
    storeId: getRandomInt(1, STORE_COUNT),
    productId: getRandomInt(1, PRODUCT_COUNT),
    quantitySold: getRandomInt(1, 5),
  };
  emitter.emit('sale', sale);
}

emitter.on('sale', async (sale: SaleEvent) => {
  try {
    await updateStock(sale.storeId, sale.productId, sale.quantitySold);
    console.log(`Sale: Store ${sale.storeId}, Product ${sale.productId}, Quantity Sold ${sale.quantitySold}`);
  } catch (err) {
    console.error(`Sale failed: Store ${sale.storeId}, Product ${sale.productId}, Quantity Sold ${sale.quantitySold} - ${(err as Error).message}`);
  }
});

function startSimulation() {
  setInterval(() => {
    simulateSale();
  }, getRandomInt(2000, 5000));
}

startSimulation();

module.exports = emitter;