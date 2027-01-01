
const materialModel = require("../models/material.model");

// 1. GET all materials
const getAllMaterials = async (req, res) => {
    try {
        const materials = await materialModel.getAllMaterials();

        res.status(200).json({
            status: "success",
            message: "Materials retrieved successfully",
            data: materials
        });
    } catch (error) {
        console.error("Error fetching materials:", error.message);

        res.status(500).json({
            status: "error",
            message: "Failed to retrieve materials"
        });
    }
};

// 2. GET one material by ID
const getMaterialById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid material ID"
            });
        }

        const material = await materialModel.getMaterialById(id);

        if (!material) {
            return res.status(404).json({
                status: "error",
                message: "Material not found"
            });
        }

        res.status(200).json({
            status: "success",
            message: "Material retrieved successfully",
            data: material
        });
    } catch (error) {
        console.error("Error fetching material:", error.message);

        res.status(500).json({
            status: "error",
            message: "Failed to retrieve material"
        });
    }
};

// 3. POST - Add a new material
const createMaterial = async (req, res) => {
    try {
        const {
            name,
            description,
            quantity_on_hand,
            minimum_stock,
            unit
        } = req.body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            quantity_on_hand === undefined ||
            quantity_on_hand === null
        ) {
            return res.status(400).json({
                status: "error",
                message: "Material name and quantity are required"
            });
        }

        const quantity = Number(quantity_on_hand);
        const minimum = minimum_stock === undefined
            ? 5
            : Number(minimum_stock);

        const materialUnit = unit === undefined ? "pieces" : unit;

        if (
            !Number.isInteger(quantity) ||
            quantity < 0 ||
            !Number.isInteger(minimum) ||
            minimum < 0
        ) {
            return res.status(400).json({
                status: "error",
                message: "Quantity and minimum stock must be non-negative integers"
            });
        }

        if (
            typeof materialUnit !== "string" ||
            !materialUnit.trim() ||
            materialUnit.trim().length > 30
        ) {
            return res.status(400).json({
                status: "error",
                message: "Unit must be a non-empty text with a maximum of 30 characters"
            });
        }

        const material = await materialModel.createMaterial({
            name: name.trim(),
            description: description || null,
            quantity_on_hand: quantity,
            minimum_stock: minimum,
            unit: materialUnit.trim()
        });

        res.status(201).json({
            status: "success",
            message: "Material added successfully",
            data: material
        });
    } catch (error) {
        console.error("Error adding material:", error.message);

        if (error.code === "23505") {
            return res.status(409).json({
                status: "error",
                message: "This material already exists"
            });
        }

        res.status(500).json({
            status: "error",
            message: "Failed to add material"
        });
    }
};

// 4. PUT - Update an existing material
const updateMaterial = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid material ID"
            });
        }

        const {
            name,
            description,
            quantity_on_hand,
            minimum_stock,
            unit
        } = req.body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            quantity_on_hand === undefined ||
            quantity_on_hand === null
        ) {
            return res.status(400).json({
                status: "error",
                message: "Material name and quantity are required"
            });
        }

        const quantity = Number(quantity_on_hand);
        const minimum = minimum_stock === undefined
            ? 5
            : Number(minimum_stock);

        if (
            !Number.isInteger(quantity) ||
            quantity < 0 ||
            !Number.isInteger(minimum) ||
            minimum < 0
        ) {
            return res.status(400).json({
                status: "error",
                message: "Quantity and minimum stock must be non-negative integers"
            });
        }

        const existingMaterial = await materialModel.getMaterialById(id);

        if (!existingMaterial) {
            return res.status(404).json({
                status: "error",
                message: "Material not found"
            });
        }

        const materialUnit = unit === undefined
            ? existingMaterial.unit
            : unit;

        if (
            typeof materialUnit !== "string" ||
            !materialUnit.trim() ||
            materialUnit.trim().length > 30
        ) {
            return res.status(400).json({
                status: "error",
                message: "Unit must be a non-empty text with a maximum of 30 characters"
            });
        }

        const updatedMaterial = await materialModel.updateMaterial(id, {
            name: name.trim(),
            description: description || null,
            quantity_on_hand: quantity,
            minimum_stock: minimum,
            unit: materialUnit.trim()
        });

        res.status(200).json({
            status: "success",
            message: "Material updated successfully",
            data: updatedMaterial
        });

    } catch (error) {
        console.error("Error updating material:", error.message);

        if (error.code === "23505") {
            return res.status(409).json({
                status: "error",
                message: "This material name already exists"
            });
        }

        res.status(500).json({
            status: "error",
            message: "Failed to update material"
        });
    }
};

// Export controller functions
module.exports = {
    getAllMaterials,
    getMaterialById,
    createMaterial,
    updateMaterial
};
