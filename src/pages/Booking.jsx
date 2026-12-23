import packageBelantaraImg from "../assets/packageI-optimized.jpg";
import belantaraAds1 from "../assets/belantara_ads1-optimized.jpg";
import belantaraAds2 from "../assets/belantara_ads2-optimized.jpg";
import belantaraAds3 from "../assets/belantara_ads3-optimized.jpg";
import belantaraAds4 from "../assets/belantara_ads4-optimized.jpg";
import awanAds1 from "../assets/awan_ads1.webp";
import awanAds2 from "../assets/awan_ads2.webp";
import awanAds3 from "../assets/awan_ads3.webp";
import awanAds4 from "../assets/awan_ads4.webp";
import purnamaAds1 from "../assets/purnama_ads1.webp";
import purnamaAds2 from "../assets/purnama_ads2.webp";
import purnamaAds3 from "../assets/purnama_ads3.webp";
import purnamaAds4 from "../assets/purnama_ads4.webp";
import senjaAds1 from "../assets/senja_ads1.webp";
import senjaAds2 from "../assets/senja_ads2.webp";
import senjaAds3 from "../assets/senja_ads3.webp";
import senjaAds4 from "../assets/senja_ads4.webp";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useParams } from "react-router-dom";


import Navbar from "../components/Navbar";
import AddOnModal from "../components/AddOnModal";
import { getTarpDisplayName } from "../data/addOnTarpSizes";
import TermsModal from "../components/TermsModal";

import packageAwanImg from "../assets/package_A_awan.png";
import packagePurnamaImg from "../assets/package_B_purnama.png";
import packageSenjaImg from "../assets/package_C_senja.webp";
import packageLestariImg from "../assets/package_D_lestari.png";
import packageEmbunImg from "../assets/package_E_embun.png";
import packageAuroraImg from "../assets/package_F_aurora.png";
import packageRimbayuImg from "../assets/package_G_rimbayu.png";
import packageGeloraImg from "../assets/package_H_gelora.png";
import geloraAds1 from "../assets/gelora_ads1.webp";
import geloraAds2 from "../assets/gelora_ads2.webp";
import geloraAds3 from "../assets/gelora_ads3.webp";
import geloraAds4 from "../assets/gelora_ads4.webp";
import packageH from "../assets/packageH.png";
import packageH1 from "../assets/packageH1.png";
import packageH2 from "../assets/packageH2.png";
import packageH3 from "../assets/packageH3.png";
import packageH4 from "../assets/packageH4.png";
//pic
import packageA from "../assets/packageA.jpg";
import packageA1 from "../assets/packageA1.jpg";
import packageA2 from "../assets/packageA2.jpg";
import packageA3 from "../assets/packageA3.jpg";
import packageA4 from "../assets/packageA4.jpg";

import packageB from "../assets/packageB.jpg";
import packageB1 from "../assets/packageB1.jpg";
import packageB2 from "../assets/packageB2.jpg";
import packageB3 from "../assets/packageB3.jpg";
import packageB4 from "../assets/packageB4.jpg";

import packageC from "../assets/packageC.jpg";
import packageC1 from "../assets/packageC1.jpg";
import packageC2 from "../assets/packageC2.jpg";
import packageC3 from "../assets/packageC3.jpg";
import packageC4 from "../assets/packageC4.jpg";

import packageD from "../assets/packageD.jpg";
import packageD1 from "../assets/packageD1.jpg";
import packageD2 from "../assets/packageD2.jpg";
import packageD3 from "../assets/packageD3.jpg";
import packageD4 from "../assets/packageD4.jpg";
import lestariAds1 from "../assets/lestari_ads1.webp";
import lestariAds2 from "../assets/lestari_ads2.webp";
import lestariAds3 from "../assets/lestari_ads3.webp";
import lestariAds4 from "../assets/lestari_ads4.webp";

import packageE from "../assets/packageE.jpg";
import packageE1 from "../assets/packageE1.jpg";
import packageE2 from "../assets/packageE2.jpg";
import packageE3 from "../assets/packageE3.jpg";
import packageE4 from "../assets/packageE4.jpg";
import embunAds1 from "../assets/embun_ads1.webp";
import embunAds2 from "../assets/embun_ads2.webp";
import embunAds3 from "../assets/embun_ads3.webp";
import embunAds4 from "../assets/embun_ads4.webp";

import packageF from "../assets/packageF.jpg";
import packageF1 from "../assets/packageF1.png";
import packageF2 from "../assets/packageF2.png";
import packageF3 from "../assets/packageF3.png";
import packageF4 from "../assets/packageF4.png";
import auroraAds1 from "../assets/aurora_ads1.webp";
import auroraAds2 from "../assets/aurora_ads2.webp";
import auroraAds3 from "../assets/aurora_ads3.webp";
import auroraAds4 from "../assets/aurora_ads4.webp";

import packageG from "../assets/packageG.jpg";
import packageG1 from "../assets/packageG1.jpg";
import packageG2 from "../assets/packageG2.jpg";
import packageG3 from "../assets/packageG3.jpg";
import packageG4 from "../assets/packageG4.jpg";
import rimbayuAds1 from "../assets/rimbayu_ads1.webp";
import rimbayuAds2 from "../assets/rimbayu_ads2.webp";
import rimbayuAds3 from "../assets/rimbayu_ads3.webp";
import rimbayuAds4 from "../assets/rimbayu_ads4.webp";

import voucher from "../assets/voucher.png";

import { useRef } from 'react'; // Add this if you don't have useRef imported yet
import html2canvas from 'html2canvas'; // Add this line
import { AnimatePresence, motion } from "framer-motion";

import ZoomOnHover from "../components/ZoomOnHover"; // import the new component
import useTentAvailability, { formatLocalDate } from "./useTentAvailability";
const API_URL = import.meta.env.VITE_API_URL;
const PACKAGE_IDS = {
  Belantara: 10,
  Awan: 1,
  Purnama: 2,
  Senja: 3,
  Lestari: 4,
  Embun: 5,
  Aurora: 6,
  Rimbayu: 7,
  Voucher: 8,
  Gelora: 9,
};

const STANDALONE_ADD_ON_IDS = { 11: 18, 12: 19, 13: 20 };

function getDepositPerUnit(packageName) {
  switch (packageName?.toLowerCase()) {
    case "rimbayu":
    case "gelora":
    case "belantara":
      return 100;
    case "voucher":
      return 0;
    default:
      return 50;
  }
}


export default function Booking() {
  const location = useLocation();
  const bookingState = location.state?.booking;
  const { bookingRef } = useParams();
  const isExistingBooking = !!bookingRef;
  const [bookingData, setBookingData] = useState(null);

  // Add this at the top of your main page component

  const [loading, setLoading] = useState(false);
  const selectedPackage =
    bookingData?.package?.name || location.state?.packageName;

  const selectedPackageId = bookingData?.package?.id ?? location.state?.packageId ?? PACKAGE_IDS[selectedPackage];
  const standaloneAddOnId = STANDALONE_ADD_ON_IDS[selectedPackageId];
  const isStandaloneCheckout = !isExistingBooking && Boolean(standaloneAddOnId);

  const formMode = isExistingBooking
    ? (location.state?.type ?? "FINAL_PAYMENT")
    : isStandaloneCheckout ? "WALK_IN" : (location.state?.type ?? "BOOKING");

  const isWalkIn = formMode === "WALK_IN";
  const isBooking = formMode === "BOOKING";
  const isFinalPayment = formMode === "FINAL_PAYMENT";

  const canChooseAddOns =
    isWalkIn || isExistingBooking;

  const [refreshedPricing, setRefreshedPricing] = useState(null);
  const selectedPackagePrice = Number(isExistingBooking
    ? bookingData?.package_price ?? bookingData?.package?.price ?? 0
    : (refreshedPricing && refreshedPricing.packageId === selectedPackageId
      ? refreshedPricing.price
      : location.state?.packagePrice) ?? 0
  );

  const packageThumbnails = {
    Belantara: [packageBelantaraImg],
    Awan: [packageA, packageA1, packageA2, packageA3, packageA4],

    Purnama: [packageB, packageB1, packageB2, packageB3, packageB4],

    Senja: [packageC, packageC1, packageC2, packageC3, packageC4],

    Lestari: [packageD, packageD1, packageD2, packageD3, packageD4],

    Embun: [packageE, packageE1, packageE2, packageE3, packageE4],

    Aurora: [packageF, packageF1, packageF2, packageF3, packageF4],

    Rimbayu: [packageG, packageG1, packageG2, packageG3, packageG4],
    Gelora: [packageH, packageH1, packageH2, packageH3, packageH4],

    Voucher: [voucher, voucher, voucher, voucher, voucher],
  };

  const latestPackagePhotos = {
    Belantara: [packageBelantaraImg, belantaraAds1, belantaraAds2, belantaraAds3, belantaraAds4],
    Gelora: [geloraAds1, geloraAds2, geloraAds3, geloraAds4],
    Awan: [awanAds1, awanAds2, awanAds3, awanAds4],
    Purnama: [purnamaAds1, purnamaAds2, purnamaAds3, purnamaAds4],
    Senja: [senjaAds1, senjaAds2, senjaAds3, senjaAds4],
    Lestari: [lestariAds1, lestariAds2, lestariAds3, lestariAds4],
    Embun: [embunAds1, embunAds2, embunAds3, embunAds4],
    Aurora: [auroraAds1, auroraAds2, auroraAds3, auroraAds4],
    Rimbayu: [rimbayuAds1, rimbayuAds2, rimbayuAds3, rimbayuAds4],
  };

  const packageImages = {
    Belantara: packageBelantaraImg,
    Awan: packageAwanImg,
    Purnama: packagePurnamaImg,
    Senja: packageSenjaImg,
    Lestari: packageLestariImg,
    Embun: packageEmbunImg,
    Aurora: packageAuroraImg,
    Rimbayu: packageRimbayuImg,
    Gelora: packageGeloraImg,
    Voucher: voucher,
  };

  const thumbnails = packageThumbnails[selectedPackage] || [];
  const latestPhotos = latestPackagePhotos[selectedPackage] || location.state?.packageImages || [];
  const packageImg = packageImages[selectedPackage] || null;

  const [showModal, setShowModal] = useState(false);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [requestedQuantity, setRequestedQuantity] = useState(1);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [blockedRanges, setBlockedRanges] = useState([]);
  const [blockedDatesLoading, setBlockedDatesLoading] = useState(false);
  const [dateAvailabilityMessage, setDateAvailabilityMessage] = useState("");
  const [activeDatePicker, setActiveDatePicker] = useState(null);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const datePickerRef = useRef(null);
  const tentAvailability = useTentAvailability(
    isExistingBooking ? null : selectedPackageId,
    startDate, endDate, calendarMonth, Boolean(activeDatePicker),
    isStandaloneCheckout ? standaloneAddOnId : undefined
  );
  const isTent = tentAvailability.mode === "tent";
  const datesLoading = blockedDatesLoading || tentAvailability.mode === "checking";
  const dateLoadingStatus = (
    <span role="status" className="inline-flex items-center gap-2 rounded-full bg-[#E9F0E3] px-3 py-2 text-xs font-semibold text-[#43613D]">
      <span aria-hidden="true" className="h-4 w-4 rounded-full border-2 border-[#43613D]/25 border-t-[#43613D] motion-safe:animate-spin" />
      Checking available dates…
    </span>
  );
  const supportsQuantity = isTent || isStandaloneCheckout;
  const maxQuantity = tentAvailability.range?.quantity;
  const quantity = isExistingBooking
    ? Math.max(1, Number(bookingData?.quantity) || 1)
    : supportsQuantity && maxQuantity !== undefined
      ? Math.min(requestedQuantity, Math.max(1, maxQuantity))
      : supportsQuantity ? requestedQuantity : 1;
  const depositAmount = isExistingBooking
    ? Number(bookingData?.deposit_amount ?? 0)
    : getDepositPerUnit(selectedPackage) * quantity;
  const availabilityBlocksCheckout = !isExistingBooking && tentAvailability.mode !== "legacy"
    && (!supportsQuantity || !maxQuantity);

  useEffect(() => {
    setRequestedQuantity(1);
  }, [selectedPackageId]);

  useEffect(() => {
    if (maxQuantity !== undefined) {
      setRequestedQuantity((current) => Math.min(current, Math.max(1, maxQuantity)));
    }
  }, [maxQuantity]);
  // Calculate number of nights safely. Example: Apr 10 -> Apr 11 = 1 night.
  let numNights = 0;
  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffNights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    numNights = diffNights > 0 ? diffNights : 0;
  }

  // Total price from package selected on homepage
  const basePackagePrice = selectedPackagePrice * quantity;
  const additionalNights = Math.max(numNights - 1, 0);
  const additionalNightCharge = additionalNights * 50;
  const packagePrice = basePackagePrice + additionalNightCharge;
  const checkoutAddOns = selectedAddOns.filter(({ id }) => Number(id) !== standaloneAddOnId);
  const addOnsTotal = checkoutAddOns.reduce(
    (sum, a) => sum + Number(a.price || 0) * Number(a.selectedQuantity || 1),
    0
  );

  const selectedAddOnsPayload = checkoutAddOns.map((addOn) => ({
    addonId: addOn.id,
    quantity: Number(addOn.selectedQuantity || 1),
  }));
  const totalPrice = packagePrice + addOnsTotal + depositAmount;
  const paidBusinessAmount = isExistingBooking ? Number(bookingData?.total_paid ?? 0) : 0;
  const apiTotal = isFinalPayment
    ? totalPrice - paidBusinessAmount
    : isBooking
      ? depositAmount
      : totalPrice;

  const submitLabel = isFinalPayment
    ? "Pay Final Balance"
    : isWalkIn
      ? "Confirm Walk In"
      : "Submit Booking";


  const summaryTheme = isWalkIn
    ? {
      card: "bg-green-50 border-green-500",
      badge: "bg-green-600 text-white",
      total: "text-green-800",
      label: "WALK IN",
    }
    : isFinalPayment
      ? {
        card: "bg-purple-50 border-purple-500",
        badge: "bg-purple-600 text-white",
        total: "text-purple-800",
        label: "FINAL PAYMENT",
      }
      : {
        card: "bg-blue-50 border-blue-500",
        badge: "bg-blue-600 text-white",
        total: "text-blue-800",
        label: "BOOKING",
      };

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top when component mounts
  }, []);

  useEffect(() => {
    if (!activeDatePicker) return;

    const closeDatePickerOnOutsideClick = (event) => {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target)) {
        setActiveDatePicker(null);
      }
    };

    document.addEventListener("pointerdown", closeDatePickerOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeDatePickerOnOutsideClick);
  }, [activeDatePicker]);

  useEffect(() => {
    if (!canChooseAddOns) {
      setSelectedAddOns([]);
      setShowModal(false);
    }
  }, [canChooseAddOns]);

  useEffect(() => {
    if (!bookingRef) {
      setBookingData(null);
      return;
    }

    const fetchBooking = async () => {
      try {
        const res = await fetch(
          `${API_URL}/api/bookings/getBooking?ref=${encodeURIComponent(bookingRef)}`
        );

        const data = await res.json();

        if (data.success) {
          setBookingData(data.data);
        }
      } catch (err) {
        setLoading(false);
        console.error("Failed to fetch booking:", err);
      }
    };

    fetchBooking();
  }, [bookingRef]);

  useEffect(() => {
    const packageId = selectedPackageId;
    if (!packageId || tentAvailability.mode !== "legacy" || isFinalPayment) {
      setBlockedRanges([]);
      setBlockedDatesLoading(false);
      return;
    }

    const today = new Date();
    const oneYearFromToday = new Date(today);
    oneYearFromToday.setFullYear(today.getFullYear() + 1);
    const controller = new AbortController();

    const fetchBlockedDates = async () => {
      setBlockedDatesLoading(true);
      setDateAvailabilityMessage("");

      try {
        const res = await fetch(
          `${API_URL}/api/packages/${packageId}/blocked-dates?startDate=${formatLocalDate(today)}&endDate=${formatLocalDate(oneYearFromToday)}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Unable to load booked dates.");

        const data = await res.json();
        if (controller.signal.aborted) return;
        const rawBlocked = Array.isArray(data.blockedRanges) ? data.blockedRanges : [];
        // If viewing an existing booking, allow its own bookingRef dates to remain selectable
        const filteredBlocked = bookingRef
          ? rawBlocked.filter((r) => (r.bookingRef || r.booking_ref) !== bookingRef)
          : rawBlocked;
        setBlockedRanges(filteredBlocked);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Failed to fetch blocked dates:", err);
          setBlockedRanges([]);
          setDateAvailabilityMessage("Booked dates could not be loaded. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) setBlockedDatesLoading(false);
      }
    };

    fetchBlockedDates();
    return () => controller.abort();
  }, [selectedPackageId, tentAvailability.mode, tentAvailability.revision, isFinalPayment, bookingRef]);

  useEffect(() => {
    if (!bookingData) return;

    setFirstName(bookingData.first_name || "");
    setLastName(bookingData.last_name || "");
    setPhone(bookingData.phone_no || "");
    setEmail(bookingData.email_addr || "");
    setIdNumber(bookingData.no_id || "");
    setAddress1(bookingData.address1 || "");
    setAddress2(bookingData.address2 || "");
    setAddress3(bookingData.address3 || "");
    setCampLocation(bookingData.camp_place || "");
    setStartDate(bookingData.start_date || "");
    setEndDate(bookingData.end_date || "");
  }, [bookingData]);


  useEffect(() => {
    if (!bookingData) return;

    setSubmittedData({
      firstName: bookingData.first_name || "",
      lastName: bookingData.last_name || "",
      phone: bookingData.phone_no || "",
      email: bookingData.email_addr || "",
      idNumber: bookingData.no_id || "",
      startDate: bookingData.start_date || "",
      endDate: bookingData.end_date || "",
      campLocation: bookingData.camp_place || "",
      address1: bookingData.address1 || "",
      address2: bookingData.address2 || "",
      address3: bookingData.address3 || "",
    });
  }, [bookingData]);
  
  // Callback from Add-On modal
  const handleSaveAddOns = (addons) => {
    setSelectedAddOns(addons);
    setHasDismissedAddOnHint(true);
    setShowModal(false);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreed) return;
    console.log("Booking submitted:", {
      selectedAddOns,
      agreed,
      selectedPackage,
    });
    alert("Booking submitted successfully!");
  };

  const [enlargedImg, setEnlargedImg] = useState(null);
  const [currentPhotoSlide, setCurrentPhotoSlide] = useState(0);

  useEffect(() => {
    setCurrentPhotoSlide(0);

    if (latestPhotos.length < 2) return undefined;

    const slideTimer = window.setInterval(() => {
      setCurrentPhotoSlide((currentSlide) =>
        (currentSlide + 1) % latestPhotos.length
      );
    }, 3000);

    return () => window.clearInterval(slideTimer);
  }, [selectedPackage, latestPhotos.length]);
  const [openBookingForm, setOpenBookingForm] = useState(false);
  const [shakeRegistryButton, setShakeRegistryButton] = useState(false);
  const [hasDismissedAddOnHint, setHasDismissedAddOnHint] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [address3, setAddress3] = useState("");
  const [campLocation, setCampLocation] = useState("");
  const [submittedData, setSubmittedData] = useState(null);
  const [formErrors, setFormErrors] = useState([]);

  const tentPackages = {
    Belantara: {
      name: "Package Belantara",
      criteria: {
        brand: "PAYUNG.CAMP Village L+",
        size: "360 × 260 × 195 cm",
        weight: "19.7 kg",
        type: "2 Bedrooms",
        setup: "Automatic",
      },
    },
    Awan: {
      name: "Package Awan",
      criteria: {
        brand: "Naturehike Ango",
        size: "210 × 210 × 160 cm",
        weight: "5.1 kg",
        type: "1 Bed Cabin",
        setup: "Automatic",
      },
    },

    Purnama: {
      name: "Package Purnama",
      criteria: {
        brand: "Naturehike Ango Vinyl",
        size: "210 × 210 × 160 cm",
        weight: "5.1 kg",
        type: "1 Bed Dome",
        setup: "Automatic",
      },
    },

    Senja: {
      name: "Package Senja",
      criteria: {
        brand: "Blackdog 3-4",
        size: "240 × 240 × 160 cm",
        weight: "5.03 kg",
        type: "Single Layer",
        setup: "Automatic",
      },
    },

    Lestari: {
      name: "Package Lestari",
      criteria: {
        brand: "Vidalido Poon Saan M",
        size: "330 × 220 × 185 cm",
        weight: "12.0 kg",
        type: "2 Room Tunnel",
        setup: "Manual Setup",
      },
    },

    Embun: {
      name: "Package Embun",
      criteria: {
        brand: "LNT Anchala",
        size: "320 × 220 × 175 cm",
        weight: "18.0 kg",
        type: "Double Wall Tunnel",
        setup: "Automatic",
      },
    },

    Aurora: {
      name: "Package Aurora",
      criteria: {
        brand: "Mobi Garden Holiday 10.9",
        size: "395 × 270 × 180 cm",
        weight: "19.4 kg",
        type: "2 Room Cabin",
        setup: "Automatic",
      },
    },

    Rimbayu: {
      name: "Package Rimbayu",
      criteria: {
        brand: "Naturehike Village 13",
        size: "395 × 270 × 183 cm",
        weight: "22.0 kg",
        type: "2 Bed 1 Living",
        setup: "Automatic",
      },
    },

    Gelora: {
      name: "Package Gelora",
      criteria: {
        brand: "Blackdog Cinema V2",
        size: "420 × 310 × 190 cm",
        weight: "20.9 kg",
        type: "Cinema Tent V2.0 with projector screen",
        setup: "Automatic",
      },
    },

    Voucher: {
      name: "Package Voucher",
      criteria: {
        brand: "Voucher",
        size: "N/A",
        weight: "N/A",
        type: "Voucher",
        setup: "N/A",
      },
    },
  };

  const [successNotification, setSuccessNotification] = useState(null);

  const toTitleCase = (str) => {
    return str
      .toLowerCase()
      .split(" ")
      .filter(Boolean)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const formatPhone = (value) => {
    let digits = value.replace(/\D/g, ""); // remove non-numbers

    digits = digits.slice(0, 11); // limit to valid max

    if (digits.length <= 3) return digits;

    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  };

  const formatNRIC = (value) => {
    let digits = value.replace(/\D/g, ""); // only numbers

    digits = digits.slice(0, 12); // NRIC = 12 digits

    if (digits.length <= 6) return digits;
    if (digits.length <= 8)
      return `${digits.slice(0, 6)}-${digits.slice(6)}`;

    return `${digits.slice(0, 6)}-${digits.slice(6, 8)}-${digits.slice(8)}`;
  };

  const [savedSignature, setSavedSignature] = useState(null);
  const [finalSummary, setFinalSummary] = useState(null);
  const [showTerms, setShowTerms] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const checkoutDisabled = totalPrice === 0 || !agreed || loading || availabilityBlocksCheckout
    || (isFinalPayment && !bookingData?.id);
  const [hasReadTerms, setHasReadTerms] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [shakeTerms, setShakeTerms] = useState(false);
  const summaryRef = useRef(null);
  const registryButtonRef = useRef(null);
  const hasShakenRegistryButton = useRef(false);
  const shouldShowAddOnHint =
    canChooseAddOns &&
    openBookingForm &&
    startDate &&
    endDate &&
    selectedAddOns.length === 0 &&
    !showModal &&
    !hasDismissedAddOnHint;

  const [showProcessingPopup, setShowProcessingPopup] = useState(false);
  const [popupResolver, setPopupResolver] = useState(null);

  const selectionOverlapsBlockedRange = (selectionStart, selectionEnd) => {
    if (tentAvailability.mode !== "legacy" || !selectionStart || !selectionEnd) return false;

    return blockedRanges.some(({ startDate: blockedStart, endDate: blockedEnd }) => (
      selectionStart <= blockedEnd && selectionEnd >= blockedStart
    ));
  };

  const handleStartDateChange = (nextStartDate) => {
    if (selectionOverlapsBlockedRange(nextStartDate, nextStartDate)) {
      setDateAvailabilityMessage("That start date is already booked. Please choose another date.");
      return;
    }

    setStartDate(nextStartDate);
    setSelectedAddOns([]);
    if (endDate && selectionOverlapsBlockedRange(nextStartDate, endDate)) {
      setEndDate("");
      setDateAvailabilityMessage("Your selected stay includes booked dates. Please choose a different end date.");
      return;
    }
    setDateAvailabilityMessage("");
  };

  const handleEndDateChange = (nextEndDate) => {
    if (!startDate || nextEndDate <= startDate) {
      setEndDate(nextEndDate);
      setSelectedAddOns([]);
      setDateAvailabilityMessage("");
      return;
    }

    if (selectionOverlapsBlockedRange(startDate, nextEndDate)) {
      setDateAvailabilityMessage("Those dates are already booked. Please choose a stay that does not overlap a booked range.");
      return;
    }

    setEndDate(nextEndDate);
    setSelectedAddOns([]);
    setDateAvailabilityMessage("");
  };

  const isCalendarDateDisabled = (dateValue, pickerType) => {
    const today = formatLocalDate(new Date());
    if (blockedDatesLoading || dateValue < today) return true;
    if (isTent && !(tentAvailability.calendar?.quantities[dateValue] > 0)) return true;
    if (selectionOverlapsBlockedRange(dateValue, dateValue)) return true;

    return pickerType === "end" && (!startDate || dateValue <= startDate || selectionOverlapsBlockedRange(startDate, dateValue));
  };

  const selectCalendarDate = (dateValue, pickerType) => {
    if (isCalendarDateDisabled(dateValue, pickerType)) return;

    if (pickerType === "start") {
      handleStartDateChange(dateValue);
      setActiveDatePicker("end");
      return;
    }

    handleEndDateChange(dateValue);
    setActiveDatePicker(null);
  };

  const renderCalendar = (pickerType) => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthLabel = calendarMonth.toLocaleDateString("en-MY", { month: "long", year: "numeric" });

    return (
      <div className="absolute right-0 z-30 mt-2 w-full max-w-[calc(100vw-2rem)] rounded-2xl border border-[#E5DCB9] bg-white p-3 shadow-xl sm:w-[20rem] sm:p-4 md:left-0 md:right-auto">
        <div className="mb-3 flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous month"
            className="rounded-lg px-2 py-1 font-bold text-[#43613D] hover:bg-stone-100"
            onClick={() => setCalendarMonth(new Date(year, month - 1, 1))}
          >
            ‹
          </button>
          <p className="text-sm font-bold text-[#544E45]">{monthLabel}</p>
          <button
            type="button"
            aria-label="Next month"
            className="rounded-lg px-2 py-1 font-bold text-[#43613D] hover:bg-stone-100"
            onClick={() => setCalendarMonth(new Date(year, month + 1, 1))}
          >
            ›
          </button>
        </div>
        <div className="grid grid-cols-7 gap-0.5 text-center text-[10px] font-bold uppercase text-stone-400 sm:gap-1">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => <span key={day}>{day}</span>)}
        </div>
        {isTent && !tentAvailability.calendar ? (
          <div className="mt-1 grid h-44 place-items-center sm:h-48">
            {dateLoadingStatus}
          </div>
        ) : (
        <div className="mt-1 grid grid-cols-7 gap-0.5 sm:gap-1">
          {Array.from({ length: firstWeekday }, (_, index) => <span key={`blank-${index}`} />)}
          {Array.from({ length: daysInMonth }, (_, index) => {
            const dateValue = formatLocalDate(new Date(year, month, index + 1));
            const disabled = isCalendarDateDisabled(dateValue, pickerType);
            const isPastDate = dateValue < formatLocalDate(new Date());
            const isBookedDate = isTent
              ? tentAvailability.calendar?.quantities[dateValue] === 0
              : selectionOverlapsBlockedRange(dateValue, dateValue);
            const selected = pickerType === "start" ? startDate === dateValue : endDate === dateValue;

            return (
              <button
                key={dateValue}
                type="button"
                disabled={disabled}
                onClick={() => selectCalendarDate(dateValue, pickerType)}
                className={`h-8 rounded-lg text-xs font-bold transition-colors sm:h-9 ${
                  selected
                    ? "bg-[#43613D] text-white"
                    : isBookedDate
                      ? "cursor-not-allowed bg-red-100 text-red-400 line-through"
                      : isPastDate
                      ? "cursor-not-allowed bg-stone-100 text-stone-300 line-through"
                      : disabled
                        ? "cursor-not-allowed bg-amber-50 text-amber-300"
                        : "text-[#544E45] hover:bg-[#E9F0E3] hover:text-[#43613D]"
                }`}
                title={isBookedDate ? "Booked — unavailable" : isPastDate ? "Past date — unavailable" : disabled ? "Unavailable" : dateValue}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
        )}
        <p className="mt-3 text-[10px] font-semibold text-stone-500">
          <span className="text-stone-400">Grey</span> = past, <span className="text-red-500">red</span> = booked.
        </p>
        {isTent && tentAvailability.calendar?.error && (
          <button type="button" className="mt-2 text-xs font-semibold underline" onClick={tentAvailability.refresh}>
            Some dates could not be checked. Retry
          </button>
        )}
      </div>
    );
  };

  const validateBookingForm = () => {
    const errors = [];
    const emailValue = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!firstName.trim()) errors.push("First Name is required.");
    if (!address1.trim()) errors.push("Address Line 1 is required.");
    if (!phone.trim()) errors.push("Phone Number is required.");
    if (!emailValue) {
      errors.push("Email is required.");
    } else if (!emailPattern.test(emailValue)) {
      errors.push("Email must be a valid address, for example name@example.com.");
    }
    if (!idNumber.trim()) errors.push("IC No / Passport Verification Code is required.");
    if (!startDate) errors.push("Start Date is required.");
    if (!endDate) errors.push("End Date is required.");
    if (startDate && endDate && numNights === 0) {
      errors.push("End Date must be after Start Date.");
    }
    if (selectionOverlapsBlockedRange(startDate, endDate)) {
      errors.push("Selected dates overlap a booked date range.");
    }
    if (availabilityBlocksCheckout) errors.push("Confirm rental availability for the selected dates.");
    if (!campLocation.trim()) errors.push("Campsite Name is required.");
    if (totalPrice === 0) errors.push("Please choose an official configuration package setup.");

    return errors;
  };

  const refreshBookingPricing = async () => {
    const requests = [fetch(`${API_URL}/api/packages/${selectedPackageId}`)];
    if (selectedAddOns.length) requests.push(fetch(`${API_URL}/api/addon`));
    const [packageResponse, addOnsResponse] = await Promise.all(requests);
    if (!packageResponse.ok || (addOnsResponse && !addOnsResponse.ok)) {
      throw new Error("Current pricing could not be loaded.");
    }
    const pkg = await packageResponse.json();
    if (pkg.price == null || !Number.isFinite(Number(pkg.price))) {
      throw new Error("Current package pricing is unavailable.");
    }
    if (addOnsResponse) {
      const addOns = await addOnsResponse.json();
      const prices = new Map(addOns.map((item) => [item.id, item.price]));
      setSelectedAddOns((items) => items.map((item) => ({
        ...item,
        price: prices.get(item.id) ?? item.price,
      })));
    }
    setRefreshedPricing({ packageId: selectedPackageId, price: pkg.price });
  };

  useEffect(() => {
    const node = registryButtonRef.current;
    if (!node || hasShakenRegistryButton.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasShakenRegistryButton.current) return;

        hasShakenRegistryButton.current = true;
        setShakeRegistryButton(true);

        setTimeout(() => {
          setShakeRegistryButton(false);
        }, 700);

        observer.disconnect();
      },
      { threshold: 0.65 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldShowAddOnHint) return;

    const timer = setTimeout(() => {
      setHasDismissedAddOnHint(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, [shouldShowAddOnHint]);

  return (
    <>
      <Navbar />

      {/* Page Header - Rich Darker Oatmeal Base */}
      <div
        className="w-full mt-20 py-14 mb-6 flex flex-col items-center px-4 sm:px-6 lg:px-8 border-b transition-all duration-300"
        style={{
          backgroundColor: "#EBE3CE", // Darker Rich Ivory
          borderColor: "#DACFA9",
          backgroundImage: "radial-gradient(#D3C59A 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <h1
          className="text-3xl sm:text-4xl font-bold mb-3 text-center tracking-tight"
          style={{
            color: "#43613D", // Deeper Cozy Forest Green
            fontFamily: "'Playfair Display', Georgia, serif",
          }}
        >
          Reservation Ledger
        </h1>
        <div className="h-1 w-20 my-2 rounded-full" style={{ backgroundColor: "#B39658" }}></div>
        <p
          className="text-xs sm:text-sm md:text-base max-w-xl text-center px-4 font-semibold italic tracking-wide"
          style={{ color: "#666055" }} // Deepened Muted Taupe
        >
          Please review your selected setup and complete your booking registration below.
        </p>
      </div>

      {/* Main Container - Darker Almond / Toasted Canvas Backdrop */}
      <div
        className="min-h-screen py-8 flex flex-col lg:flex-row justify-center items-start gap-8 px-4 transition-all duration-300"
        style={{
          backgroundColor: "#F3EDE0", // Richer Deep Almond
          backgroundImage: "linear-gradient(#EAE1D0 1px, transparent 1px), linear-gradient(90deg, #EAE1D0 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }}
      >
        {/* Left Column: Premium Enlarged Image Showcase Card */}
        <div
          className="flex flex-col w-full lg:w-[540px] p-6 sm:p-8 rounded-2xl border transition-all duration-300 hover:shadow-2xl"
          style={{
            backgroundColor: "#FDFBF7", // Toasted Ivory Canvas
            borderColor: "#E5DCB9",
            boxShadow: "0 15px 35px -10px rgba(95, 88, 73, 0.15), 0 10px 20px -8px rgba(95, 88, 73, 0.08)"
          }}
        >
          {/* Package Title Header Block */}
          {(tentPackages[selectedPackage] || standaloneAddOnId) && (
            <div className="border-b pb-4 mb-5 w-full flex items-center justify-between" style={{ borderColor: "#E5DCB9" }}>
              <h2
                className="text-xl sm:text-2xl font-bold tracking-wide pl-3 border-l-4"
                style={{
                  color: "#43613D",
                  borderColor: "#B39658"
                }}
              >
                {tentPackages[selectedPackage]?.name ?? getTarpDisplayName(selectedPackage)}
              </h2>
              <span className="text-[10px] uppercase font-bold tracking-widest bg-stone-200 px-2.5 py-1 rounded-md text-stone-600 border border-stone-300">
                Selected Pack
              </span>
            </div>
          )}

{/* Enlarged Roasted Product Stage */}
<div
  className="flex flex-col w-full p-4 rounded-xl border items-center max-w-full overflow-hidden transition-all min-h-[260px] sm:min-h-[300px] justify-center relative group shadow-inner"
  style={{
    backgroundColor: "#EBE2CD", // Darker Roasted Latte Matrix
    borderColor: "#D3C6A2",
  }}
>
  <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZHRoPSI0IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9Ii4zIi8+Cjwvc3ZnPg==')" }}></div>
  {latestPhotos.length > 0 ? (
    <AnimatePresence initial={false}>
      <motion.img
        key={`${selectedPackage}-${currentPhotoSlide}`}
        src={latestPhotos[currentPhotoSlide]}
        alt={`${selectedPackage} current view ${currentPhotoSlide + 1}`}
        className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] rounded-xl shadow-md object-contain cursor-pointer"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 0.65, ease: "easeInOut" }}
        onClick={() => setEnlargedImg(latestPhotos[currentPhotoSlide])}
      />
    </AnimatePresence>
  ) : packageImg ? (
    <img
      src={packageImg}
      alt={selectedPackage}
      className="w-full max-w-[260px] sm:max-w-[320px] h-auto rounded-xl shadow-md transition-transform duration-300 object-contain"
    />
  ) : null}
</div>

          {/* Latest Package Photos */}
          {latestPhotos.length > 0 && (
            <div className="mt-6 w-full">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-px flex-1 bg-[#D3C6A2]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#43613D]">
                  Current Package Photos
                </p>
                <div className="h-px flex-1 bg-[#D3C6A2]" />
              </div>
              <div className="flex flex-wrap gap-3 justify-center">
                {latestPhotos.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative p-0.5 rounded-xl border transition-all"
                    style={{ borderColor: currentPhotoSlide === idx ? "#43613D" : "#B39658" }}
                  >
                    <img
                      src={img}
                      alt={`${selectedPackage} current view ${idx + 1}`}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover cursor-pointer transition-all duration-200 transform hover:scale-105 shadow-xs"
                      onClick={() => setCurrentPhotoSlide(idx)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tent Company Photos */}
          <div className="mt-6 w-full">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px flex-1 bg-[#D3C6A2]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-stone-500 text-center">
                Photos Provided by the Tent Company
              </p>
              <div className="h-px flex-1 bg-[#D3C6A2]" />
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              {thumbnails.map((img, idx) => (
                <div key={idx} className="relative p-0.5 rounded-xl border transition-all" style={{ borderColor: "#D3C6A2" }}>
                  <img
                    src={img}
                    alt={`Company-provided ${selectedPackage} view ${idx + 1}`}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover cursor-pointer transition-all duration-200 transform hover:scale-105 shadow-xs"
                    onClick={() => setEnlargedImg(img)}
                    onMouseEnter={(e) => e.target.parentElement.style.borderColor = "#43613D"}
                    onMouseLeave={(e) => e.target.parentElement.style.borderColor = "#D3C6A2"}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Technical Specification Checklist with Roasted Tone Layout */}
          {tentPackages[selectedPackage] && (
            <div
              className="mt-6 w-full px-5 py-4 rounded-xl text-xs sm:text-sm space-y-3 border relative overflow-hidden shadow-xs"
              style={{ backgroundColor: "#EBE2CD", borderColor: "#D3C6A2" }}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#B39658" }}></div>
                <p className="uppercase font-bold tracking-widest text-[10px]" style={{ color: "#9E8243" }}>
                  Equipment Specifications
                </p>
              </div>
              <div className="grid grid-cols-2 gap-x-5 gap-y-2.5 font-semibold" style={{ color: "#544E45" }}>
                <p className="bg-stone-100/60 p-2 rounded-lg"><span className="font-bold text-stone-500 block text-[10px] uppercase">Brand</span> {tentPackages[selectedPackage].criteria.brand}</p>
                <p className="bg-stone-100/60 p-2 rounded-lg"><span className="font-bold text-stone-500 block text-[10px] uppercase">Size</span> {tentPackages[selectedPackage].criteria.size}</p>
                <p className="bg-stone-100/60 p-2 rounded-lg"><span className="font-bold text-stone-500 block text-[10px] uppercase">Weight</span> {tentPackages[selectedPackage].criteria.weight}</p>
                <p className="bg-stone-100/60 p-2 rounded-lg"><span className="font-bold text-stone-500 block text-[10px] uppercase">Type</span> {tentPackages[selectedPackage].criteria.type}</p>
                <p className="col-span-2 bg-stone-100/60 p-2 rounded-lg"><span className="font-bold text-stone-500 block text-[10px] uppercase">Setup Profile</span> {tentPackages[selectedPackage].criteria.setup}</p>
              </div>
            </div>
          )}

          {/* Fullscreen Image Overlay Modal */}
          {enlargedImg && (
            <div
              className="fixed inset-0 bg-stone-950/85 backdrop-blur-xs flex justify-center items-center z-50 p-4 animate-fadeIn"
              onClick={() => setEnlargedImg(null)}
            >
              <img
                src={enlargedImg}
                alt="Enlarged Portfolio Element"
                className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl border-4"
                style={{ borderColor: "#FDFBF7" }}
              />
            </div>
          )}

          {/* Booking actions kept outside the customer-information form */}
          <div
            className="mt-6 w-full space-y-4 rounded-2xl border p-4 sm:p-5"
            style={{ backgroundColor: "#FDFBF7", borderColor: "#E5DCB9" }}
          >
            <div className="flex flex-col" ref={datePickerRef}>
              <label className="mb-2 text-xs font-black sm:text-sm" style={{ color: "#B91C1C" }}>
                1. Choose Your Date <span className="text-red-500">*</span>
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex w-full flex-col sm:w-1/2">
                  <span className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#6b665a]">
                    Start Date
                  </span>
                  <div className="relative">
                    <button
                      type="button"
                      disabled={datesLoading || tentAvailability.mode === "error" || isFinalPayment}
                      onClick={() => {
                        if (startDate) {
                          const [year, month] = startDate.split("-").map(Number);
                          setCalendarMonth(new Date(year, month - 1, 1));
                        }
                        setActiveDatePicker(activeDatePicker === "start" ? null : "start");
                      }}
                      className="flex w-full items-center justify-between rounded-xl border bg-stone-50 p-3 text-left text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                      style={{ borderColor: "#E5DCB9", color: startDate ? "#43613D" : "#78716C" }}
                    >
                      <span>{datesLoading ? "Loading dates…" : startDate || "Select start date"}</span>
                      <span aria-hidden="true">📅</span>
                    </button>
                    {activeDatePicker === "start" && renderCalendar("start")}
                  </div>
                </div>

                <div className="flex w-full flex-col sm:w-1/2">
                  <span className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#6b665a]">
                    End Date
                  </span>
                  <div className="relative">
                    <button
                      type="button"
                      disabled={datesLoading || tentAvailability.mode === "error" || isFinalPayment}
                      onClick={() => {
                        if (endDate) {
                          const [year, month] = endDate.split("-").map(Number);
                          setCalendarMonth(new Date(year, month - 1, 1));
                        }
                        setActiveDatePicker(activeDatePicker === "end" ? null : "end");
                      }}
                      className="flex w-full items-center justify-between rounded-xl border bg-stone-50 p-3 text-left text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                      style={{ borderColor: "#E5DCB9", color: endDate ? "#43613D" : "#78716C" }}
                    >
                      <span>{datesLoading ? "Loading dates…" : endDate || "Select end date"}</span>
                      <span aria-hidden="true">📅</span>
                    </button>
                    {activeDatePicker === "end" && renderCalendar("end")}
                  </div>
                </div>
              </div>

              {dateAvailabilityMessage && (
                <p className="mt-2 text-xs font-bold text-red-600" role="alert">
                  {dateAvailabilityMessage}
                </p>
              )}
              {datesLoading && <div className="mt-2">{dateLoadingStatus}</div>}
              {tentAvailability.mode === "error" && (
                <button type="button" onClick={tentAvailability.refresh} className="mt-2 self-start text-xs font-semibold text-red-700 underline">
                  Tent inventory could not be checked. Retry
                </button>
              )}
            </div>

            {supportsQuantity && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5DCB9] p-3">
                <div>
                  <p id="rental-quantity-label" className="text-sm font-bold text-[#43613D]">{isTent ? "Tent quantity" : "Rental quantity"}</p>
                  <p role="status" className="text-xs text-stone-600">
                    {!startDate || !endDate || startDate >= endDate ? "Choose dates to check stock."
                      : tentAvailability.range?.error ? "Availability could not be checked."
                      : maxQuantity === undefined ? "Checking availability…"
                      : maxQuantity === 0 ? "No units available for these dates."
                      : `${maxQuantity} available for your dates`}
                  </p>
                  {tentAvailability.range?.error && (
                    <button type="button" className="text-xs font-semibold underline" onClick={tentAvailability.refresh}>Retry</button>
                  )}
                </div>
                <div role="group" aria-labelledby="rental-quantity-label" className="flex items-center gap-2">
                  <button type="button" aria-label="Decrease quantity" disabled={loading || !maxQuantity || quantity <= 1}
                    className="min-h-11 min-w-11 rounded-lg border border-[#E5DCB9] font-bold disabled:opacity-40"
                    onClick={() => setRequestedQuantity(quantity - 1)}>−</button>
                  <output aria-label="Selected quantity" className="min-w-6 text-center font-bold">{quantity}</output>
                  <button type="button" aria-label="Increase quantity" disabled={loading || !maxQuantity || quantity >= maxQuantity}
                    className="min-h-11 min-w-11 rounded-lg border border-[#E5DCB9] font-bold disabled:opacity-40"
                    onClick={() => setRequestedQuantity(quantity + 1)}>+</button>
                </div>
              </div>
            )}

            <div>
              <p className="mb-2 text-xs font-black sm:text-sm" style={{ color: "#B91C1C" }}>
                2. Choose Add-ons
              </p>
              <button
                type="button"
                disabled={!startDate || !endDate}
                onClick={() => {
                  setHasDismissedAddOnHint(true);
                  setShowModal(true);
                }}
                className="w-full rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all disabled:cursor-not-allowed disabled:opacity-50"
                style={{ backgroundColor: "#B39658" }}
              >
                ⚙️ {canChooseAddOns && selectedAddOns.length > 0 ? `Edit Add-ons (${selectedAddOns.length})` : "Choose Add-ons"}
              </button>
              {!canChooseAddOns && (
                <p className="mt-1.5 text-[11px] font-semibold text-amber-800">
                  Preview only. To select add-ons, use Walk In or complete Final Payment.
                </p>
              )}
              {(!startDate || !endDate) && (
                <p className="mt-1.5 text-[11px] font-semibold text-stone-500">
                  Select both dates to check add-on availability.
                </p>
              )}
            </div>
          </div>
          {/* Trigger Registration Form */}
          <p className="mt-4 w-full text-xs font-black sm:text-sm" style={{ color: "#B91C1C" }}>
            3. Customer Information
          </p>
          <button
            ref={registryButtonRef}
            onClick={() => setOpenBookingForm(true)}
            className="mt-2 w-full text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-200 text-center tracking-wider text-xs uppercase transform active:scale-98 shadow-md"
            style={{
              backgroundColor: "#43613D",
              boxShadow: "0 6px 20px rgba(67, 97, 61, 0.3)",
              animation: shakeRegistryButton ? "registryButtonShake 0.7s ease-in-out" : "none",
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#32492D"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "#43613D"}
          >
            ✨ Open Configuration Registry Form
          </button>
        </div>

        {/* Right Column: Statement Card / Invoice Dashboard */}
        <div
          ref={summaryRef} /* 👈 ADD THIS LINE HERE */
          className={`${summaryTheme.card} border rounded-2xl p-6 w-full lg:w-[440px] transition-all duration-300 hover:shadow-2xl`}
          style={{
            backgroundColor: "#FDFBF7",
            borderColor: "#E5DCB9",
            boxShadow: "0 15px 35px -10px rgba(95, 88, 73, 0.15), 0 10px 20px -8px rgba(95, 88, 73, 0.08)"
          }}
        >
          <div
            className={`${summaryTheme.card} border rounded-2xl p-6 w-full lg:w-[440px] transition-all duration-300 hover:shadow-2xl`}
            style={{
              backgroundColor: "#FDFBF7",
              borderColor: "#E5DCB9",
              boxShadow: "0 15px 35px -10px rgba(95, 88, 73, 0.15), 0 10px 20px -8px rgba(95, 88, 73, 0.08)"
            }}
          >
            <div className="flex justify-between items-center mb-4 border-b pb-3" style={{ borderColor: "#E5DCB9" }}>
              <h2 className="text-xs font-bold uppercase tracking-widest" style={{ color: "#B39658" }}>
                Summary Overview
              </h2>
              <span className={`${summaryTheme.badge} rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider`}>
                {summaryTheme.label}
              </span>
            </div>

            <div
              className="space-y-3 text-sm border p-4 rounded-xl shadow-xs"
              style={{ backgroundColor: "#EBE2CD", borderColor: "#D3C6A2", color: "#544E45" }}
            >
              <p className={`font-bold flex justify-between ${packagePrice === 0 ? "text-red-600" : ""}`} style={{ color: packagePrice > 0 ? "#43613D" : "" }}>
                <span>Base Package Rate{(supportsQuantity || isExistingBooking) && ` (× ${quantity})`}:</span>
                <span>{basePackagePrice > 0 ? `RM${basePackagePrice}` : "None Selected"}</span>
              </p>

              {additionalNightCharge > 0 && (
                <div className="text-xs bg-stone-100/60 p-2.5 rounded-lg border flex justify-between items-center" style={{ borderColor: "#D3C6A2" }}>
                  <span>Extended Duration ({additionalNights} Ngt):</span>
                  <strong style={{ color: "#43613D" }}>+RM{additionalNightCharge}</strong>
                </div>
              )}

              {(!isExistingBooking || isFinalPayment) && (
                <p className="font-semibold text-xs flex justify-between text-stone-600 border-t pt-2 mt-2" style={{ borderColor: "#D3C6A2" }}>
                  <span>Security Deposit (Refundable):</span>
                  <span>RM{depositAmount}</span>
                </p>
              )}
              {isFinalPayment && (
                <p className="flex justify-between text-xs font-semibold text-stone-600">
                  <span>Amount already paid:</span>
                  <span>−RM{paidBusinessAmount.toFixed(2)}</span>
                </p>
              )}



              {/* Auxiliary Options Streamliner */}
              {selectedAddOns.length > 0 ? (
                <div className="mt-3 pt-3 border-t" style={{ borderColor: "#D3C6A2" }}>
                  <p className="font-bold text-[10px] uppercase tracking-wider mb-2" style={{ color: "#9E8243" }}>Auxiliary Customizations</p>
                  <ul className="list-none space-y-1.5 text-xs">
                    {checkoutAddOns.map((a) => (
                      <li key={a.id} className="flex justify-between items-center bg-stone-100/60 px-2.5 py-2 rounded-lg border" style={{ borderColor: "#D3C6A2" }}>
                        <span className="font-semibold text-stone-700">
                          {getTarpDisplayName(a.name)}{(a.selectedQuantity || 1) > 1 ? ` × ${a.selectedQuantity}` : ""}
                        </span>
                        <span className="font-bold" style={{ color: "#43613D" }}>
                          +RM{Number(a.price || 0) * Number(a.selectedQuantity || 1)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="mt-2 text-xs italic border-t pt-2" style={{ color: "#8E8473", borderColor: "#D3C6A2" }}>No auxiliary items requested</p>
              )}

              {/* 👇 NEW ONLINE PROCESSING FEE ROW */}
              <p className="font-semibold text-xs flex justify-between text-stone-600 border-t pt-2 mt-2" style={{ borderColor: "#D3C6A2" }}>
                <span>Online Processing Fee:</span>
                <span>RM1.25</span>
              </p>
            </div>

            {/* Client Summary Snapshot Card */}
            {submittedData && (
              <div
                className="mt-5 border p-4 rounded-xl text-xs space-y-2 shadow-xs border-l-4"
                style={{ backgroundColor: "#EBE2CD", borderColor: "#B39658", color: "#544E45" }}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5 border-b pb-2" style={{ borderColor: "#D3C6A2" }}>
                  <p className="font-bold uppercase tracking-wider text-[10px]" style={{ color: "#9E8243" }}>Client Snapshot Log</p>
                  <button
                    type="button"
            onClick={() => setOpenBookingForm(true)}
                    className="rounded-md bg-stone-100 px-2 py-1 text-[10px] font-bold border transition-all shadow-xs"
                    style={{ borderColor: "#D3C6A2", color: "#544E45" }}
                    onMouseEnter={(e) => e.target.style.borderColor = "#43613D"}
                    onMouseLeave={(e) => e.target.style.borderColor = "#D3C6A2"}
                  >
                    Modify Log
                  </button>
                </div>

                <p><span className="font-bold text-stone-500 mr-1">Client:</span> {submittedData.firstName} {submittedData.lastName}</p>
                <p><span className="font-bold text-stone-500 mr-1">Contact:</span> {formatPhone(submittedData.phone)}</p>
                <p><span className="font-bold text-stone-500 mr-1">Email:</span> {submittedData.email}</p>
                <p><span className="font-bold text-stone-500 mr-1">Identity No:</span> {formatNRIC(submittedData.idNumber)}</p>
                <p><span className="font-bold text-stone-500 mr-1">Timeline:</span> {submittedData.startDate} ~ {submittedData.endDate}</p>
                <p className="leading-relaxed break-words">
                  <span className="font-bold text-stone-500 mr-1">Address:</span>
                  {[submittedData.address1, submittedData.address2, submittedData.address3].filter(Boolean).join(', ')}
                </p>
                <p><span className="font-bold text-stone-500 mr-1">Site Placement:</span> {submittedData.campLocation}</p>

              </div>
            )}

            {/* Total Cost Presentation Summary Block */}
            <div
              className={`mt-6 border-t pt-4 text-base font-bold flex justify-between items-center ${summaryTheme.total}`}
              style={{ borderColor: "#E5DCB9" }}
            >
              <span style={{ color: "#544E45" }}>{isFinalPayment ? "Remaining balance:" : "Total Invoice Amount:"}</span>
              <span className="text-2xl sm:text-3xl tracking-tight" style={{ color: "#43613D" }}>
                RM{(Number(apiTotal) + 1.25).toFixed(2)}
              </span>
            </div>
            {isBooking && (
              <p className="mt-1 text-[11px] font-semibold leading-relaxed text-stone-500">
                Booking deposit payment only. Final balance will be paid later.
              </p>
            )}

            {/* Signature Overview Display Box */}
            {savedSignature ? (
              <div
                className="mt-5 p-4 rounded-xl border space-y-2 shadow-inner w-full max-w-xs" /* 👈 ADDED mt-5 HERE */
                style={{ backgroundColor: "#EBE2CD", borderColor: "#D3C6A2" }}
              >
                <p className="text-xs font-bold uppercase tracking-wide text-stone-700">
                  Customer Signature
                </p>
                <div className="bg-white rounded-lg p-2 border border-stone-200">
                  <img
                    src={savedSignature}
                    alt="Customer Signature"
                    className="w-full h-auto object-contain max-h-16 mix-blend-multiply"
                  />
                </div>
              </div>
            ) : (
              <div
                className="p-4 rounded-xl border border-dashed text-center text-xs font-medium text-stone-500"
                style={{ borderColor: "#D3C6A2" }}
              >
                No signature captured yet.
              </div>
            )}

            {/* Terms Ratification Box */}
            <div className="mt-6 p-4 rounded-xl border space-y-4 shadow-inner relative" style={{ backgroundColor: "#EBE2CD", borderColor: "#D3C6A2" }}>
              <div className="flex items-start gap-3 relative">

                {/* Tooltip Popup */}
                {showTooltip && (
                  <div className="absolute bottom-full left-0 mb-2 z-10 w-56 p-2 rounded-lg shadow text-xs font-medium text-white bg-stone-800">
                    Please read the regulation first
                    <div className="absolute top-full left-2 w-2 h-2 bg-stone-800 rotate-45 -mt-1"></div>
                  </div>
                )}

                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    if (hasReadTerms) {
                      setAgreed(e.target.checked);
                    }
                  }}
                  onClick={(e) => {
                    if (!hasReadTerms) {
                      e.preventDefault();
                      setShowTooltip(true);
                      setShakeTerms(false);

                      setTimeout(() => {
                        setShakeTerms(true);
                      }, 0);

                      setTimeout(() => {
                        setShakeTerms(false);
                      }, 450);

                      // Automatically hide the tooltip after 3 seconds
                      setTimeout(() => {
                        setShowTooltip(false);
                      }, 3000);
                    }
                  }}
                  className="w-4 h-4 mt-0.5 rounded cursor-pointer accent-emerald-800"
                  required
                />
                <label htmlFor="agree" className="text-xs font-semibold leading-relaxed" style={{ color: "#544E45" }}>
                  I certify and agree with all operational
                  <button
                    type="button"
                    onClick={() => {
                      setShowTerms(true);
                      setHasReadTerms(true);
                      setShowTooltip(false);
                    }}
                    className="underline font-bold ml-1 transition-colors hover:text-stone-900"
                    style={{
                      color: "#43613D",
                      animation: shakeTerms ? "termsShake 0.45s ease-in-out" : "none",
                    }}
                  >
                    Terms and System Policies
                  </button>
                </label>
              </div>
            </div>
            {/* Submission Pipeline Trigger */}
            <div className="w-full mt-5">
              {submissionMessage && <p role="alert" className="mb-3 text-sm font-semibold text-red-700">{submissionMessage}</p>}
              <button
                type="submit"
                onClick={async (e) => {
                  e.preventDefault();
                  if (checkoutDisabled) return;
                  const validationErrors = validateBookingForm();

                  if (validationErrors.length > 0) {
                    setFormErrors(validationErrors);
                    alert(`Please check these fields:\n\n- ${validationErrors.join("\n- ")}`);
                    return;
                  }

                  setFormErrors([]);
                  setSubmissionMessage("");

                  setLoading(true);
                  // 2. SCREENSHOT CAPTURE BLOCK
                let summaryScreenshotBase64 = "";

if (summaryRef.current) {
  try {
    // 1. Show the popup and pause the code right here!
    setShowProcessingPopup(true);
    
    // Create a promise that waits until you click "Dismiss"
    await new Promise((resolve) => {
      setPopupResolver(() => resolve);
    });

    // 2. NOW IT PROCEEDS! Once you click dismiss, the code continues down here:
    const element = summaryRef.current; 

    const canvas = await html2canvas(element, {
      useCORS: true,
      backgroundColor: "#FDFBF7",
      scale: 1.0, 
      logging: false,
      width: element.offsetWidth,   
      height: element.offsetHeight, 
      scrollX: 0,
      scrollY: 0,
      windowWidth: element.offsetWidth,   
      windowHeight: element.offsetHeight, 
    });
    
    summaryScreenshotBase64 = canvas.toDataURL("image/jpeg", 0.9);

  } catch (screenshotErr) {
    console.error("Failed to capture summary snapshot:", screenshotErr);
  }
} else {
  console.error("Error: summaryRef.current is NULL!");
}

                  const rawNRIC = idNumber.replace(/\D/g, "");
                  const rawPhone = phone.replace(/\D/g, "");
                  let payload;

                  if (isFinalPayment) {
                    payload = {
                      bookingId: bookingData?.id,
                      addOns: selectedAddOnsPayload,
                      extraNightCount: additionalNights,
                      ...(summaryScreenshotBase64 && { summarySnapshot: summaryScreenshotBase64 }),
                    };
                  } else {
                    payload = {
                      type: formMode,
                      firstName,
                      lastName,
                      noId: rawNRIC,
                      address1,
                      address2,
                      address3,
                      startDate,
                      endDate,
                      packageId: Number(selectedPackageId),
                      quantity,
                      addOns: selectedAddOnsPayload,
                      phoneNo: rawPhone,
                      emailAddr: email,
                      campPlace: campLocation,
                      package_price: selectedPackagePrice,
                      deposit_amount: depositAmount,
                      total: apiTotal,
                      summarySnapshot: summaryScreenshotBase64,
                    };
                  }

                  try {
                    const action = isFinalPayment ? "pay-final" : isStandaloneCheckout ? "book-standalone" : "book";

                    const res = await fetch(`${API_URL}/api/bookings/${action}`, {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(payload),
                    });

                    const data = await res.json();

                    if (res.ok) {
                      const bookingId = data.bookingId || data.id || data.booking?.id;
                      const paymentUrl = bookingId && data.paymentUrl
                        ? data.paymentUrl.replace("bookingId=undefined", `bookingId=${bookingId}`)
                        : data.paymentUrl;
                      const paidAmount = Number(isFinalPayment ? data.amount ?? apiTotal + 1.25 : apiTotal + 1.25).toFixed(2);

                      if (bookingId) {
                        sessionStorage.setItem(
                          `qashcamp_payment:${bookingId}`,
                          JSON.stringify({
                            paidAmount,
                            startDate,
                            endDate,
                          })
                        );
                      }

                      setSubmittedData({
                        firstName, lastName, phone, email, idNumber, startDate, endDate, campLocation, address1, address2, address3
                      });
                      setSuccessNotification({
                        message: "Reservation saved successfully to our records.",
                        paymentUrl,
                      });
                      setOpenBookingForm(false);

                      setFirstName(""); setLastName(""); setPhone(""); setEmail(""); setIdNumber(""); setCampLocation(""); setAddress1(""); setAddress2(""); setAddress3("");
                    } else {
                      const message = data.message || "Booking could not be submitted.";
                      setSubmissionMessage(message);
                      if (res.status === 409) tentAvailability.refresh();
                      if (!isFinalPayment && /total mismatch/i.test(message)) {
                        try {
                          await refreshBookingPricing();
                        } catch (pricingError) {
                          setSubmissionMessage(`${message} ${pricingError.message}`);
                        }
                      }
                    }
                  } catch (err) {
                    console.error("Booking connection failure:", err);
                    setSubmissionMessage("Unable to submit the booking. Please try again.");
                  } finally {
                    setLoading(false);
                  }
                }}
                disabled={checkoutDisabled}
                className="w-full py-3.5 px-6 rounded-xl transition-all flex-shrink-0 flex items-center justify-center min-h-[52px] text-xs font-bold uppercase tracking-widest text-white shadow-md"
                style={{
                  backgroundColor: checkoutDisabled ? "#C8C0AF" : "#43613D",
                  cursor: checkoutDisabled ? "not-allowed" : "pointer",
                  boxShadow: checkoutDisabled ? "none" : "0 5px 15px rgba(67, 97, 61, 0.2)"
                }}
                onMouseEnter={(e) => {
                  if (!checkoutDisabled) e.target.style.backgroundColor = "#32492D";
                }}
                onMouseLeave={(e) => {
                  if (!checkoutDisabled) e.target.style.backgroundColor = "#43613D";
                }}
              >
                {loading ? (
                  <span className="flex items-center gap-3">
                    <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                    Processing Sync...
                  </span>
                ) : (
                  submitLabel
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Form Input Frame Box Overlay */}
      {openBookingForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs z-50 px-4">
          <div
            className="rounded-2xl w-full max-w-lg max-h-[85vh] flex flex-col relative border bg-white shadow-2xl animate-scaleUp"
            style={{ borderColor: "#E5DCB9" }}
          >
            {/* Header layout controls form fields */}
            <div className="p-6 border-b relative rounded-t-2xl" style={{ backgroundColor: "#EBE2CD", borderColor: "#D3C6A2" }}>
              <h2 className="text-lg font-bold tracking-tight pl-2.5 border-l-3" style={{ color: "#43613D", borderColor: "#B39658", fontFamily: "'Playfair Display', Georgia, serif" }}>
                Information Input Form
              </h2>
              <p className="text-xs font-medium mt-1 pl-2.5" style={{ color: "#666055" }}>
                Please ensure all inputs match identity papers correctly.
              </p>

              <div className="absolute top-5 right-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFirstName(""); setLastName(""); setAddress1(""); setAddress2(""); setAddress3(""); setPhone(""); setEmail(""); setIdNumber(""); setStartDate(""); setEndDate(""); setCampLocation(""); setSelectedAddOns([]); setSubmittedData(null);
                  }}
                  className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1.5 border rounded-lg bg-stone-50 transition-all shadow-xs"
                  style={{ borderColor: "#D3C6A2", color: "#544E45" }}
                  onMouseEnter={(e) => e.target.style.borderColor = "#43613D"}
                  onMouseLeave={(e) => e.target.style.borderColor = "#D3C6A2"}
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setOpenBookingForm(false)}
                  className="text-2xl font-light w-6 h-6 flex items-center justify-center text-stone-400 hover:text-stone-700 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Core Body Container Input Block */}
            <form id="bookingForm" noValidate onSubmit={(e) => e.preventDefault()} className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
              {formErrors.length > 0 && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                  <p className="mb-1 font-bold uppercase tracking-wider">Please check these fields</p>
                  <ul className="list-disc space-y-1 pl-4">
                    {formErrors.map((error) => (
                      <li key={error}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Helper Function to handle Title Case Capitalization */}
              {(() => {
                const formatToTitleCase = (str) => {
                  return str
                    .toLowerCase()
                    .split(" ")
                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(" ");
                };

                return (
                  <>
                    {/* Name Input Block */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      {[
                        { id: "firstName", label: "First Name *", value: firstName, setValue: setFirstName, req: true },
                        { id: "lastName", label: "Last Name", value: lastName, setValue: setLastName, req: false },
                      ].map((field) => (
                        <div className="w-full sm:w-1/2 flex flex-col" key={field.id}>
                          <label htmlFor={field.id} className="text-xs font-bold mb-1.5" style={{ color: "#544E45" }}>
                            {field.label.replace("*", "")} {field.req && <span className="text-red-500">*</span>}
                          </label>
                          <input
                            type="text"
                            id={field.id}
                            value={field.value}
                            onChange={(e) => field.setValue(formatToTitleCase(e.target.value))}
                            className="w-full p-3 text-sm rounded-xl border outline-none bg-stone-50 transition-all font-semibold"
                            style={{ borderColor: "#E5DCB9", color: "#43613D" }}
                            onFocus={(e) => { e.target.style.borderColor = "#43613D"; e.target.style.backgroundColor = "#FFF"; }}
                            onBlur={(e) => { e.target.style.borderColor = "#E5DCB9"; e.target.style.backgroundColor = "rgba(245,245,240,0.5)"; }}
                            required={field.req}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Structured Address Array Group with Auto-Capitalization */}
                    {[
                      { label: "Address Line 1 *", value: address1, setValue: setAddress1, req: true },
                      { label: "Address Line 2", value: address2, setValue: setAddress2, req: false },
                      { label: "Address Line 3", value: address3, setValue: setAddress3, req: false },
                    ].map((field, idx) => (
                      <div className="flex flex-col" key={idx}>
                        <label className="text-xs font-bold mb-1.5" style={{ color: "#544E45" }}>
                          {field.label.replace("*", "")} {field.req && <span className="text-red-500">*</span>}
                        </label>
                        <input
                          type="text"
                          value={field.value}
                          onChange={(e) => field.setValue(formatToTitleCase(e.target.value))}
                          className="w-full p-3 text-sm rounded-xl border outline-none bg-stone-50 transition-all font-semibold"
                          style={{ borderColor: "#E5DCB9", color: "#43613D" }}
                          onFocus={(e) => { e.target.style.borderColor = "#43613D"; e.target.style.backgroundColor = "#FFF"; }}
                          onBlur={(e) => { e.target.style.borderColor = "#E5DCB9"; e.target.style.backgroundColor = "rgba(245,245,240,0.5)"; }}
                          required={field.req}
                        />
                      </div>
                    ))}

                    {/* Contact Parameters Input Blocks */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { id: "phone", label: "Phone Number *", type: "text", value: phone, setValue: setPhone },
                        { id: "email", label: "Email *", type: "text", value: email, setValue: setEmail },
                      ].map((field) => (
                        <div className="flex flex-col" key={field.id}>
                          <label className="text-xs font-bold mb-1.5" style={{ color: "#544E45" }}>
                            {field.label.replace("*", "")} <span className="text-red-500">*</span>
                          </label>
                          <input
                            type={field.type}
                            value={field.value}
                            onChange={(e) => field.id === "phone" ? field.setValue(formatPhone(e.target.value)) : field.setValue(e.target.value)}
                            className="w-full p-3 text-sm rounded-xl border outline-none bg-stone-50 transition-all font-semibold"
                            style={{ borderColor: "#E5DCB9", color: "#43613D" }}
                            onFocus={(e) => { e.target.style.borderColor = "#43613D"; e.target.style.backgroundColor = "#FFF"; }}
                            onBlur={(e) => { e.target.style.borderColor = "#E5DCB9"; e.target.style.backgroundColor = "rgba(245,245,240,0.5)"; }}
                            required
                          />
                        </div>
                      ))}
                    </div>

                    {/* Identification Matrix Field */}
                    <div className="flex flex-col">
  <label
    className="text-xs font-bold mb-1.5"
    style={{ color: "#544E45" }}
  >
    IC No / Passport Verification Code{" "}
    <span className="text-red-500">*</span>
  </label>
                      <input
                        type="text"
                        value={idNumber}
                        onChange={(e) => setIdNumber(formatNRIC(e.target.value))}
                        className="w-full p-3 text-sm rounded-xl border outline-none bg-stone-50 transition-all font-semibold"
                        style={{ borderColor: "#E5DCB9", color: "#43613D" }}
                        onFocus={(e) => { e.target.style.borderColor = "#43613D"; e.target.style.backgroundColor = "#FFF"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#E5DCB9"; e.target.style.backgroundColor = "rgba(245,245,240,0.5)"; }}
                        required
                      />
                    </div>

                    {/* Schedule Window Metrics */}
<div className="hidden">
  <label
    className="text-xs md:text-sm font-bold mb-2"
    style={{ color: "#544E45" }}
  >
    Choose Your Date <span className="text-red-500">*</span>
  </label>

  <div className="flex flex-col md:flex-row gap-3">

    {/* START DATE */}
    <div className="flex flex-col w-full md:w-1/2">
      <span className="text-[10px] md:text-xs font-bold mb-1 text-[#6b665a] uppercase tracking-wider">
        Start Date
      </span>
      <div className="relative">
        <button
          type="button"
          disabled={blockedDatesLoading}
          onClick={() => {
            if (startDate) {
              const [year, month] = startDate.split("-").map(Number);
              setCalendarMonth(new Date(year, month - 1, 1));
            }
            setActiveDatePicker(activeDatePicker === "start" ? null : "start");
          }}
          className="flex w-full items-center justify-between rounded-xl border bg-stone-50 p-3 text-left text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60 md:p-3.5"
          style={{ borderColor: "#E5DCB9", color: startDate ? "#43613D" : "#78716C" }}
        >
          <span>{blockedDatesLoading ? "Loading dates…" : startDate || "Select start date"}</span>
          <span aria-hidden="true">📅</span>
        </button>
        {activeDatePicker === "start" && renderCalendar("start")}
      </div>
    </div>

    {/* END DATE */}
    <div className="flex flex-col w-full md:w-1/2">
      <span className="text-[10px] md:text-xs font-bold mb-1 text-[#6b665a] uppercase tracking-wider">
        End Date
      </span>
      <div className="relative">
        <button
          type="button"
          disabled={blockedDatesLoading}
          onClick={() => {
            if (endDate) {
              const [year, month] = endDate.split("-").map(Number);
              setCalendarMonth(new Date(year, month - 1, 1));
            }
            setActiveDatePicker(activeDatePicker === "end" ? null : "end");
          }}
          className="flex w-full items-center justify-between rounded-xl border bg-stone-50 p-3 text-left text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60 md:p-3.5"
          style={{ borderColor: "#E5DCB9", color: endDate ? "#43613D" : "#78716C" }}
        >
          <span>{blockedDatesLoading ? "Loading dates…" : endDate || "Select end date"}</span>
          <span aria-hidden="true">📅</span>
        </button>
        {activeDatePicker === "end" && renderCalendar("end")}
      </div>
    </div>

  </div>

  {blockedDatesLoading ? (
    <p className="mt-2 text-xs font-semibold text-[#6b665a]">Loading booked dates…</p>
  ) : blockedRanges.length > 0 ? (
    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-900">
      <p className="font-bold">Booked dates — unavailable for selection</p>
      <ul className="mt-1 list-disc space-y-0.5 pl-4 font-semibold">
        {blockedRanges.map((range) => (
          <li key={`${range.startDate}-${range.endDate}`}>
            {range.startDate} to {range.endDate}
          </li>
        ))}
      </ul>
    </div>
  ) : null}

  {dateAvailabilityMessage && (
    <p className="mt-2 text-xs font-bold text-red-600" role="alert">
      {dateAvailabilityMessage}
    </p>
  )}
</div>

                    {/* Target Location Allocation Point with Auto-Capitalization */}
                    <div className="flex flex-col">
                      <label className="text-xs font-bold mb-1.5" style={{ color: "#544E45" }}>
                        Campsite Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={campLocation}
                        onChange={(e) => setCampLocation(formatToTitleCase(e.target.value))}
                        className="w-full p-3 text-sm rounded-xl border outline-none bg-stone-50 transition-all font-semibold"
                        style={{ borderColor: "#E5DCB9", color: "#43613D" }}
                        onFocus={(e) => { e.target.style.borderColor = "#43613D"; e.target.style.backgroundColor = "#FFF"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#E5DCB9"; e.target.style.backgroundColor = "rgba(245,245,240,0.5)"; }}
                        required
                      />
                    </div>
                  </>
                );
              })()}

              {/* Modal Actions Footer Group */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t" style={{ borderColor: "#E5DCB9" }}>
                {false && canChooseAddOns && (
                  <div className="relative w-full sm:flex-1">
                    {shouldShowAddOnHint && (
                      <div
                        className="absolute bottom-full left-0 right-0 mb-2 rounded-xl border px-3 py-2 text-[11px] font-bold shadow-lg"
                        style={{
                          backgroundColor: "#FFF8E8",
                          borderColor: "#B39658",
                          color: "#544E45",
                          animation: "addOnHintPop 0.3s ease-out",
                        }}
                      >
                        Wanna add-ons items ?
                        <div
                          className="absolute left-6 top-full h-3 w-3 rotate-45 border-b border-r"
                          style={{ backgroundColor: "#FFF8E8", borderColor: "#B39658" }}
                        />
                      </div>
                    )}
                  <button
                    type="button"
                    onClick={() => {
                      setHasDismissedAddOnHint(true);
                      setShowModal(true);
                    }}
                    className="w-full text-white py-3 px-4 rounded-xl font-bold transition-all text-xs uppercase tracking-wider shadow-sm"
                    style={{
                      backgroundColor: "#B39658",
                      animation: shouldShowAddOnHint ? "addOnButtonPulse 1.4s ease-in-out infinite" : "none",
                    }}
                  >
                    ⚙️ Add-ons Item
                  </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedData({ firstName, lastName, phone, email, idNumber, startDate, endDate, campLocation, address1, address2, address3 });
                    setOpenBookingForm(false);
                  }}
                  className="w-full sm:flex-1 text-white py-3 px-4 rounded-xl font-bold transition-all tracking-wider text-xs uppercase shadow-sm"
                  style={{ backgroundColor: "#0b99ffff" }}
                >
                  Skip to Summary
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Auxiliary Modals Subtrees */}
      {showModal && (
        <AddOnModal
          selected={selectedAddOns}
          excludedAddOnId={standaloneAddOnId}
          startDate={startDate}
          endDate={endDate}
          readOnly={!canChooseAddOns}
          onClose={() => { setShowModal(false); setOpenBookingForm(false); }}
          onSave={(data) => {
            setSelectedAddOns(data);
            setHasDismissedAddOnHint(true);
            setSubmittedData({ firstName, lastName, phone, email, idNumber, startDate, endDate, campLocation, address1, address2, address3 });
            setShowModal(false); setOpenBookingForm(false);
          }}
        />
      )}

      {showTerms && (
        <TermsModal
          onClose={() => setShowTerms(false)}
          existingSignature={savedSignature} // Fixes Issue 2 (Sends old sign in)
          setMainAgreed={setAgreed}          // Fixes Issue 1 (Sends tick out)
          onAgree={(signatureImage) => {
            setSavedSignature(signatureImage); // Fixes Issue 2 (Saves latest sign)
            setShowTerms(false);               // Closes modal window
          }}
        />
      )}

      <style>
        {`
          @keyframes termsShake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-6px); }
            40%, 80% { transform: translateX(6px); }
          }

          @keyframes registryButtonShake {
            0%, 100% { transform: translateX(0); }
            14%, 42%, 70% { transform: translateX(-8px); }
            28%, 56%, 84% { transform: translateX(8px); }
          }

          @keyframes addOnHintPop {
            0% { opacity: 0; transform: translateY(6px) scale(0.98); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }

          @keyframes addOnButtonPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(179, 150, 88, 0.45); }
            50% { box-shadow: 0 0 0 8px rgba(179, 150, 88, 0); }
          }
        `}
      </style>

      {/* Premium Toast Pipeline Alerts Framework */}
      {successNotification && (
        <div
          className="fixed bottom-6 right-6 text-white border p-5 rounded-2xl shadow-2xl z-50 flex flex-col gap-3.5 max-w-xs sm:max-w-sm animate-slideIn border-l-4"
          style={{ backgroundColor: "#43613D", borderColor: "#32492D" }}
        >
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#B39658" }}>System Log Saved</p>
          <p className="text-xs font-medium leading-relaxed text-stone-100">{successNotification.message}</p>
          {successNotification.paymentUrl && (
            <button
              onClick={() => (window.location.href = successNotification.paymentUrl)}
              className="bg-white text-stone-900 text-center py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-stone-50 transition-all shadow-md"
            >
              Do Payment
            </button>
          )}
          <button
            onClick={() => setSuccessNotification(null)}
            className="text-stone-200 hover:text-white text-xs text-left underline font-semibold transition-colors mt-1"
          >
            Acknowledge Update
          </button>
        </div>
      )}

      {/* Real Custom Processing Notification Popup Overlay */}
{/* Custom Blocking Notification Popup Overlay */}
{showProcessingPopup && (
  <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-xs flex justify-center items-center z-50 p-4 animate-fadeIn">
    <div 
      className="w-full max-w-xs rounded-2xl shadow-xl border p-5 text-center relative animate-scaleUp"
      style={{ backgroundColor: "#FDFBF7", borderColor: "#E5DCB9" }}
    >
      {/* Top Right Quick Close 'X' Button */}
      <button
        type="button"
        onClick={() => {
          setShowProcessingPopup(false);
          if (popupResolver) popupResolver(); // 👈 Tells code to proceed
        }}
        className="absolute top-3 right-3 text-stone-400 hover:text-stone-700 text-sm font-bold transition-colors p-1"
      >
        ✕
      </button>

      {/* Status Icon */}
      <div 
        className="w-12 h-12 rounded-full flex justify-center items-center mx-auto mb-3 border text-xl"
        style={{ backgroundColor: "#EBE2CD", borderColor: "#D3C6A2" }}
      >
        🔍
      </div>

      {/* Notification Body Info */}
      <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wide">
        Verify Summary Details
      </h4>
      <p className="text-xs text-stone-600 font-medium mt-1 mb-4 leading-relaxed">
        Ready to process layout metrics. Click dismiss to compile and capture the signature matrix wrapper.
      </p>

      {/* Bottom Dismiss Button - Triggers Next Lines of Code */}
      <button
        type="button"
        onClick={() => {
          setShowProcessingPopup(false);
          if (popupResolver) popupResolver(); // 👈 Tells code to proceed
        }}
        className="w-full py-2.5 text-xs font-bold uppercase tracking-wider text-white rounded-xl transition-all shadow-md active:scale-95 bg-stone-950 hover:bg-stone-900 border border-stone-950"
        style={{ borderColor: "#FFD700" }} 
      >
        Dismiss & Proceed
      </button>
    </div>
  </div>
)}
    </>
  );
}
