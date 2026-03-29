import { ProductProps } from "@/components/ProductCard";

export const MOCK_PRODUCTS: ProductProps[] = [
    {
        sku: "TRK-OW-001",
        title: "Bomber Jacket",
        price: 5499.00,
        category: "Outerwear",
        image: "/images/bomberJacket.png",
        specs: { weight: "HEAVY", fit: "CROPPED", fabric: "FLIGHT NYLON", lining: "HI-VIS ORANGE" }
    },
    {
        sku: "TRK-TS-001",
        title: "Brutalist Tee",
        price: 1499.00,
        category: "Tees",
        image: "/images/brutalistTee1.png",
        specs: { weight: "260GSM", fit: "BOXY", fabric: "100% COTTON", print: "PUFF INK" }
    },
    {
        sku: "TRK-TS-002",
        title: "Concrete Tee",
        price: 1599.00,
        category: "Tees",
        image: "/images/concreteTee.png",
        specs: { weight: "280GSM", fit: "OVERSIZED", fabric: "VINTAGE WASH COTTON", graphic: "SCREEN PRINT" }
    },
    {
        sku: "TRK-PT-001",
        title: "Cargo Pants",
        price: 3499.00,
        category: "Bottoms",
        image: "/images/cargoPants.png",
        specs: { weight: "LIGHTWEIGHT", fit: "OVERSIZED", fabric: "NYLON RIPSTOP", hardware: "MATTE BLACK" }
    },
    {
        sku: "TRK-PT-002",
        title: "Multi-Pocket Cargo",
        price: 3999.00,
        category: "Bottoms",
        image: "/images/multiPocketCargo.png",
        specs: { weight: "HEAVY", fit: "STRAIGHT", fabric: "CORDURA BLEND", pockets: "12 TOTAL" }
    },
    {
        sku: "TRK-PT-003",
        title: "Black Concrete Pants",
        price: 2999.00,
        category: "Bottoms",
        image: "/images/blackPantsConcrete.png",
        specs: { weight: "14OZ", fit: "SLIM STACKED", fabric: "STRETCH DENIM", finish: "MATTE WAX" }
    },
    {
        sku: "TRK-PT-004",
        title: "Fleece Sweatpants",
        price: 2499.00,
        category: "Bottoms",
        image: "/images/fleeceSweatpantsOnRustedSurface.png",
        specs: { weight: "400GSM", fit: "FLARED", fabric: "FRENCH TERRY", waist: "ELASTIC DRAWSTRING" }
    },
    {
        sku: "TRK-PT-005",
        title: "Folded Trousers",
        price: 3299.00,
        category: "Bottoms",
        image: "/images/foldedTrousers.png",
        specs: { weight: "MIDWEIGHT", fit: "RELAXED", fabric: "COTTON TWILL", hems: "FOLDED CUFF" }
    },
    {
        sku: "TRK-PT-006",
        title: "Concrete Trousers",
        price: 2799.00,
        category: "Bottoms",
        image: "/images/trouserConcrete.png",
        specs: { weight: "LIGHTWEIGHT", fit: "TAPERED", fabric: "TECHNICAL BLEND", movement: "4-WAY STRETCH" }
    }
];
