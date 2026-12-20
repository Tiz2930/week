import proteinaVainillaImg from "../assets/Suplementos/proteina-pulver-vainilla-1kg.jpg";
import creatinaPoteImg from "../assets/Suplementos/creatina-pulver-pote.webp";
import creatinaDoypackImg from "../assets/Suplementos/creatina-pulver-300g.webp";
import colagenoImg from "../assets/Suplementos/colageno-pulver-hidrolizado.jpg";
import magnesioImg from "../assets/Suplementos/magnesio-pulver-limon.jpg";
import hidratade600gImg from "../assets/Suplementos/hidratre-600g.webp";
import argininaImg from "../assets/Suplementos/larginina-pulver-150g.webp";
import gelesImg from "../assets/Suplementos/geles-pulver.jpg";

import buzoWeekImg from "../assets/Merch/buzo-week-gris.jpeg";
import joggingWeekImg from "../assets/Merch/jogging-week-gris.jpeg";

export const WHATSAPP_NUMBER = "542284239409";

export const PRODUCTS = [
    {
        id: "sup-proteina-vainilla",
        name: "Pulver Proteína Vainilla 1kg",
        brand: "Pulver",
        category: "suplementos",
        categoryLabel: "Suplementos",
        mediaTitle: "Pulver Proteína Vainilla",
        image: proteinaVainillaImg,
        description:
            "Marca Pulver. Suplemento dietario fuente de proteínas sabor vainilla, envase de 1 kg.",
        price: 76700,
    },
    {
        id: "sup-creatina-pote",
        name: "Pulver Creatina Monohidrato 300g (Pote)",
        brand: "Pulver",
        category: "suplementos",
        categoryLabel: "Suplementos",
        mediaTitle: "Pulver Creatina Pote",
        image: creatinaPoteImg,
        description:
            "Marca Pulver. Creatina monohidrato pura micronizada en pote de 300 g.",
        price: 25000,
    },
    {
        id: "sup-creatina-doypack",
        name: "Pulver Creatina Monohidrato 300g (Doypack)",
        brand: "Pulver",
        category: "suplementos",
        categoryLabel: "Suplementos",
        mediaTitle: "Pulver Creatina Doypack",
        image: creatinaDoypackImg,
        description:
            "Marca Pulver. Creatina monohidrato pura micronizada en doypack de 300 g.",
        price: 23600,
    },
    {
        id: "sup-colageno",
        name: "Pulver Colágeno Hidrolizado 240g",
        brand: "Pulver",
        category: "suplementos",
        categoryLabel: "Suplementos",
        mediaTitle: "Pulver Colágeno",
        image: colagenoImg,
        description:
            "Marca Pulver. Sabores limón o frutilla, ideal para articulaciones, piel y huesos.",
        price: 23000,
    },
    {
        id: "sup-magnesio",
        name: "Pulver Citrato de Magnesio 300g",
        brand: "Pulver",
        category: "suplementos",
        categoryLabel: "Suplementos",
        mediaTitle: "Pulver Magnesio",
        image: magnesioImg,
        description:
            "Marca Pulver. Sabor limón, suplemento dietario en polvo de rápida absorción.",
        price: 16500,
    },
    {
        id: "sup-hidratade-600g",
        name: "Pulver Hidratade 600g",
        brand: "Pulver",
        category: "suplementos",
        categoryLabel: "Suplementos",
        mediaTitle: "Pulver Hidratade 600g",
        image: hidratade600gImg,
        description:
            "Marca Pulver. Bebida isotónica en polvo para rehidratación y electrolitos.",
        price: 11000,
    },
    {
        id: "sup-arginina",
        name: "Pulver L-Arginina 150g",
        brand: "Pulver",
        category: "suplementos",
        categoryLabel: "Suplementos",
        mediaTitle: "Pulver L-Arginina",
        image: argininaImg,
        description:
            "Marca Pulver. Precursor de óxido nítrico en pote de 150 g.",
        price: 13500,
    },
    {
        id: "sup-geles",
        name: "Pulver Geles Carbotene (10 Unidades)",
        brand: "Pulver",
        category: "suplementos",
        categoryLabel: "Suplementos",
        mediaTitle: "Pulver Geles",
        image: gelesImg,
        description:
            "Marca Pulver. Caja de 10 geles energéticos, sabores frutilla o limón.",
        price: 11000,
    },
    {
        id: "merch-buzo-week",
        name: "Buzo Oversize Week Gris",
        brand: "Week",
        category: "merch",
        categoryLabel: "Merch",
        mediaTitle: "Buzo Week",
        image: buzoWeekImg,
        description:
            "Buzo gris melange con estampa frontal 'week' y espalda 'WE ARE THE NEW ATHLETES'.",
        price: 38000,
    },
    {
        id: "merch-jogging-week",
        name: "Pantalón Jogging Week Gris",
        brand: "Week",
        category: "merch",
        categoryLabel: "Merch",
        mediaTitle: "Jogging Week",
        image: joggingWeekImg,
        description:
            "Pantalón jogging gris melange de corte recto con detalle 'week'.",
        price: 32000,
    },
];

export const formatARS = (value) =>
    new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0,
    }).format(value);