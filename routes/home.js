import { Router } from "express";

const router = Router();

router.get('/', async (req, res) => {
   res.redirect("https://discord.gg/infinitytools")
});

export default router;
