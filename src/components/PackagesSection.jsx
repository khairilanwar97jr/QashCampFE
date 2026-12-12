import packageBelantaraImg from "../assets/packageI-optimized.jpg";
import belantaraAds1 from "../assets/belantara_ads1-optimized.jpg";
import belantaraAds2 from "../assets/belantara_ads2-optimized.jpg";
import belantaraAds3 from "../assets/belantara_ads3-optimized.jpg";
import belantaraAds4 from "../assets/belantara_ads4-optimized.jpg";
import awanAds1 from "@/assets/awan_ads1.webp";
import awanAds2 from "@/assets/awan_ads2.webp";
import awanAds3 from "@/assets/awan_ads3.webp";
import awanAds4 from "@/assets/awan_ads4.webp";
import purnamaAds1 from "@/assets/purnama_ads1.webp";
import purnamaAds2 from "@/assets/purnama_ads2.webp";
import purnamaAds3 from "@/assets/purnama_ads3.webp";
import purnamaAds4 from "@/assets/purnama_ads4.webp";
import senjaAds1 from "@/assets/senja_ads1.webp";
import senjaAds2 from "@/assets/senja_ads2.webp";
import senjaAds3 from "@/assets/senja_ads3.webp";
import senjaAds4 from "@/assets/senja_ads4.webp";
import { useEffect, useState } from "react";
import { Card, CardContent } from "./ui/Card";
import { Button } from "./ui/Button";
import { AnimatePresence, motion } from "framer-motion";
import packageAwanImg from "@/assets/package_A_awan.png";
import packagePurnamaImg from "@/assets/package_B_purnama.png";
import packageSenjaImg from "@/assets/package_C_senja.png";
import packageLestariImg from "@/assets/package_D_lestari.png";
import lestariAds1 from "@/assets/lestari_ads1.webp";
import lestariAds2 from "@/assets/lestari_ads2.webp";
import lestariAds3 from "@/assets/lestari_ads3.webp";
import lestariAds4 from "@/assets/lestari_ads4.webp";
import packageEmbunImg from "@/assets/package_E_embun.png";
import embunAds1 from "@/assets/embun_ads1.webp";
import embunAds2 from "@/assets/embun_ads2.webp";
import embunAds3 from "@/assets/embun_ads3.webp";
import embunAds4 from "@/assets/embun_ads4.webp";
import packageAuroraImg from "@/assets/package_F_aurora.png";
import auroraAds1 from "@/assets/aurora_ads1.webp";
import auroraAds2 from "@/assets/aurora_ads2.webp";
import auroraAds3 from "@/assets/aurora_ads3.webp";
import auroraAds4 from "@/assets/aurora_ads4.webp";
import packageRimbayuImg from "@/assets/package_G_rimbayu.png";
import rimbayuAds1 from "@/assets/rimbayu_ads1.webp";
import rimbayuAds2 from "@/assets/rimbayu_ads2.webp";
import rimbayuAds3 from "@/assets/rimbayu_ads3.webp";
import rimbayuAds4 from "@/assets/rimbayu_ads4.webp";
import packageVoucher from "@/assets/voucher.png";
import packageGeloraImg from "@/assets/package_H_gelora.png";
import geloraAds1 from "@/assets/gelora_ads1.webp";
import geloraAds2 from "@/assets/gelora_ads2.webp";
import geloraAds3 from "@/assets/gelora_ads3.webp";
import geloraAds4 from "@/assets/gelora_ads4.webp";
import smallDome1 from "@/assets/smalldome-39-optimized.jpg";
import smallDome2 from "@/assets/smalldome-40-optimized.jpg";
import smallDome3 from "@/assets/smalldome-41-optimized.jpg";
import autoDome1 from "@/assets/autodome-42-optimized.jpg";
import autoDome2 from "@/assets/autodome-43-optimized.jpg";
import autoDome3 from "@/assets/autodome-44-optimized.jpg";
import largeTarp1 from "@/assets/largetarp-45-optimized.jpg";
import largeTarp2 from "@/assets/largetarp-46-optimized.jpg";
import largeTarp3 from "@/assets/largetarp-47-optimized.jpg";

import { useNavigate } from "react-router-dom";

export default function PackageSection() {
  const navigate = useNavigate();
  const [loadingTarget, setLoadingTarget] = useState(null);
  const [packageSlide, setPackageSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("Tent");

  useEffect(() => {
    const sliderImages = [
      packageBelantaraImg, belantaraAds1, belantaraAds2, belantaraAds3, belantaraAds4,
      geloraAds1, geloraAds2, geloraAds3, geloraAds4,
      awanAds1, awanAds2, awanAds3, awanAds4,
      purnamaAds1, purnamaAds2, purnamaAds3, purnamaAds4,
      senjaAds1, senjaAds2, senjaAds3, senjaAds4,
      lestariAds1, lestariAds2, lestariAds3, lestariAds4,
      embunAds1, embunAds2, embunAds3, embunAds4,
      auroraAds1, auroraAds2, auroraAds3, auroraAds4,
      rimbayuAds1, rimbayuAds2, rimbayuAds3, rimbayuAds4,
    ];

    sliderImages.forEach((src) => {
      const image = new Image();
      image.src = src;
      image.decode?.().catch(() => {});
    });

    const slideTimer = window.setInterval(() => {
      setPackageSlide((currentSlide) => currentSlide + 1);
    }, 3000);

    return () => window.clearInterval(slideTimer);
  }, []);

  const getApiPrice = (pkg, fallback) =>
    Number(
      pkg?.packagePrice ??
        pkg?.package_price ??
        pkg?.price ??
        pkg?.package_price_amount ??
        fallback
    );

  const getApiDeposit = (pkg, fallback) =>
    Number(
      pkg?.depositAmount ??
        pkg?.deposit_amount ??
        pkg?.deposit ??
        pkg?.bookingPrice ??
        pkg?.booking_price ??
        fallback
    );

  const items = [
    {
      packageId: 1,
      displayName: "Package Awan",
      name: "Awan",
      img: packageAwanImg,
      images: [packageAwanImg, awanAds1, awanAds2, awanAds3, awanAds4],
      price: "RM70",
      packagePrice: 70,
      depositAmount: 50,
      available: true,
      specs: [
        { label: "Brand", value: "Naturehike Ango" },
        { label: "Size", value: "210 × 210 × 160 cm" },
        { label: "Weight", value: "5.1 kg" },
        { label: "Type", value: "1 Bed Cabin" },
        { label: "Setup", value: "Automatic" }
      ]
    },
    {
      packageId: 2,
      displayName: "Package Purnama",
      name: "Purnama",
      img: packagePurnamaImg,
      images: [packagePurnamaImg, purnamaAds1, purnamaAds2, purnamaAds3, purnamaAds4],
      price: "RM90",
      packagePrice: 90,
      depositAmount: 50,
      available: true,
      specs: [
        { label: "Brand", value: "Naturehike Ango Vinyl" },
        { label: "Size", value: "210 × 210 × 160 cm" },
        { label: "Weight", value: "5.1 kg" },
        { label: "Type", value: "1 Bed Dome" },
        { label: "Setup", value: "Automatic" }
      ]
    },
    {
      packageId: 3,
      displayName: "Package Senja",
      name: "Senja",
      img: packageSenjaImg,
      images: [packageSenjaImg, senjaAds1, senjaAds2, senjaAds3, senjaAds4],
      price: "RM100",
      packagePrice: 100,
      depositAmount: 50,
      available: true,
      specs: [
        { label: "Brand", value: "Blackdog 3-4" },
        { label: "Size", value: "240 × 240 × 160 cm" },
        { label: "Weight", value: "5.03 kg" },
        { label: "Type", value: "Single Layer" },
        { label: "Setup", value: "Automatic" }
      ]
    },
    {
      packageId: 4,
      displayName: "Package Lestari",
      name: "Lestari",
      img: packageLestariImg,
      images: [
        packageLestariImg,
        lestariAds1,
        lestariAds2,
        lestariAds3,
        lestariAds4
      ],
      price: "RM120",
      packagePrice: 120,
      depositAmount: 50,
      available: true,
      specs: [
        { label: "Brand", value: "Vidalido Poon Saan M" },
        { label: "Size", value: "330 × 220 × 185 cm" },
        { label: "Weight", value: "12.0 kg" },
        { label: "Type", value: "2 Room Tunnel" },
        { label: "Setup", value: "Manual Setup" }
      ]
    },
    {
      packageId: 5,
      displayName: "Package Embun",
      name: "Embun",
      img: packageEmbunImg,
      images: [
        packageEmbunImg,
        embunAds1,
        embunAds2,
        embunAds3,
        embunAds4
      ],
      price: "RM140",
      packagePrice: 140,
      depositAmount: 50,
      available: true,
      specs: [
        { label: "Brand", value: "LNT Anchala" },
        { label: "Size", value: "320 × 220 × 175 cm" },
        { label: "Weight", value: "18.0 kg" },
        { label: "Type", value: "Double Wall Tunnel" },
        { label: "Setup", value: "Automatic" }
      ]
    },
    {
      packageId: 6,
      displayName: "Package Aurora",
      name: "Aurora",
      img: packageAuroraImg,
      images: [
        packageAuroraImg,
        auroraAds1,
        auroraAds2,
        auroraAds3,
        auroraAds4
      ],
      price: "RM160",
      packagePrice: 160,
      depositAmount: 50,
      available: true,
      specs: [
        { label: "Brand", value: "Mobi Garden Holiday 10.9" },
        { label: "Size", value: "395 × 270 × 180 cm" },
        { label: "Weight", value: "19.4 kg" },
        { label: "Type", value: "2 Room Cabin" },
        { label: "Setup", value: "Automatic" }
      ]
    },
    {
      packageId: 9,
      displayName: "Package Gelora",
      name: "Gelora",
      img: packageGeloraImg,
      images: [packageGeloraImg, geloraAds1, geloraAds2, geloraAds3, geloraAds4],
      price: "RM200",
      packagePrice: 200,
      depositAmount: 100,
      available: true,
      specs: [
        { label: "Brand", value: "Blackdog Cinema V2" },
        { label: "Size", value: "420 × 310 × 190 cm" },
        { label: "Weight", value: "20.9 kg" },
        { label: "Type", value: "Cinema Tent V2.0 with projector screen" },
        { label: "Setup", value: "Automatic" }
      ]
    },
    {
      packageId: 10,
      displayName: "Package Belantara",
      name: "Belantara",
      img: packageBelantaraImg,
      images: [packageBelantaraImg, belantaraAds1, belantaraAds2, belantaraAds3, belantaraAds4],
      price: "RM200",
      packagePrice: 200,
      depositAmount: 100,
      available: true,
      specs: [
        { label: "Brand", value: "PAYUNG.CAMP Village L+" },
        { label: "Size", value: "360 × 260 × 195 cm" },
        { label: "Weight", value: "19.7 kg" },
        { label: "Type", value: "2 Bedrooms" },
        { label: "Setup", value: "Automatic" },
      ],
    },
    {
      packageId: 7,
      displayName: "Package Rimbayu",
      name: "Rimbayu",
      img: packageRimbayuImg,
      images: [
        packageRimbayuImg,
        rimbayuAds1,
        rimbayuAds2,
        rimbayuAds3,
        rimbayuAds4
      ],
      price: "RM210",
      packagePrice: 210,
      depositAmount: 100,
      available: true,
      specs: [
        { label: "Brand", value: "Naturehike Village 13" },
        { label: "Size", value: "395 × 270 × 183 cm" },
        { label: "Weight", value: "22.0 kg" },
        { label: "Type", value: "2 Bed 1 Living" },
        { label: "Setup", value: "Automatic" }
      ]
    },
    {
      displayName: "Small Dome",
      name: "Small Dome",
      packageId: 11,
      packagePrice: 50,
      category: "Dome",
      price: "RM50",
      addOnPrice: "RM20",
      images: [smallDome1, smallDome2, smallDome3],
      specs: [{ label: "Size", value: "300 × 300 × 210 cm" }],
      available: true,
      imagePosition: "object-[50%_65%]",
    },
    {
      displayName: "Auto Dome",
      name: "Auto Dome",
      packageId: 12,
      packagePrice: 90,
      category: "Dome",
      price: "RM90",
      addOnPrice: "RM50",
      images: [autoDome1, autoDome2, autoDome3],
      specs: [{ label: "Size", value: "310 × 310 × 210 cm" }],
      available: true,
      imagePosition: "object-[50%_65%]",
    },
    {
      displayName: "Large Tarp",
      name: "Large Tarp",
      packageId: 13,
      packagePrice: 40,
      category: "Dome",
      price: "RM40",
      addOnPrice: "RM20",
      images: [largeTarp1, largeTarp2, largeTarp3],
      specs: [{ label: "Size", value: "500 × 400 cm" }],
      available: true,
      imagePosition: "object-[50%_65%]",
    },
    {
      packageId: 8,
      displayName: "Voucher Cookies",
      name: "Voucher",
      img: packageVoucher,
      price: "RM5",
      packagePrice: 5,
      depositAmount: 0,
      available: true,
      specs: [
        { label: "Cookies Voucher", value: "Manees Patisserie" },
      ]
    }
  ];

  const handleSelectPackage = async (type, item) => {
    if (loadingTarget) return;

    
    setLoadingTarget(`${item.packageId}-${type}`);
    let packageDetail = null;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/packages/${item.packageId}`
      );
      if (res.ok) {
        packageDetail = await res.json();
      }
    } catch (err) {
      console.error("Failed to fetch selected package:", err);
    } finally {
      setTimeout(() => {
        const packagePrice = getApiPrice(packageDetail, item.packagePrice);
        const depositAmount = getApiDeposit(packageDetail, item.depositAmount);

        navigate("/booking", {
          state: {
            type: type === "WALK_IN" ? "WALK_IN" : "BOOKING",
            packageName: item.name,
            packageId: packageDetail?.id ?? item.packageId,
            packagePrice,
            depositAmount,
            ...(item.category === "Dome" && { packageImages: item.images }),
          },
        });
        setLoadingTarget(null);
      }, 600);
    }
  };

  return (
<div className="w-full pt-12 pb-24 bg-[#f9f3e3] text-[#2d2a25] font-sans">      {/* SECTION HEADER */}
<div className="max-w-3xl mx-auto text-center mb-8 md:mb-16 px-6">        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold block mb-3">
          Premium Field Gear
        </span>
        <p className="text-sm md:text-base text-neutral-600 mt-4 max-w-xl mx-auto leading-relaxed">
          High-performance premium rental systems configured for rugged weekend explorations and optimal outdoor luxury.
        </p>

        <div className="mt-7 overflow-hidden rounded-xl border-2 border-[#C6A969] bg-[#fffaf0] text-left shadow-[0_8px_24px_rgba(89,126,82,0.12)]">
          <div className="border-b border-[#C6A969] bg-[#597E52] px-4 py-2.5">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white">
              Before you choose
            </p>
          </div>

          <div className="divide-y divide-[#e2cda3] px-4">
            <div className="grid gap-1 py-3.5 sm:grid-cols-[90px_1fr] sm:items-start sm:gap-4">
              <span className="w-fit rounded-md bg-[#dce8d9] px-2 py-1 text-[11px] font-black uppercase tracking-wider text-[#365132]">Booking</span>
              <p className="text-xs font-semibold leading-relaxed text-[#5e5847]">
                Tent only, without add-ons. Cancel at least 2 days before your camping date to receive a refund.
              </p>
            </div>

            <div className="grid gap-1 py-3.5 sm:grid-cols-[90px_1fr] sm:items-start sm:gap-4">
              <span className="w-fit rounded-md bg-[#f3e4bd] px-2 py-1 text-[11px] font-black uppercase tracking-wider text-[#765e24]">Walk In</span>
              <p className="text-xs font-semibold leading-relaxed text-[#5e5847]">
                For a confirmed trip. You can select available add-ons together with your tent. No cancellation or refund.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Package category"
        className="mx-auto mb-8 grid w-72 max-w-full grid-cols-2 gap-1 rounded-full border border-[#e2cda3] bg-[#fffaf0] p-1 shadow-sm"
      >
        {["Tent", "Dome"].map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
            className={`min-h-11 rounded-full px-4 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#365132] ${
              selectedCategory === category
                ? "bg-[#365132] text-white shadow-sm"
                : "text-[#365132] hover:bg-[#dce8d9]"
            }`}
          >
            {category === "Dome" ? "Dome & Shelter" : category}
          </button>
        ))}
      </div>

      {/* PACKAGES GRID CONTAINER */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto px-6 auto-rows-fr">
        {items.filter((item) => (item.category ?? "Tent") === selectedCategory).map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="h-full"
          >
            <motion.div 
              className="h-full"
              whileHover="hover"
            >
              <Card
                className={`rounded-2xl overflow-hidden bg-white border border-neutral-200/60 shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 flex flex-col h-full relative group ${
                  !item.available && item.packageId != null ? "opacity-60 filter grayscale" : ""
                }`}
              >
                
                {/* IMAGE WRAPPER */}
                <div className="w-full h-80 overflow-hidden bg-neutral-100 relative">
                  {item.images ? (
                    <AnimatePresence initial={false}>
                      <motion.img
                        key={`${item.name}-${packageSlide % item.images.length}`}
                        src={item.images[packageSlide % item.images.length]}
                        alt={`${item.name} package view ${(packageSlide % item.images.length) + 1}`}
                        loading="lazy"
                        decoding="async"
                        className={`absolute inset-0 w-full h-full object-cover will-change-transform ${item.imagePosition ?? ""}`}
                        initial={{ x: "18%", opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: "-18%", opacity: 0 }}
                        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                        style={{ backfaceVisibility: "hidden" }}
                      />
                    </AnimatePresence>
                  ) : (
                    <motion.img
                      src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      variants={{
                        hover: { scale: 1.05 }
                      }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  )}
                  
                  {item.depositAmount != null && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="text-[9px] font-mono font-bold tracking-wider uppercase bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md text-neutral-800 shadow-sm border border-black/5">
                        Dep: RM{item.depositAmount}
                      </span>
                    </div>
                  )}
                </div>

                {/* CARD DETAILS */}
                <CardContent className="p-6 flex flex-col justify-between flex-1 bg-white">
                  <div className="text-left">
                    
                    {/* PRICE & NAME LINE */}
                    <div className="flex items-baseline justify-between gap-2 mb-4">
                      <h3 className="text-xl font-black uppercase tracking-tight text-neutral-900">
                        {item.displayName}
                      </h3>
                      <div className="text-right shrink-0">
                        <span className="text-xl font-black tracking-tight text-neutral-900">{item.price}</span>
                        {item.addOnPrice && (
                          <span className="mt-1 block text-xs font-semibold text-neutral-700">
                            {item.addOnPrice} with tent
                          </span>
                        )}
                      </div>
                    </div>

                    {/* ITEM SPECIFICATIONS LIST */}
                    {item.specs?.length > 0 && <div className="space-y-1.5 mb-6 border-t border-neutral-100 pt-3 overflow-hidden">
                      {item.specs.map((spec, idx) => (
                        <motion.div 
                          key={idx} 
                          className="flex items-center text-xs text-neutral-600 font-mono"
                          variants={{
                            hover: { x: 4 }
                          }}
                          transition={{ duration: 0.3, ease: "easeInOut", delay: idx * 0.02 }}
                        >
                          <span className="w-16 shrink-0 text-neutral-400 capitalize">{spec.label}</span>
                          <span className="mr-2 text-neutral-400">-</span>
                          <span className="text-neutral-800 font-medium truncate">{spec.value}</span>
                        </motion.div>
                      ))}
                    </div>}

                  </div>

                  {/* CALL TO ACTIONS AREA */}
                  <div className="mt-auto pt-4 border-t border-neutral-100">
                    {item.available ? (
                      <div className="flex gap-3">
                        
                        {/* WALK IN BUTTON */}
                        <Button
                          disabled={!!loadingTarget}
                          className={`${item.category === "Dome" ? "w-full" : "w-1/2"} bg-neutral-100 hover:bg-[#FFC107] text-[#111111] font-bold text-xs uppercase tracking-wider py-5 rounded-xl transition-all duration-300 shadow-sm border border-neutral-200/50 flex items-center justify-center gap-2`}
                          onClick={() => handleSelectPackage("WALK_IN", item)}
                        >
                          {loadingTarget === `${item.packageId}-WALK_IN` ? (
                            <svg className="animate-spin h-4 w-4 text-[#111111]" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                          ) : (
                            "Walk In"
                          )}
                        </Button>

                        {/* BOOKING BUTTON */}
                        {item.category !== "Dome" && (
                        <Button
                          disabled={!!loadingTarget}
                          className="w-1/2 bg-[#111111] hover:bg-[#FFC107] text-white hover:text-[#111111] font-bold text-xs uppercase tracking-wider py-5 rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2"
                          onClick={() => handleSelectPackage("BOOKING", item)}
                        >
                          {loadingTarget === `${item.packageId}-BOOKING` ? (
                            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                          ) : (
                            "Booking"
                          )}
                        </Button>

                        )}
                      </div>
                    ) : (
                      <Button disabled className="w-full bg-neutral-100 text-neutral-400 font-bold text-xs uppercase tracking-widest py-5 rounded-xl cursor-not-allowed shadow-none border border-neutral-200/50">
                        Booking unavailable
                      </Button>
                    )}
                  </div>

                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
