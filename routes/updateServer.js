import { Router } from "express";
import { JsonDatabase } from "wio.db";

const servers = new JsonDatabase({ databasePath: "database/servers" })
const router = Router();

router.post('/update/server', async (req, res) => {

    const { id, newId, name, iconURL } = req.body

    if (!servers.get(`${id}`)) {
        return res.status(400).json({ status: 400, message: "This server is not found." })
    }

    if (id === newId) {
        return res.status(400).json({ status: 400, message: "This server is already registered." })
    }

    servers.set(`${newId}`, servers.get(`${id}`))
    servers.delete(`${newId}.role`)
    servers.delete(`${newId}.webhook`)
    servers.delete(`${newId}.name`)
    servers.delete(`${newId}.id`)
    servers.delete(`${newId}.iconURL`)

    servers.delete(`${id}`)

    servers.set(`${newId}.name`, name)
    servers.set(`${newId}.iconURL`, iconURL)
    servers.set(`${newId}.id`, newId)

   
    return res.status(200).json({ status: 200, message: "Server updated successfully." })
});

export default router;
