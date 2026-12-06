import { Router } from "express";
import { JsonDatabase } from "wio.db";
import axios from "axios";
import "dotenv/config"

const servers = new JsonDatabase({ databasePath: "database/servers" })
const router = Router();

router.post('/refresh/token', async (req, res) => {

    const { id, userId, refresh_token } = req.body

    if (!servers.get(`${id}`)) {
        return res.status(400).json({ status: 400, message: "This server is does not exist." })
    }

    try {
        const formData = new URLSearchParams({
            client_id: process.env.CLIENT_ID,
            client_secret: process.env.SECRET,
            grant_type: 'refresh_token',
            refresh_token: refresh_token
        })

        const response = await axios.post('https://discord.com/api/v10/oauth2/token', formData.toString(),
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        )

        const tokenInfo = response.data

        const usersArrayAll = servers.get(`${id}.users`);
        const usersIndex = usersArrayAll.findIndex(res => res.userId === userId);

        usersArrayAll[usersIndex].access_token = tokenInfo.access_token;
        usersArrayAll[usersIndex].refresh_token = tokenInfo.refresh_token;
        servers.set(`${id}.users`, usersArrayAll);

        return res.status(200).json({ status: 200, info: tokenInfo })

    } catch (err) {

        if (err.response.data.error === "invalid_grant") {
            let arrayUserRemove = servers.get(`${id}.users`)
            arrayUserRemove = arrayUserRemove.filter(res => res.userId !== userId);
            servers.set(`${id}.users`, arrayUserRemove)
            return res.status(400).json({ status: 400, message: "Invalid refresh token." })
        }

        console.log(err.response.data)
        return res.status(400).json({ status: 400, message: "Unable to refresh token." })
        
    }
});

export default router;
