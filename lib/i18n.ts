export const locales = ["de", "fr", "es"] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  de: "Deutsch",
  fr: "Français",
  es: "Español",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localizedPath(pathname: string, locale: Locale) {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const parts = clean.split("/").filter(Boolean);
  if (parts.length && isLocale(parts[0])) parts.shift();
  const suffix = parts.length ? `/${parts.join("/")}` : "";
  return `/${locale}${suffix}`;
}

export function defaultPath(pathname: string) {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const parts = clean.split("/").filter(Boolean);
  if (parts.length && isLocale(parts[0])) parts.shift();
  return parts.length ? `/${parts.join("/")}` : "/";
}

export const t = {
  de: {
    lang: "de",
    home: "Startseite",
    products: "Produkte",
    blog: "Blog",
    category: "Kategorie",
    relatedProducts: "Zugehörige Produkte",
    readGuide: "Einkaufsleitfaden lesen",
    requestSample: "Muster & MOQ anfragen",
    compareProducts: "Produkte vergleichen",
    viewDetails: "Details ansehen",
    seoHomeTitle: "Massagegeräte Hersteller | Muster, MOQ & Private Label | HUANTIVE",
    seoHomeDescription: "HUANTIVE liefert Massagegeräte für Musterprüfungen, flexible MOQ-Gespräche, wiederkehrende Großhandelsversorgung und Private-Label-Programme in Europa und Nordamerika.",
    seoBlogTitle: "Massagegeräte Einkaufsleitfäden | Muster, MOQ & Private Label",
    seoBlogDescription: "Praxisnahe Einkaufsleitfäden für Importeure und Händler, die verfügbare Modelle, Musterwege, flexible MOQ, Verpackung und Private Label vergleichen.",
    heroEyebrow: "OEM- und Großhandelsfertigung mit lagergestützten Modellen",
    heroTitle: "Massagegeräte-Hersteller für Musterprüfung und Private-Label-Käufer",
    heroCopy: "Vergleichen Sie Massagepistolen, Fußmassagegeräte, Kompressionsgeräte, Nackenmassagegeräte, Augenmassagegeräte und Massagekissen für Musterprüfung, flexible MOQ, Nachbestellung und Private Label.",
    fiveTitle: "Fünf Fragen vor der Anfrage",
    fiveIntro: "Diese Seite beantwortet die wichtigsten Einkaufsfragen, bevor Sie Muster, MOQ und Private-Label-Details anfragen.",
    q1: "Für welchen Vertriebskanal eignet sich das Produkt?",
    a1: "Wählen Sie Produkte nach Einzelhandel, E-Commerce, Vertrieb, Geschenkprogrammen, Recovery-Kanälen oder Private Label.",
    q2: "Kann ich verfügbare Modelle zuerst testen?",
    a2: "Starten Sie mit lagergestützten Modellen zur Musterbewertung, bevor Sie größere Großhandelsmengen planen.",
    q3: "Sind Muster möglich?",
    a3: "Muster helfen, Komfort, Funktion, Verpackung und Markttauglichkeit vor einer größeren Bestellung zu prüfen.",
    q4: "Ist die MOQ verhandelbar?",
    a4: "Die MOQ wird nach Modell, Menge, Verpackung, Anpassungsumfang und Zielmarkt besprochen.",
    q5: "Sind Nachlieferung und Private Label möglich?",
    a5: "Nach Modellfreigabe können wiederkehrende Versorgung sowie Logo, Verpackung und Handbuchoptionen geplant werden.",
    channelFit: "Vertriebskanal-Eignung",
    stockRoute: "Muster-, MOQ- und Nachbestellweg",
    stockCopy: "Lagergestützte Modelle können zur Musterbewertung angefragt werden. Farbe, Verpackung, Menge, Dokumente und Lieferplan werden vor dem Angebot bestätigt.",
    productInfo: "Produktinformationen",
    specs: "Spezifikationen",
    ctaCopy: "Senden Sie Produktziel, Musterbedarf, Zielkanal und Markt. Wir antworten mit Modellpassung, Musterweg, flexibler MOQ und Private-Label-Optionen.",
    badgeSamples: "Lagergestützte Muster",
    badgeMoq: "Flexible MOQ",
    badgePrivateLabel: "Private Label",
    badgeReplenishment: "Großhandels-Nachbestellung",
    blogIntro: "Nutzen Sie diese Leitfäden, um Produktformat, Vertriebskanal, Musterbedarf, flexible MOQ und Nachbestellung vor einer Anfrage zu klären.",
    blogDetailTitle: "Einkaufsleitfaden für Massagegeräte",
  },
  fr: {
    lang: "fr",
    home: "Accueil",
    products: "Produits",
    blog: "Blog",
    category: "Catégorie",
    relatedProducts: "Produits associés",
    readGuide: "Lire le guide d'achat",
    requestSample: "Demander échantillon & MOQ",
    compareProducts: "Comparer les produits",
    viewDetails: "Voir les détails",
    seoHomeTitle: "Fabricant d'appareils de massage | Échantillons, MOQ & Marque privée | HUANTIVE",
    seoHomeDescription: "HUANTIVE fournit des appareils de massage pour essais d'échantillons, MOQ flexible, réassort wholesale et programmes de marque privée en Europe et en Amérique du Nord.",
    seoBlogTitle: "Guides d'achat d'appareils de massage | Échantillons, MOQ & Marque privée",
    seoBlogDescription: "Guides pratiques pour importateurs et distributeurs comparant modèles disponibles, échantillons, MOQ flexible, emballage et marque privée.",
    heroEyebrow: "Fabrication OEM et wholesale avec modèles disponibles",
    heroTitle: "Fabricant d'appareils de massage pour échantillons et acheteurs en marque privée",
    heroCopy: "Comparez pistolets de massage, masseurs pieds, dispositifs de compression, masseurs cou, masseurs yeux et coussins de massage pour échantillons, MOQ flexible, réassort et marque privée.",
    fiveTitle: "Cinq questions avant la demande",
    fiveIntro: "Cette page répond aux questions d'achat clés avant de demander des échantillons, le MOQ et les options de marque privée.",
    q1: "Quel canal de vente convient à ce produit ?",
    a1: "Choisissez les produits selon retail, e-commerce, distribution, cadeaux, recovery ou programmes de marque privée.",
    q2: "Puis-je tester des modèles disponibles ?",
    a2: "Commencez par des modèles disponibles pour échantillonnage avant de planifier une commande wholesale plus importante.",
    q3: "Les échantillons sont-ils possibles ?",
    a3: "Les échantillons permettent de vérifier confort, fonction, emballage et adéquation marché avant une commande en volume.",
    q4: "Le MOQ est-il flexible ?",
    a4: "Le MOQ est discuté selon le modèle exact, la quantité, l'emballage, la personnalisation et le marché cible.",
    q5: "Le réassort et la marque privée sont-ils possibles ?",
    a5: "Après validation du modèle, le réassort ainsi que logo, emballage et notice peuvent être planifiés.",
    channelFit: "Adéquation au canal de vente",
    stockRoute: "Parcours échantillon, MOQ et réassort",
    stockCopy: "Des modèles disponibles peuvent être demandés pour évaluation. Couleur, emballage, quantité, documents et calendrier sont confirmés avant devis.",
    productInfo: "Informations produit",
    specs: "Spécifications",
    ctaCopy: "Envoyez le produit visé, le besoin d'échantillon, le canal et le marché. Nous répondons avec modèle adapté, parcours échantillon, MOQ flexible et options de marque privée.",
    badgeSamples: "Échantillons disponibles",
    badgeMoq: "MOQ flexible",
    badgePrivateLabel: "Marque privée",
    badgeReplenishment: "Réassort wholesale",
    blogIntro: "Utilisez ces guides pour clarifier format produit, canal de vente, échantillons, MOQ flexible et réassort avant l'envoi d'une demande.",
    blogDetailTitle: "Guide d'achat d'appareils de massage",
  },
  es: {
    lang: "es",
    home: "Inicio",
    products: "Productos",
    blog: "Blog",
    category: "Categoría",
    relatedProducts: "Productos relacionados",
    readGuide: "Leer guía de compra",
    requestSample: "Solicitar muestra y MOQ",
    compareProducts: "Comparar productos",
    viewDetails: "Ver detalles",
    seoHomeTitle: "Fabricante de dispositivos de masaje | Muestras, MOQ y marca privada | HUANTIVE",
    seoHomeDescription: "HUANTIVE suministra dispositivos de masaje para pruebas de muestra, MOQ flexible, reposición mayorista y programas de marca privada en Europa y Norteamérica.",
    seoBlogTitle: "Guías de compra de dispositivos de masaje | Muestras, MOQ y marca privada",
    seoBlogDescription: "Guías prácticas para importadores y distribuidores que comparan modelos disponibles, muestras, MOQ flexible, empaque y marca privada.",
    heroEyebrow: "Fabricación OEM y mayorista con modelos disponibles",
    heroTitle: "Fabricante de dispositivos de masaje para muestras y compradores de marca privada",
    heroCopy: "Compare pistolas de masaje, masajeadores de pies, dispositivos de compresión, masajeadores cervicales, masajeadores oculares y cojines de masaje para muestras, MOQ flexible, reposición y marca privada.",
    fiveTitle: "Cinco preguntas antes de consultar",
    fiveIntro: "Esta página responde las preguntas clave de compra antes de solicitar muestras, MOQ y opciones de marca privada.",
    q1: "¿Para qué canal de venta sirve este producto?",
    a1: "Elija productos según retail, e-commerce, distribución, regalos, recovery o programas de marca privada.",
    q2: "¿Puedo probar modelos disponibles primero?",
    a2: "Empiece con modelos disponibles para evaluar muestras antes de planificar pedidos mayoristas más grandes.",
    q3: "¿Se admiten muestras?",
    a3: "Las muestras permiten revisar comodidad, función, empaque y ajuste al mercado antes del pedido en volumen.",
    q4: "¿El MOQ es flexible?",
    a4: "El MOQ se conversa según modelo exacto, cantidad, empaque, personalización y mercado de destino.",
    q5: "¿Hay reposición estable y marca privada?",
    a5: "Tras aprobar el modelo, se pueden planificar reposición, logo, empaque y manuales de marca privada.",
    channelFit: "Ajuste por canal de venta",
    stockRoute: "Ruta de muestra, MOQ y reposición",
    stockCopy: "Los modelos disponibles pueden solicitarse para evaluación. Color, empaque, cantidad, documentos y calendario se confirman antes de cotizar.",
    productInfo: "Información del producto",
    specs: "Especificaciones",
    ctaCopy: "Envíe producto objetivo, necesidad de muestra, canal y mercado. Respondemos con modelo recomendado, ruta de muestra, MOQ flexible y opciones de marca privada.",
    badgeSamples: "Muestras disponibles",
    badgeMoq: "MOQ flexible",
    badgePrivateLabel: "Marca privada",
    badgeReplenishment: "Reposición mayorista",
    blogIntro: "Use estas guías para aclarar formato de producto, canal de venta, muestras, MOQ flexible y reposición antes de enviar una consulta.",
    blogDetailTitle: "Guía de compra de dispositivos de masaje",
  },
} as const;

export function q(locale: Locale) {
  return [
    { title: t[locale].q1, body: t[locale].a1 },
    { title: t[locale].q2, body: t[locale].a2 },
    { title: t[locale].q3, body: t[locale].a3 },
    { title: t[locale].q4, body: t[locale].a4 },
    { title: t[locale].q5, body: t[locale].a5 },
  ];
}
