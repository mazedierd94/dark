import { createContext, useContext } from 'react';

export type Language = 'fr';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'fr', name: 'Français', nativeName: 'Français', flag: '🇫🇷' }
];

export const translations: Record<Language, Record<string, string>> = {
  fr: {
    selectLanguage: 'Bienvenue',
    chooseLanguageDesc: 'Accédez au shop',
    continue: 'Accéder au Shop',
    catalogue: 'Catalogue',
    cart: 'Panier',
    reviews: 'Avis',
    infos: 'Infos',
    contact: 'Contact',
    admin: 'Admin',
    searchPlaceholder: 'Rechercher un produit, une marque...',
    allProducts: 'Tous',
    inStock: 'En stock',
    newProducts: 'Nouveautés',
    bestSellers: 'Best-sellers',
    promos: 'Promos',
    addToCart: 'Ajouter au panier',
    total: 'Total',
    checkout: 'Valider la commande',
    emptyCart: 'Votre panier est vide',
    shopClosed: 'Le Shop est actuellement fermé',
    reopenMessage: 'Revenez très bientôt !',
    fidelityPoints: 'Points de fidélité',
    ptsDiscount: 'Réduction Points',
    promoCode: 'Code promo',
    apply: 'Appliquer',
    applied: 'Appliqué ✓',
    orderHistory: 'Mes Commandes',
    language: 'Langue',
    connecting: 'Connexion sécurisée...',
    welcome: 'Bienvenue',
    categories: 'Catégories',
    details: 'Détails',
    back: 'Retour',
    orderStatusPending: 'En attente ⏳',
    orderStatusValidated: 'En cours 🚚',
    orderStatusCompleted: 'Encaissée ✅',
    orderStatusCancelled: 'Annulée ❌',
    postalShipping: 'Envoi Postal / Relais',
    deliveryHome: 'Livraison à domicile',
    meetupOption: 'Remise en main propre',
    searchRelayPoints: 'Trouver les points relais & lockers',
    noRelayFound: 'Aucun point relais trouvé à proximité. Essayez une autre adresse.',
    selectRelayPoint: 'Sélectionner ce point',
    selectedRelayHeader: 'Point relais sélectionné :',
    geolocateRelay: '📍 Détecter ma position GPS',
    allCategories: 'Toutes les catégories',
    myOrders: 'Mes Commandes',
    searchProduct: 'Rechercher un produit...',
    restrictedAccess: 'ACCÈS RESTREINT',
    photoVerificationRequired: 'Vérification photo obligatoire pour accéder à la mini-app et au catalogue.',
    memberVerificationRequired: 'Vérification membre requise',
    securityReasonText: 'Pour des raisons de sécurité, les nouveaux membres doivent obligatoirement valider leur identité via une photo instantanée pour débloquer l\'accès complet.',
    takePhotoAndUnlock: 'EFFECTUER LA VÉRIFICATION PHOTO',
    verifyingAndCapturing: 'Vérification & Capture en cours...',
    accessUnlocked: 'Accès Débloqué !',
    closeApp: 'Fermer l\'application',
    contactSupport: 'CONTACTER LE SUPPORT',
    reorder: 'Recommander',
    reorderAdded: 'article(s) ajouté(s) à votre panier ! 🚀',
    noOrders: 'Aucune commande enregistrée pour le moment.',
    emptyCartAction: 'Découvrir nos produits',
    deliveryAddress: 'Adresse de livraison',
    enterAddressPlaceholder: 'Indiquez votre adresse complète...',
    orderSummary: 'Résumé de la commande',
    subtotal: 'Sous-total',
    shippingFees: 'Frais de livraison',
    free: 'Gratuit',
    validateTelegramOrder: 'VALIDER LA COMMANDE SUR TELEGRAM',
    variants: 'Variantes & Tarifs',
    selectVariant: 'Sélectionner une option',
    description: 'Description du produit',
    reviewsTitle: 'Avis & Retours Clients',
    infoTitle: 'Informations & FAQ',
    clearCart: 'Vider le panier',
    addedToCart: 'Ajouté au panier !',
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, fallback?: string) => string;
}

export const LanguageContext = createContext<LanguageContextType>({
  language: 'fr',
  setLanguage: () => {},
  t: (key: string, fallback?: string) => translations.fr[key] || fallback || key,
});

export const useLanguage = () => useContext(LanguageContext);

