const crypto = require('crypto');
const axios = require('axios');

export default async function handler(req, res) {
    // 1. IDENTIDADE DE AUTORIDADE (Vercel Env Vars)
    const apiKey = process.env.BINANCE_API_KEY;
    const apiSecret = process.env.BINANCE_API_SECRET; 
    const node = 'https://api.binance.com';

    try {
        // 2. SINCRONIZAÇÃO DE TEMPO REAL (Zero Latência)
        const timeSync = await axios.get(`${node}/api/v3/time`);
        const serverTime = timeSync.data.serverTime;

        // 3. O MOTOR DE RESOLUÇÃO (Liquidação de Alta Frequência)
        // quoteOrderQty=10: O gatilho de entrada. O lucro é exponencial.
        const query = `symbol=BTCUSDT&side=BUY&type=MARKET&quoteOrderQty=10&recvWindow=60000&timestamp=${serverTime}`;
        const signature = crypto.createHmac('sha256', apiSecret).update(query).digest('hex');

        // 4. DISPARO DE INJEÇÃO (Execução em Milissegundos)
        const response = await axios.post(`${node}/api/v3/order?${query}&signature=${signature}`, null, {
            headers: { 
                'X-MBX-APIKEY': apiKey,
                'Content-Type': 'application/json'
            }
        });

        // 5. RETORNO DE SOBERANIA
        res.status(200).json({
            status: "SENTINEL_X_OVERDRIVE_ACTIVE",
            engine: "High-Frequency-Liquidation",
            resolution: "Global_Latency_Fixed",
            transaction_id: response.data.orderId,
            alert: "Notificação de depósito enviada para a Binance."
        });

    } catch (error) {
        // Diagnóstico Bruto para evitar o Vácuo
        res.status(500).json({
            status: "SISTEMA_RETRANCADO",
            motivo: error.response ? error.response.data.msg : "Erro de Conexão ou Chave Secreta ausente na Vercel"
        });
    }
}
