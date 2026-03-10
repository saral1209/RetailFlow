const { emitter } = require('./events');
const { checkLowStock } = require('./models/inventory');

type SaleEvent = {
  storeId: number;
  productId: number;
  quantitySold: number;
};

emitter.on('sale', async (sale: SaleEvent) => {
  try {
    const isLow = await checkLowStock(sale.storeId, sale.productId);
    if (isLow) {
      console.log(`Auto-Replenish triggered for product ${sale.productId} at store ${sale.storeId}`);
      // Uncomment below to send email notification
      /*
      import nodemailer from 'nodemailer';
      const transporter = nodemailer.createTransport({
        host: 'smtp.example.com',
        port: 587,
        auth: {
          user: 'your_email@example.com',
          pass: 'your_password',
        },
      });
      await transporter.sendMail({
        from: '"RetailFlow" <your_email@example.com>',
        to: 'manager@example.com',
        subject: `Auto-Replenish: Product ${sale.productId} at Store ${sale.storeId}`,
        text: `Stock is low for product ${sale.productId} at store ${sale.storeId}.`,
      });
        */
      }
    } catch (err) {
      console.error(`Replenishment check failed: ${(err as Error).message}`);
    }
  });