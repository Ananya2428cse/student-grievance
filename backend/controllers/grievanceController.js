const Grievance = require("../models/Grievance");

// CREATE
exports.createGrievance = async (req, res, next) => {
  try {
    const grievance = await Grievance.create({
      ...req.body,
      user: req.user,
    });

    res.status(201).json(grievance);
  } catch (err) {
    next(err);
  }
};

// GET ALL (only user data)
exports.getAll = async (req, res, next) => {
  try {
    const data = await Grievance.find({ user: req.user });
    res.json(data);
  } catch (err) {
    next(err);
  }
};

// GET BY ID
exports.getById = async (req, res, next) => {
  try {
    const data = await Grievance.findById(req.params.id);

    if (!data) {
      const error = new Error("Not found");
      error.statusCode = 404;
      throw error;
    }

    res.json(data);
  } catch (err) {
    next(err);
  }
};

// UPDATE
exports.update = async (req, res, next) => {
  try {
    const data = await Grievance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(data);
  } catch (err) {
    next(err);
  }
};

// DELETE
exports.deleteG = async (req, res, next) => {
  try {
    await Grievance.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// SEARCH
exports.search = async (req, res, next) => {
  try {
    const data = await Grievance.find({
      title: { $regex: req.query.title, $options: "i" },
      user: req.user,
    });

    res.json(data);
  } catch (err) {
    next(err);
  }
};