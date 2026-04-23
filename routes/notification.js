import express from "express";
import Notification from "./models/Notification.js";

const Router = express.Router();

//GET ALL NOTIFICATION FOR USER //
router.get("userId", async (req, res) =>{
    const notifications = await Notification.find({
        userId: req.params.userId,
    }).sort({createdAt: -1});

    res.json(notifications);
});

//MARK AS READ //

router.put("/:id/read", async (req, res) =>{
    await Notification.findByIdAndUpdate(req.params.id, {
        isRead: true,
    });
    res.json({ success: true});
});

export default router;