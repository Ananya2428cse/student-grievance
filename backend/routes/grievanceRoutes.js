const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const ctrl = require("../controllers/grievanceController");

router.post("/grievances", auth, ctrl.createGrievance);
router.get("/grievances", auth, ctrl.getAll);
router.get("/grievances/search", auth, ctrl.search);
router.get("/grievances/:id", auth, ctrl.getById);
router.put("/grievances/:id", auth, ctrl.update);
router.delete("/grievances/:id", auth, ctrl.deleteG);

module.exports = router;