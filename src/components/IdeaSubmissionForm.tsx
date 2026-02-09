import React, { useState } from "react";
import { Button } from "./ui/button";
import { X, ArrowLeft } from "lucide-react";
// @ts-ignore - importing static asset (PDF) as URL string
import PupaCataloguePdf from "../PUPA Product Catalogue.pdf";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzeAF7AdTHhCLt-oX5qSTzjMme6EUqv7UPWKy5eUsSaZZ4YjRww9yexiVAjr97dkMC3qQ/exec";

interface IdeaData {
  option: "A" | "B";
  // Option A fields
  problemStatement?: string;
  ideaProduct?: string;
  targetCustomer?: string;
  materialsRequired?: string;
  buildingTime?: string;
  productType?: string;
  // Option B fields
  productName?: string;
  productNumber?: string;
  whyThisProduct?: string;
}

interface IdeaSubmissionFormProps {
  onClose: () => void;
  onSubmit: (data: IdeaData) => void;
  teamName: string;
  teamLeadName: string;
  phoneNumber: string;
  email: string;
  existingIdea?: IdeaData;
}

export function IdeaSubmissionForm({
  onClose,
  onSubmit,
  teamName,
  teamLeadName,
  phoneNumber,
  email,
  existingIdea,
}: IdeaSubmissionFormProps) {
  const [step, setStep] = useState<"option" | "form">("option");
  const [selectedOption, setSelectedOption] = useState<"A" | "B" | null>(existingIdea?.option || null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Option A state
  const [problemStatement, setProblemStatement] = useState(existingIdea?.problemStatement || "");
  const [ideaProduct, setIdeaProduct] = useState(existingIdea?.ideaProduct || "");
  const [targetCustomer, setTargetCustomer] = useState(existingIdea?.targetCustomer || "");
  const [materialsRequired, setMaterialsRequired] = useState(existingIdea?.materialsRequired || "");
  const [buildingTime, setBuildingTime] = useState(existingIdea?.buildingTime || "");
  const [productType, setProductType] = useState(existingIdea?.productType || "");

  // Option B state
  const [productName, setProductName] = useState(existingIdea?.productName || "");
  const [productNumber, setProductNumber] = useState(existingIdea?.productNumber || "");
  const [whyThisProduct, setWhyThisProduct] = useState(existingIdea?.whyThisProduct || "");
  const [ppcCode, setPpcCode] = useState("");
  const [fetchedProduct, setFetchedProduct] = useState<{name: string; category: string; code: string} | null>(null);
  const [codeError, setCodeError] = useState("");

  // PPC Catalogue Data
  const ppcCatalogue: Record<string, {name: string; category: string}> = {
    "PPC 01": {name: "Water Level Indicator + Overflow Alarm (Plug C Play)", category: "Physical Tech"},
    "PPC 02": {name: "Digital school bell with time table", category: "Physical Tech"},
    "PPC 03": {name: "Solar Portable Socket", category: "Physical Tech"},
    "PPC 04": {name: "QR-based pet ID tag system — Missing pet identification and recovery", category: "Physical Tech"},
    "PPC 05": {name: "Smart electrical plug with overload protection", category: "Physical Tech"},
    "PPC 06": {name: "LPG Gas Leak Detector for Home Kitchens", category: "Physical Tech"},
    "PPC 07": {name: "Smart Power Strip with Auto Cut-Off", category: "Physical Tech"},
    "PPC 08": {name: "ESP32-Based Temperature & Humidity Logger", category: "Physical Tech"},
    "PPC 09": {name: "Digital Timer Switch for Pumps & Motors", category: "Physical Tech"},
    "PPC 10": {name: "Emergency Power Failure Alarm (Homes / Shops)", category: "Physical Tech"},
    "PPC 11": {name: "Solar Mobile Charging Station (Small Scale)", category: "Physical Tech"},
    "PPC 12": {name: "Smart Doorbell with Mobile Notification", category: "Physical Tech"},
    "PPC 13": {name: "Relay Testing Kit for Labs & Workshops", category: "Physical Tech"},
    "PPC 14": {name: "AC to DC Eliminator (0–12 Volts)", category: "Physical Tech"},
    "PPC 15": {name: "IoT based smart fish feeding device for an aquarium", category: "Physical Tech"},
    "PPC 16": {name: "Automatic washroom light (presence-based)", category: "Physical Tech"},
    "PPC 17": {name: "Pomodoro Clock", category: "Physical Tech"},
    "PPC 18": {name: "LED Book Reader", category: "Physical Tech"},
    "PPC 19": {name: "3D printed Audio Amplifier", category: "Physical Tech"},
    "PPC 20": {name: "LED Projecting Device", category: "Physical Tech"},
    "PPC 21": {name: "Automatic Water Tap Controller (Anti-Wastage)", category: "Physical Tech"},
    "PPC 22": {name: "Smart Dustbin Lid (IR-based)", category: "Physical Tech"},
    "PPC 23": {name: "Motion-Sensing Night Lamp", category: "Physical Tech"},
    "PPC 24": {name: "Gas Stove Auto Shut-Off Add-On", category: "Physical Tech"},
    "PPC 25": {name: "Anti-Sleep Alarm for Drivers (Basic Wearable)", category: "Physical Tech"},
    "PPC 26": {name: "Human-Powered USB Charger", category: "Physical Tech"},
    "PPC 27": {name: "Portable Solar Lantern (Rural Focus)", category: "Physical Tech"},
    "PPC 28": {name: "Smart Irrigation Timer (No Internet)", category: "Physical Tech"},
    "PPC 29": {name: "Low-Cost Compost Moisture Monitor", category: "Physical Tech"},
    "PPC 30": {name: "Inverter battery time remaining based on real-time load", category: "Physical Tech"},
    "PPC 31": {name: "Exam Hall Silent Countdown Timer", category: "Physical Tech"},
    "PPC 32": {name: "Smart Notice Board (Mobile Upload → Display)", category: "Physical Tech"},
    "PPC 33": {name: "Baby Bottle Warmer Sleeve", category: "Physical Non-Tech"},
    "PPC 34": {name: "Bamboo Speaker (Passive)", category: "Physical Non-Tech"},
    "PPC 35": {name: "Bamboo Water Bottle", category: "Physical Non-Tech"},
    "PPC 36": {name: "Bath Hooks", category: "Physical Non-Tech"},
    "PPC 37": {name: "Bean Bag", category: "Physical Non-Tech"},
    "PPC 38": {name: "Kitchen Apron", category: "Physical Non-Tech"},
    "PPC 39": {name: "Fridge Organizer Trays", category: "Physical Non-Tech"},
    "PPC 40": {name: "Painting Foam Tools", category: "Physical Non-Tech"},
    "PPC 41": {name: "Phone Charging Holder", category: "Physical Non-Tech"},
    "PPC 42": {name: "Pill Cutter", category: "Physical Non-Tech"},
    "PPC 43": {name: "Tender Coconut Opener", category: "Physical Non-Tech"},
    "PPC 44": {name: "Timer Switch", category: "Physical Non-Tech"},
    "PPC 45": {name: "Wall Clock — custom picture background", category: "Physical Non-Tech"},
    "PPC 46": {name: "Wood Coasters for dining table", category: "Physical Non-Tech"},
    "PPC 47": {name: "Wooden Toys", category: "Physical Non-Tech"},
    "PPC 48": {name: "Cabinet/Door Alarm", category: "Physical Tech"},
    "PPC 49": {name: "Motion sensor cabinet/night light (USB charging)", category: "Physical Tech"},
    "PPC 50": {name: "Baby cry monitor — sound sensor enabled", category: "Physical Tech"},
    "PPC 51": {name: "Light sensors — auto power on/off by ambient light", category: "Physical Tech"},
    "PPC 52": {name: "Bamboo Toothbrush Stand", category: "Physical Non-Tech"},
    "PPC 53": {name: "Wooden Mobile Stand (Desk + Bed)", category: "Physical Non-Tech"},
    "PPC 54": {name: "Wooden Cutlery Holder", category: "Physical Non-Tech"},
    "PPC 55": {name: "Bamboo Laptop Cooling Stand", category: "Physical Non-Tech"},
    "PPC 56": {name: "Wooden Key Holder (Wall Mounted)", category: "Physical Non-Tech"},
    "PPC 57": {name: "Bamboo Soap Dish", category: "Physical Non-Tech"},
    "PPC 58": {name: "Wooden Tissue Box Holder", category: "Physical Non-Tech"},
    "PPC 59": {name: "Bamboo Desk Organizer", category: "Physical Non-Tech"},
    "PPC 60": {name: "Wooden Book Ends", category: "Physical Non-Tech"},
    "PPC 61": {name: "Foldable Foot Stool (Wood)", category: "Physical Non-Tech"},
    "PPC 62": {name: "Under-Sink Storage Rack", category: "Physical Non-Tech"},
    "PPC 63": {name: "Door Stopper (Wood / Rubber Hybrid)", category: "Physical Non-Tech"},
    "PPC 64": {name: "Cable Organizer Box (Wooden)", category: "Physical Non-Tech"},
    "PPC 65": {name: "Remote Control Holder", category: "Physical Non-Tech"},
    "PPC 66": {name: "Laptop Sleeve (Fabric + Foam)", category: "Physical Non-Tech"},
    "PPC 67": {name: "Reusable Grocery Bag (Cloth)", category: "Physical Non-Tech"},
    "PPC 68": {name: "Iron Board Heat-Resistant Mat", category: "Physical Non-Tech"},
    "PPC 69": {name: "Wooden Chopping Board (Small/Medium)", category: "Physical Non-Tech"},
    "PPC 70": {name: "Spice Jar Stand (Wood / Bamboo)", category: "Physical Non-Tech"},
    "PPC 71": {name: "Cup & Mug Drying Stand", category: "Physical Non-Tech"},
    "PPC 72": {name: "Oil Bottle Drip Catcher Ring", category: "Physical Non-Tech"},
    "PPC 73": {name: "Hot Vessel Stand / Trivet (Wooden)", category: "Physical Non-Tech"},
    "PPC 74": {name: "Laptop Webcam Privacy Slider", category: "Physical Non-Tech"},
    "PPC 75": {name: "Bedside Phone Holder (Clip Type)", category: "Physical Non-Tech"},
    "PPC 76": {name: "Book Reading Stand (Adjustable)", category: "Physical Non-Tech"},
    "PPC 77": {name: "Cable Winder (Leather / Rubber)", category: "Physical Non-Tech"},
    "PPC 78": {name: "Yoga Mat Carry Strap", category: "Physical Non-Tech"},
    "PPC 79": {name: "Plant Pot Stand (Indoor)", category: "Physical Non-Tech"},
    "PPC 80": {name: "Seed Starter Tray (Reusable)", category: "Physical Non-Tech"},
    "PPC 81": {name: "Custom Name Desk Plate (Wood)", category: "Physical Non-Tech"},
    "PPC 82": {name: "Pen Stand with Phone Slot", category: "Physical Non-Tech"},
    "PPC 83": {name: "Calendar Block (Wooden)", category: "Physical Non-Tech"},
    "PPC 84": {name: "Desk Clock (Minimal)", category: "Physical Non-Tech"},
    "PPC 85": {name: "Photo Frame (Rustic Finish)", category: "Physical Non-Tech"},
    "PPC 86": {name: "Bookmark Set (Wood / Leather)", category: "Physical Non-Tech"},
    "PPC 87": {name: "Eco-Friendly Gift Hamper Box", category: "Physical Non-Tech"},
  };

  const handleFetchProduct = () => {
    const code = ppcCode.toUpperCase().trim();
    if (ppcCatalogue[code]) {
      setFetchedProduct({
        name: ppcCatalogue[code].name,
        category: ppcCatalogue[code].category,
        code: code
      });
      setCodeError("");
    } else {
      setCodeError("Invalid PPC Code. Please check the catalogue and try again.");
      setFetchedProduct(null);
    }
  };

  const handleConfirmProduct = () => {
    if (fetchedProduct) {
      setProductName(fetchedProduct.name);
      setProductNumber(fetchedProduct.code);
    }
  };

  const handleOptionSelect = (option: "A" | "B") => {
    setSelectedOption(option);
    setStep("form");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedOption || isSubmitting) return;

    const basePayload = {
      teamName,
      teamLeadName,
      phoneNumber,
      email,
      option: selectedOption,
    };

    let payload: any;
    let submittedIdea: IdeaData;

    if (selectedOption === "A") {
      payload = {
        ...basePayload,
        problemStatement: problemStatement.trim(),
        ideaProduct: ideaProduct.trim(),
        targetCustomer: targetCustomer.trim(),
        materialsRequired: materialsRequired.trim(),
        buildingTime: buildingTime.trim(),
        productType: productType.trim(),
      };

      submittedIdea = {
        option: "A",
        problemStatement,
        ideaProduct,
        targetCustomer,
        materialsRequired,
        buildingTime,
        productType,
      };
    } else {
      payload = {
        ...basePayload,
        productName: productName.trim(),
        productNumber: productNumber.trim(),
        whyThisProduct: whyThisProduct.trim(),
      };

      submittedIdea = {
        option: "B",
        productName,
        productNumber,
        whyThisProduct,
      };
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        headers: {
          // Use text/plain to avoid CORS preflight issues with Apps Script
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      let data: any;
      try {
        data = await response.json();
      } catch (err) {
        console.error("Failed to parse Apps Script response as JSON", err);
        throw new Error("Invalid response from server");
      }

      if (data.success) {
        alert("Your idea has been submitted successfully!");
        onSubmit(submittedIdea);

        // Reset form state after successful submission
        setProblemStatement("");
        setIdeaProduct("");
        setTargetCustomer("");
        setMaterialsRequired("");
        setBuildingTime("");
        setProductType("");
        setProductName("");
        setProductNumber("");
        setWhyThisProduct("");
        setPpcCode("");
        setFetchedProduct(null);
        setCodeError("");
        setSelectedOption(null);
        setStep("option");
      } else {
        if (data.status === "duplicate") {
          alert(
            data.message ||
              "A submission from this team or email already exists."
          );
        } else {
          alert(data.message || "Submission failed. Please try again.");
        }
      }
    } catch (error) {
      alert("There was an error submitting the form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto scrollbar-hide">
        <style jsx>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
        
        <button
          onClick={onClose}
          className="sticky top-0 right-0 ml-auto z-50 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors shadow-lg mb-2"
        >
          <X className="size-5 text-black" />
        </button>

        <div className="relative bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
          {step === "option" ? (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-white text-3xl font-bold mb-2">Submit Your Idea</h2>
                <p className="text-white/60">Choose how you want to proceed</p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => handleOptionSelect("A")}
                  className="w-full bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl p-6 text-left transition-all group"
                >
                  <h3 className="text-white text-xl font-semibold mb-2">Option A: Your Own Idea</h3>
                  <p className="text-white/60 text-sm">
                    Confident on your Idea-Product? You know everything about your product and ready to build it.
                  </p>
                </button>

                <button
                  onClick={() => handleOptionSelect("B")}
                  className="w-full bg-white/5 hover:bg-white/10 border border-white/20 rounded-2xl p-6 text-left transition-all group"
                >
                  <h3 className="text-white text-xl font-semibold mb-2">Option B: PUPA Product Catalogue</h3>
                  <p className="text-white/60 text-sm">
                    Choose a product from PPC where team MakeinBVB will guide you in the building phase.
                  </p>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <button
                  type="button"
                  onClick={() => setStep("option")}
                  className="flex items-center gap-2 text-white/60 text-sm hover:text-white transition-colors mb-4"
                >
                  <ArrowLeft className="size-4" />
                  Change option
                </button>
                <h2 className="text-white text-2xl font-bold mb-2">
                  {selectedOption === "A" ? "Your Own Idea" : "PUPA Product Catalogue"}
                </h2>
                {selectedOption === "B" && (
                  <div className="flex justify-end mb-2">
                    <a
                      href={PupaCataloguePdf}
                      download
                      className="text-xs font-medium text-white hover:text-white underline underline-offset-2"
                    >
                      Download PUPA Product Catalogue (PDF)
                    </a>
                  </div>
                )}
              </div>

              {selectedOption === "A" ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-white text-sm font-medium block mb-2">
                      Problem Statement (if any)
                    </label>
                    <textarea
                      value={problemStatement}
                      onChange={(e) => setProblemStatement(e.target.value)}
                      placeholder="Describe the problem your product solves"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 min-h-20 resize-none"
                      rows={3}
                    />
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium block mb-2">
                      Idea - Product *
                    </label>
                    <textarea
                      value={ideaProduct}
                      onChange={(e) => setIdeaProduct(e.target.value)}
                      placeholder="Describe your product idea"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 min-h-20 resize-none"
                      rows={3}
                      required
                    />
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium block mb-2">
                      Target Customer *
                    </label>
                    <input
                      type="text"
                      value={targetCustomer}
                      onChange={(e) => setTargetCustomer(e.target.value)}
                      placeholder="Who will use this product?"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium block mb-2">
                      Materials Required *
                    </label>
                    <textarea
                      value={materialsRequired}
                      onChange={(e) => setMaterialsRequired(e.target.value)}
                      placeholder="List materials needed to build"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 min-h-16 resize-none"
                      rows={2}
                      required
                    />
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium block mb-2">
                      Building Time Needed *
                    </label>
                    <input
                      type="text"
                      value={buildingTime}
                      onChange={(e) => setBuildingTime(e.target.value)}
                      placeholder="e.g., 2 weeks, 1 month"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium block mb-2">
                      Product Type *
                    </label>
                    <select
                      value={productType}
                      onChange={(e) => setProductType(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 appearance-none cursor-pointer transition-all hover:bg-white/15"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23ffffff' stroke-opacity='0.6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 1rem center'
                      }}
                      required
                    >
                      <option value="" className="bg-gray-900 text-white">Select product type</option>
                      <option value="Physical Tech" className="bg-gray-900 text-white">Physical Tech</option>
                      <option value="Physical Non-Tech" className="bg-gray-900 text-white">Physical Non-Tech</option>
                      <option value="Software/Website" className="bg-gray-900 text-white">Software/Website</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {!fetchedProduct ? (
                    /* PPC Code Entry */
                    <div className="space-y-4">
                      <div>
                        <label className="text-white text-sm font-medium block mb-2">
                          PUPA Product Code *
                        </label>
                        <input
                          type="text"
                          value={ppcCode}
                          onChange={(e) => setPpcCode(e.target.value.toUpperCase())}
                          placeholder="Enter code like PPC 01"
                          className={`w-full px-4 py-3 rounded-xl bg-white/10 border ${codeError ? 'border-red-400' : 'border-white/20'} text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400`}
                        />
                        <p className="text-white/40 text-xs mt-1">Code is printed above each product in catalogue</p>
                        {codeError && (
                          <div className="flex items-center gap-2 mt-2 text-red-400 text-sm">
                            <svg className="size-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                            </svg>
                            {codeError}
                          </div>
                        )}
                      </div>

                      <Button
                        type="button"
                        onClick={handleFetchProduct}
                        disabled={!ppcCode.trim()}
                        className="w-full bg-gradient-to-r from-indigo-400 to-purple-400 text-white hover:from-indigo-500 hover:to-purple-500 rounded-xl py-4 text-base font-semibold shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        Fetch Product Details
                      </Button>
                    </div>
                  ) : !productName ? (
                    /* Product Preview Card - Before Confirmation */
                    <div className="space-y-4">
                      <div className="relative bg-gradient-to-br from-white/10 via-white/5 to-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="bg-gradient-to-r from-indigo-400 to-purple-400 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1.5 shadow-lg shadow-indigo-500/30">
                            <svg className="size-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                            </svg>
                            Product Found
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <label className="text-white/60 text-xs font-medium block mb-1">Product Name</label>
                            <p className="text-white font-medium">{fetchedProduct.name}</p>
                          </div>

                          <div>
                            <label className="text-white/60 text-xs font-medium block mb-1">Category</label>
                            <p className="text-white font-medium">{fetchedProduct.category}</p>
                          </div>

                          <div>
                            <label className="text-white/60 text-xs font-medium block mb-1">Catalogue Source</label>
                            <p className="text-white font-medium">PUPA</p>
                          </div>

                          <div>
                            <label className="text-white/60 text-xs font-medium block mb-1">PPC Code</label>
                            <p className="text-white font-bold text-lg">{fetchedProduct.code}</p>
                          </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                          <Button
                            type="button"
                            onClick={handleConfirmProduct}
                            className="flex-1 bg-gradient-to-r from-indigo-400 to-purple-400 text-white hover:from-indigo-500 hover:to-purple-500 rounded-xl py-3 font-semibold shadow-lg shadow-indigo-500/20 transition-all"
                          >
                            Confirm & Continue
                          </Button>
                          <Button
                            type="button"
                            onClick={() => {
                              setFetchedProduct(null);
                              setPpcCode("");
                              setCodeError("");
                            }}
                            className="flex-1 bg-white/10 border border-white/20 text-white hover:bg-white/20 rounded-xl py-3 font-semibold transition-all"
                          >
                            Edit Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* After Confirmation - Show "Why This Product?" */
                    <div className="space-y-4">
                      <div className="relative bg-gradient-to-br from-white/10 via-white/5 to-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 shadow-xl">
                        <div className="flex items-center justify-between mb-3">
                          <div className="bg-gradient-to-r from-indigo-400 to-purple-400 text-white px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg shadow-indigo-500/30">
                            <svg className="size-3.5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                            </svg>
                            Confirmed
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setProductName("");
                              setProductNumber("");
                            }}
                            className="text-white/60 hover:text-white text-xs underline transition-colors"
                          >
                            Change Product
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <label className="text-white/50 text-xs block mb-0.5">PPC Code</label>
                            <p className="text-white font-semibold">{productNumber}</p>
                          </div>
                          <div>
                            <label className="text-white/50 text-xs block mb-0.5">Category</label>
                            <p className="text-white font-medium text-xs">{fetchedProduct.category}</p>
                          </div>
                          <div className="col-span-2">
                            <label className="text-white/50 text-xs block mb-0.5">Product Name</label>
                            <p className="text-white font-medium text-sm">{productName}</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="text-white text-sm font-medium block mb-2">
                          Why This Product from Catalogue? *
                        </label>
                        <textarea
                          value={whyThisProduct}
                          onChange={(e) => setWhyThisProduct(e.target.value)}
                          placeholder="Explain why you chose this product"
                          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 min-h-24 resize-none"
                          rows={4}
                          required
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-white/10 text-white hover:bg-white/20 rounded-xl py-6 text-lg font-semibold border-0"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={
                    isSubmitting ||
                    (selectedOption === "B" && (!productName || !whyThisProduct.trim()))
                  }
                  className="flex-1 bg-gradient-to-r from-indigo-400 to-purple-400 text-white hover:from-indigo-500 hover:to-purple-500 rounded-xl py-6 text-lg font-semibold shadow-lg shadow-indigo-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting && (
                    <svg
                      className="mr-2 h-5 w-5 animate-spin text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      ></path>
                    </svg>
                  )}
                  {isSubmitting
                    ? "Submitting..."
                    : existingIdea
                    ? "Update Idea"
                    : "Submit Idea"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}