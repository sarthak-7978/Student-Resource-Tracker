const Resource = require('../models/Resource');

// @desc Get all study resources
// @route GET /api/resources
// @access Public
const getResources = async (req, res) => {
    try {
        const resources = await Resource.find().sort({ createdAt: -1 });
        res.status(200).json(resources);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Create a study resource
// @route POST /api/resources
// @access Public
const createResource = async (req, res) => {
    const { title, subject, semester, link } = req.body;

    if (!title || !subject || !semester || !link) {
        return res.status(400).json({ message: 'All fields (title, subject, semester, link) are required.' });
    }

    try {
        const resource = await Resource.create({
            title,
            subject,
            semester: Number(semester),
            link
        });
        res.status(201).json(resource);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc Update a study resource
// @route PUT /api/resources/:id
// @access Public
const updateResource = async (req, res) => {
    const { id } = req.params;
    const { title, subject, semester, link } = req.body;

    try {
        const resource = await Resource.findById(id);

        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }

        if (title) resource.title = title;
        if (subject) resource.subject = subject;
        if (semester) resource.semester = Number(semester);
        if (link) resource.link = link;

        const updatedResource = await resource.save();
        res.status(200).json(updatedResource);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc Delete a study resource
// @route DELETE /api/resources/:id
// @access Public
const deleteResource = async (req, res) => {
    const { id } = req.params;

    try {
        const resource = await Resource.findById(id);

        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }

        await resource.deleteOne();
        res.status(200).json({ message: 'Resource deleted successfully', id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getResources,
    createResource,
    updateResource,
    deleteResource
};
