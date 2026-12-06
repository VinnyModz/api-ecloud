import { Router } from "express";
import { JsonDatabase } from "wio.db";

const servers = new JsonDatabase({ databasePath: "database/servers" })
const router = Router();

router.post('/register/server', async (req, res) => {

    const { id, name, iconURL, proxy, vpn, alt } = req.body.data



    if (servers.get(`${id}`)) {
        return res.status(400).json({ status: 400, message: "This server is already registered." })
    }

    servers.set(`${id}.name`, name)
    servers.set(`${id}.iconURL`, iconURL)
    servers.set(`${id}.proxy`, proxy)
    servers.set(`${id}.vpn`, vpn)
    servers.set(`${id}.alt`, alt)

    return res.status(200).json({ status: 200, message: "Server registered successfully." })
});

export default router;
