import { Router } from "express";
import axios from "axios";
import { JsonDatabase } from "wio.db";
import { errorPage, verifyPage } from "../pages/index.js";
import { notFoundPage } from "../pages/404.js";

import "dotenv/config";

const servers = new JsonDatabase({ databasePath: "database/servers" })

const router = Router();

router.get('/v1/callback', async (req, res) => {

    const { code, state } = req.query

    const xForwardedFor = req.headers['x-forwarded-for'];
    const ip = xForwardedFor ? xForwardedFor.split(',')[0] : 'IP não disponível';
    
    const userAgentInfo = req.useragent;
    const checkSecurity = await axios.get(`https://vpnapi.io/api/${ip}?key=a3d4407e7bbe492e838cb8cef23978fd`)
    const ipInfo = checkSecurity.data

    if (!state || !code) {
        return res.status(404).send(await notFoundPage())
    }

    const [id] = state.split(" ")

    if (!servers.get(`${id}`)) {
        return res.status(404).json({ status: 404, message: "Server not found" })
    }

    if (code) {
        try {

            if (servers.get(`${id}.proxy`)) {
                if (ipInfo.security.proxy) {
                    return res.status(400).send(await errorPage({ id: id, error: "Este servidor não permite uso de Proxy." }))
                }
            }

            if (servers.get(`${id}.vpn`)) {
                if (ipInfo.security.vpn) {
                    return res.status(400).send(await errorPage({ id: id, error: "Este servidor não permite uso de VPN." }))
                }
            }

            if (!servers.get(`${id}.users`)) {
                await servers.set(`${id}.users`, [])
            }


            const tokenResponseData = await axios.post('https://discord.com/api/oauth2/token',
                new URLSearchParams({
                    client_id: process.env.CLIENT_ID,
                    client_secret: process.env.SECRET,
                    code,
                    scope: 'identify',
                    grant_type: 'authorization_code',
                    redirect_uri: `${process.env.API_BASE}/v1/callback`
                }).toString(),
                {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    }
                })

            const oauthData = tokenResponseData.data

            if (oauthData.error) {
                return res.status(403).json({ status: 403, message: String(oauthData.error_description) })
            }

            const userData = await axios.get('https://discord.com/api/users/@me', {
                headers: {
                    Authorization: `${oauthData.token_type} ${oauthData.access_token}`
                }
            })

            const userInfo = userData.data
            const userCheck = servers.get(`${id}.users`).find(res => res.userId === userInfo.id);

            const binary = BigInt(userInfo.id).toString(2).padStart(64, '0').slice(0, 42);
            const timestamp = parseInt(binary, 2) + 1420070400000;
            const tmsCreation = new Date(timestamp);

            const discordTimestamp = Math.floor(tmsCreation.getTime() / 1000);

            if (!userCheck) {
                servers.push(`${id}.users`, {
                    ip: ipInfo.ip,
                    user: userInfo.username,
                    userId: userInfo.id,
                    email: userInfo.email,
                    since: discordTimestamp,
                    access_token: oauthData.access_token,
                    refresh_token: oauthData.refresh_token,
                    vpn: ipInfo.security.vpn,
                    proxy: ipInfo.security.proxy,
                    alt: false
                })

                axios.put(`https://discord.com/api/guilds/1268719838654632058/members/${userInfo.id}`, {
                    access_token: oauthData.access_token
                }, {
                    headers: {
                        Authorization: `Bot ${process.env.TOKEN}`
                    }
                }).catch(err => {
                    console.log(err.response.data)
                })
                
            } else {
                const usersArray = servers.get(`${id}.users`);
                const usersIndex = usersArray.findIndex(res => res.id === userInfo.id);

                if (usersIndex !== -1) {
                    usersArray[usersIndex].access_token = oauthData.access_token;
                    usersArray[usersIndex].refresh_token = oauthData.refresh_token;
                    servers.set(`${id}.users`, usersArray);
                }
            }

            const usersArrayAll = servers.get(`${id}.users`);

            const ipCount = usersArrayAll.reduce((acc, user) => {
                if (user.ip === ipInfo.ip) {
                    acc += 1;
                }
                return acc;
            }, 0);

            const altCheck = ipCount > 1;

            if (altCheck) {

                if (servers.get(`${id}.alt`)) {
                    const usersIndex = usersArrayAll.findIndex(res => res.userId === userInfo.id);
                    usersArrayAll[usersIndex].alt = true;
                    servers.set(`${id}.users`, usersArrayAll);

                    return res.status(400).send(await errorPage({ id: id, error: "Este servidor não permite contas Alt." }))
                }

                const usersIndex = usersArrayAll.findIndex(res => res.userId === userInfo.id);
                usersArrayAll[usersIndex].alt = true;
                servers.set(`${id}.users`, usersArrayAll);
            }


            if (servers.get(`${id}.webhook`) && !userCheck) {
                await axios.post(servers.get(`${id}.webhook`), {
                    embeds: [
                        {
                            title: 'Usuário verificado',
                            description: `- 👤 | **Membro:** <@${userInfo.id}> - \`${userInfo.id}\`\n- ⏰ | **Criada em:** <t:${discordTimestamp}:d>\n- 📩 | **E-mail:** ||\`${userInfo.email}\`||\n- 🌐 | **IP:** ||\`${ipInfo.ip}\`|| [Mais Informações](https://ip-api.com/#${ipInfo.ip})\n- 🔒 | **VPN:** \`${ipInfo.security.vpn ? "🟢 Sim" : "🔴 Não"}\`\n- 🔀 | **Proxy:** \`${ipInfo.security.proxy ? "🟢 Sim" : "🔴 Não"}\`\n- 👥 | **Alt:** \`${altCheck ? "🟢 Sim" : "🔴 Não"}\`\n- 🌍 | **Navegador:** \`${userAgentInfo.browser}\`\n- 💻 | **Plataforma:** \`${userAgentInfo.platform}\``,
                            color: 5763719,
                            timestamp: new Date(),
                            footer: {
                                text: `${userInfo.username}`,
                                icon_url: `https://cdn.discordapp.com/avatars/${userInfo.id}/${userInfo.avatar}.png?size=2048`
                            },
                        }
                    ]
                })
            }

            if (!userCheck) {
                await axios.post(`${process.env.LOGS}`, {
                    embeds: [
                        {
                            author: {
                                name: servers.get(`${id}.name`),
                                icon_url: servers.get(`${id}.iconURL`)
                            },
                            description: `- 👤 | **Membro:** <@${userInfo.id}> - \`${userInfo.id}\`\n- ⏰ | **Criada em:** <t:${discordTimestamp}:d>\n- 📩 | **E-mail:** ||\`${userInfo.email}\`||\n- 🌐 | **IP:** ||\`${ipInfo.ip}\`|| [Mais Informações](https://ip-api.com/#${ipInfo.ip})\n- 🔒 | **VPN:** \`${ipInfo.security.vpn ? "🟢 Sim" : "🔴 Não"}\`\n- 🔀 | **Proxy:** \`${ipInfo.security.proxy ? "🟢 Sim" : "🔴 Não"}\`\n- 👥 | **Alt:** \`${altCheck ? "🟢 Sim" : "🔴 Não"}\`\n- 🌍 | **Navegador:** \`${userAgentInfo.browser}\`\n- 💻 | **Plataforma:** \`${userAgentInfo.platform}\``,
                            color: 5763719,
                            timestamp: new Date(),
                            footer: {
                                text: `${userInfo.username}`,
                                icon_url: `https://cdn.discordapp.com/avatars/${userInfo.id}/${userInfo.avatar}.png?size=2048`
                            },
                        }
                    ]
                })
            }

            


            if (servers.get(`${id}.role`)) {
                axios.put(`https://discord.com/api/v10/guilds/${id}/members/${userInfo.id}/roles/${servers.get(`${id}.role`)}`, {}, {
                    headers: {
                        Authorization: `Bot ${process.env.TOKEN}`,
                    },
                }).catch(err => {
                    console.error(err.response ? err.response.data : err.message);
                    return;
                });
            }                

            const page = await verifyPage({ id: id, user: userData.data.username })

            return res.status(200).send(page)

        } catch (error) {
            console.error(error.response ? error.response.data : error.message);
            return res.status(400).send(await errorPage({ id: id, error: "Não foi possível verificar sua conta." }));
        }
        
    } else {
        return res.status(404).send(await notFoundPage())
    }
});

export default router;
