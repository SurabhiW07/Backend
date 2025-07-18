const express = require("express");
const Products = require("../Model/Products");

exports.createProduct = async (req, res, next) => {
  try {
    const newProduct = await Products.create(req.body);
    res.status(200).json({
      message: "Product created successfull",
    });
  } catch (err) {
    next(err);
  }
};

exports.getAllProducts = async (req, res, next) => {
  try {
    const { category, minPrice, maxPrice, search } = req.query;
    const filter = {};
    if (category) {
      filter.category = category
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }
    const product = await Products.find(filter);
    res.status(200).json({
      message: "Product fetched successfull",
      product,
    });
  } catch (err) {
    next(err);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const product = await Products.findById(req.params.id);
    if (!product) {
      return res.status(400).json({
        message: "Product is not found",
      });
    }
    res.status(200).json({
      product,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const updated = await Products.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(400).json({
        message: "Product not found",
      });
    }
    res.status(200).json({
      message: "Product updation successfull",
      updated,
    });
  } catch (err) {
    next(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const deleted = await Products.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(400).json({
        message: "Product not found",
      });
    }
    res.status(200).json({
      message: "Product deleted",
      deleted,
    });
  } catch (err) {
    next(err);
  }
};