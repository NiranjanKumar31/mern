
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    getTasks,
    addTask,
    updateTask,
    updateStatus,
    deleteTask
} = require("../controller/taskcontroller");

router.get("/", authmiddleware, getTasks);

router.post("/", authmiddleware, addTask);

router.put("/:id", authmiddleware, updateTask);

router.patch("/:id/status", authmiddleware, updateStatus);

router.delete("/:id", authmiddleware, deleteTask);

module.exports = router;
