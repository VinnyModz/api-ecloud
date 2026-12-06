import { Router } from "express";
import { JsonDatabase } from "wio.db";

const servers = new JsonDatabase({ databasePath: "database/servers" })
const router = Router();

router.post('/server/info', async (req, res) => {

    const { id } = req.body

    if (!servers.get(`${id}`)) {
        return res.status(400).json({ status: 400, message: "This server is does not exist." })
    }

    

    return res.status(200).json({ status: 200, info: servers.get(`${id}`) })
});

export default router;
