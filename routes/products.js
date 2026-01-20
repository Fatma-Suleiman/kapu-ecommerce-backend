import express from 'express';
import { Product } from '../models/Product.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const search = req.query.search;

  let products = await Product.findAll();

  // Convert Sequelize models → plain JS objects
  let plainProducts = products.map(product => {
    const p = product.toJSON();
    return {
      ...p,
      priceKshs: p.priceCents   // 👈 map cents → kshs
    };
  });

  if (search) {
    const lowerCaseSearch = search.toLowerCase();

    plainProducts = plainProducts.filter(product => {
      const nameMatch = product.name
        .toLowerCase()
        .includes(lowerCaseSearch);

      const keywordsMatch = product.keywords.some(keyword =>
        keyword.toLowerCase().includes(lowerCaseSearch)
      );

      return nameMatch || keywordsMatch;
    });
  }

  res.json(plainProducts);
});

export default router;
