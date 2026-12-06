import { Router } from "express";
import { JsonDatabase } from "wio.db";

const servers = new JsonDatabase({ databasePath: "database/servers" })
const router = Router();

router.post('/config/server', async (req, res) => {

    const { id, role, webhook, vpn, proxy, alt, client_secret } = req.body

    if (!servers.get(`${id}`)) {
        return res.status(400).json({ status: 400, message: "This server is not registered." })
    }

    if (typeof role !== 'undefined') {
        servers.set(`${id}.role`, role);
    }

    if (typeof alt !== 'undefined') {
        servers.set(`${id}.alt`, alt ? true : false);
    }

    if (typeof proxy !== 'undefined') {
        servers.set(`${id}.proxy`, proxy ? true : false);
    }

    if (typeof vpn !== 'undefined') {
        servers.set(`${id}.vpn`, vpn ? true : false);
    }

    if (typeof webhook !== 'undefined') {
        servers.set(`${id}.webhook`, webhook);
    }

    if (typeof client_secret !== 'undefined') {
        servers.set(`${id}.client_secret`, client_secret);
    }

    return res.status(200).json({ status: 200, message: "Settings changed successfully." })
});

export default router;
