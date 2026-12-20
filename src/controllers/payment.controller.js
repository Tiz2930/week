import { MercadoPagoConfig, Preference, Payment } from 'mercadopago';
import { MP_ACCESS_TOKEN } from '../config.js';

const BASE_URL =
    process.env.NGROK_URL || 'https://erased-conceal-large.ngrok-free.dev';

const client = new MercadoPagoConfig({
    accessToken: MP_ACCESS_TOKEN,
});

const preferenceClient = new Preference(client);
const paymentClient = new Payment(client);

export const createOrder = async (req, res) => {
    try {
        const incomingItems = Array.isArray(req.body?.items) ? req.body.items : [];
        const payer = req.body?.payer || {};

        if (incomingItems.length === 0) {
            return res.status(400).json({ error: 'El carrito está vacío' });
        }

        // 1. Ítems con descripción y foto (si picture_url es una URL pública HTTPS)
        const items = incomingItems.map((item) => {
            const pictureUrl =
                typeof item.image === 'string' && item.image.startsWith('https://')
                    ? item.image
                    : undefined;

            return {
                id: String(item.id),
                title: String(item.name || item.title || 'Producto'),
                description: String(item.description || 'Retiro en Lamadrid 3165'),
                picture_url: pictureUrl,
                quantity: Math.max(1, Number(item.qty ?? item.quantity ?? 1)),
                unit_price: Number(item.price ?? item.unit_price),
                currency_id: 'ARS',
            };
        });

        if (items.some((i) => !Number.isFinite(i.unit_price) || i.unit_price <= 0)) {
            return res.status(400).json({ error: 'Precio inválido en algún ítem' });
        }

        const externalReference = `order_${Date.now()}`;

        // 2. Vencimiento en 24 horas
        const expirationDateTo = new Date(
            Date.now() + 24 * 60 * 60 * 1000
        ).toISOString();

        // 3. Armar payer solo con campos válidos (evita errores de validación en MP)
        const payerPayload = {};
        if (payer.name) payerPayload.name = String(payer.name);
        if (payer.email) payerPayload.email = String(payer.email);

        const preference = await preferenceClient.create({
            body: {
                items,
                external_reference: externalReference,
                statement_descriptor: 'WEEK GYM',
                expires: true,
                expiration_date_to: expirationDateTo,
                payment_methods: {
                    excluded_payment_types: [
                        { id: 'ticket' }, // oculta Rapipago / Pago Fácil
                    ],
                    installments: 6, // tope de cuotas
                },
                ...(Object.keys(payerPayload).length > 0
                    ? { payer: payerPayload }
                    : {}),
                back_urls: {
                    success: `${BASE_URL}/success`,
                    failure: `${BASE_URL}/failure`,
                    pending: `${BASE_URL}/pending`,
                },
                auto_return: 'approved',
                notification_url: `${BASE_URL}/webhook`,
            },
        });

        return res.json({
            id: preference.id,
            external_reference: externalReference,
            init_point: preference.init_point,
            sandbox_init_point: preference.sandbox_init_point,
        });
    } catch (error) {
        console.error('Create order error:', error);
        return res.status(error.status || 500).json({
            error: error.message || 'Error al crear la preferencia',
        });
    }
};

export const reciveWebhook = async (req, res) => {
    try {
        const topic = req.query.type || req.query.topic || req.body?.type;
        const paymentId =
            req.query['data.id'] ||
            req.query.id ||
            req.body?.data?.id;

        if (topic === 'payment' && paymentId) {
            const payment = await paymentClient.get({ id: String(paymentId) });

            const status = payment?.status;
            const externalRef = payment?.external_reference;
            const transactionAmount = payment?.transaction_amount;

            console.log({
                paymentId,
                status,
                externalRef,
                transactionAmount,
            });
        }

        return res.sendStatus(200);
    } catch (error) {
        console.error('Webhook error:', error);
        return res.sendStatus(500);
    }
};