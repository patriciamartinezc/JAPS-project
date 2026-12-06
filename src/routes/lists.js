/*
  src/routes/lists.js - the fixed lists (categories, sizes, statuses...) as an API
  Practice 2, Part C: the React selects are filled from here.
*/
const express = require("express");
const { CATEGORIES } = require("../validators/garmentsValidator");
const { CITIES } = require("../validators/storesValidator");
const { SEASONS } = require("../validators/looksValidator");
const { STATUSES: ORDER_STATUSES, COUNTRIES } = require("../validators/ordersValidator");
const { SIZES } = require("../validators/orderItemsValidator");
const { STATUSES: REPAIR_STATUSES } = require("../validators/repairsValidator");
const { ORIGINS } = require("../validators/fabricsValidator");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    categories: CATEGORIES,
    cities: CITIES,
    seasons: SEASONS,
    orderStatuses: ORDER_STATUSES,
    countries: COUNTRIES,
    sizes: SIZES,
    repairStatuses: REPAIR_STATUSES,
    origins: ORIGINS,
  });
});

module.exports = router;