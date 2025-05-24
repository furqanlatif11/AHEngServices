export type Product = {
  serial: string;
  name: string;
  description: string;
  industry: string;
  deliveryStatus: string[];
  imageUrl: string;
  brand: string;
  internationalDevlivery?: string;
  warranty?: string;
};

export const products: Product[] = [
  {
    serial: "PTY-01",
    name: "Pressure Transmitter",
    description:
      "Series: EJA 430.\nRange: As Per Requirements.\nAccuracy: ±0.075% of URL.\nOutput: 4-20 mA.\nProtocol: HART / BRAIN. \nCondition: New / New Surplus / Refub / Used.",
    industry: "Multiple",
    deliveryStatus: ["In Stock"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "Yokogawa / Options Available",
    internationalDevlivery: "Available",
    warranty: "1 Season",
  },
  {
    serial: "PTY-02",
    name: "Pressure Transmitter",
    description:
      "Series: EJA 530.\nVariant: 530A, 530E.\nRange: As Per Requirements.\nCapsule: Low/ Medium/ High.\nSupply: 24 VDC.\nOutput: 4-20 mA.\nConnection: ½”.\nProtocol: HART/Brain.",
    industry: "Multiple",
    deliveryStatus: ["In Stock"],
    imageUrl: "/assets/images/PTY-02.jpg",
    brand: "YOKOGAWA",
  },
  {
    serial: "PTY-03",
    name: "Differential Pressure Transmitter",
    description:
      "Type: Flange Mounted.\n Series: EJA 210.\nVariant: 210A, 210E.\nRange: As Per Requirements.\nCapsule: Low/ Medium/ High.\nSupply: 24VDC.\nOutput: 4-20 mA.\nProtocol: HART/Brain.",
    industry: "Multiple",
    deliveryStatus: ["In Stock"],
    imageUrl: "/assets/images/PTY-03.png",
    brand: "YOKOGAWA",
  },
  {
    serial: "DPTY-04",
    name: "Differential Pressure Transmitter",
    description:
      "Series: EJA 110.\nVariant: 110A, 110E.\nRange: As Per Requirements.\nType: H / M / L.\nSupply: 24VDC.\nOutput: 4-20 mA.\nAdd ons: Manifold with Display & Calibration Key.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/DPTY-04.webp",
    brand: "YOKOGAWA",
  },
  {
    serial: "DPLTY-05",
    name: "Differential Pressure Level Transmitter",
    description:
      "Series: EJA 118.\nVariant: 118E.\nRange: As Per Requirements.\nType: Remote Seal.\nSupply: 24 VDC.\nOutput: 4-20 mA.\nAdd ons: Flange Mounted.\nRemote Seal Diaphragm (2Nos).\nDia: 97mm.\nCapillary Length (2x): 5 Mtr.\nPS : 4Mpa.\nFlange PCD: 153mm.\nHole Dia: 20mm x 4Nos.",
    industry: "Multiple",
    deliveryStatus: ["Limited Stock"],
    imageUrl: "/assets/images/DPLTY-05.webp",
    brand: "YOKOGAWA",
  },
  {
    serial: "TTY-06",
    name: "Temperature Transmitter",
    description:
      "Series: YTA70.\nRange: As Per Requirements.\nSupply: 24 VDC.\nOutput: 4-20 mA.\nInput: Universal.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/TTY-06.webp",
    brand: "YOKOGAWA",
  },
  {
    serial: "TTY-07",
    name: "Temperature Transmitter",
    description:
      "Series: YTA 320.\nRange: As Per Requirements.\nSupply: 24VDC.\nOutput: 4-20 mA.\nAdd ons: PC Calibrated.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/TTY-07.webp",
    brand: "YOKOGAWA",
  },
  {
    serial: "TTR-08",
    name: "Temperature Transmitter",
    description:
      "Series: 248.\nRange: As Per Requirements.\nStem Length: As Per Requirements.\nSupply: 24VDC.\nOutput: 4-20 mA.\nInput: Universal.\nAdd ons: RTD PT-100.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/TTR-08.webp",
    brand: "ROSEMOUNT",
  },
  {
    serial: "VTW-09",
    name: "Vacuum Transmitter",
    description:
      "Range: As Per Requirements.\nType: Pencil\nSupply: 24VDC.\nOutput: 4-20 mA.\nConnection: ½”.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "WIKA",
  },
  {
    serial: "PRH-10",
    name: "Pressure Transmitter",
    description:
      "Series: STG74L.\nRange: As Per Requirements.\nPressure: 30Kg.\nSupply: 24VDC.\nInput: 4-20 mA.\nAdd ons: Complete Accessories.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "HONEYWELL",
  },
  {
    serial: "DEPTH-11",
    name: "Differential Pressure Transmitter",
    description:
      "Series: ST 7000.\nRange: As Per Requirements.\nSupply: 24VDC.\nInput: 4-20 mA.\nDN: 80.\nPCD: 160.\nAdd ons: Diaphragm Seal Flange.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "HONEYWELL",
  },
  {
    serial: "PTH-12",
    name: "Pressure Transmitter",
    description:
      "Range: As Per Requirements.\nSupply: 24VDC.\nOutput: 4-20 mA.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "HONEYWELL",
  },
  {
    serial: "DEPTH-13",
    name: "Differential Pressure Transmitter",
    description:
      "Series: STD720.\nRange: As Per Requirements.\nSupply: 11 - 42 VDC.\nOutput: 4-20 mA.\nMaximum Working Pressure: 4500 PSI.\nDiaphragm: S.S.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "HONEYWELL",
  },
  {
    serial: "PGW-14",
    name: "Pressure Gauge",
    description:
      "Range: As Per Requirements.\nDial Size: As Per Requirements.\nConnection: 1/2” Npt.\nAdd ons: Glycerine Filled.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/PGW-14.webp",
    brand: "WIKA",
  },
  {
    serial: "TGW-15",
    name: "Temperature Gauge",
    description:
      "Range: As Per Requirements.\nDial Size: As Per Requirements.\nConnection: 1/2” NPT Back/ Bottom/ Every Angle.\nStem Length: As Per Requirements.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/TGW-15.webp",
    brand: "WIKA",
  },
  {
    serial: "TGW-16",
    name: "Temperature Gauge",
    description:
      "Range: As Per Requirements.\nDial Size: As Per Requirements.\nConnection: 1/2” NPT Back.\nStem Length: As Per Requirements.\nAdd ons: Ever Angle.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "WIKA",
  },
  {
    serial: "TGW-17",
    name: "Compound Gauge",
    description:
      "Range: As Per Requirements.\nDial Size: As Per Requirements.\nConnection: 1/2” NPT Male.\nAdd ons: Glycerine Filled.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "WIKA",
  },
  {
    serial: "SSC GW-18",
    name: "Stainless Steel Compound Gauge",
    description:
      "Range: As Per Requirements.\nDial Size: As Per Requirements.\nConnection: 1/2” NPT Male.\nConnection Location: Back.\nBody Material: 304 Stainless Steel.\nInternals: 304 Stainless Steel.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "WIKA",
  },
  {
    serial: "SSCGW-19",
    name: "Compound Gauge",
    description:
      "Range: As Per Requirements.\nDial Size: As Per Requirements.\nConnection: 1/2” NPT Male Back.\nBody Material: 304 Stainless Steel.\nInternals: 304 Stainless Steel.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/SSCGW-19.webp",
    brand: "WIKA",
  },
  {
    serial: "VPGW-20",
    name: "Vacuum Pressure Gauge",
    description:
      "Range: As Per Requirements.\nDial Size: As Per Requirements.\nConnection: 1/2” NPT Male.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/VPGW-20.webp",
    brand: "WIKA",
  },
  {
    serial: "SVC-21",
    name: "Solenoid Valve",
    description:
      "Series: 2w-250-25.\nPipe Size: As Per Requirements.\nOperating Pressure: As Per Requirements.\nSupply: 220VAC.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "CHINA",
  },
  {
    serial: "IPPY-22",
    name: "I/P Positioner",
    description:
      "Series: HPP4000/ YT-3400.\nInput: 4-20mA.\nOutput Characteristics: Linear.\nDigital Communication: HART Explosion Proof.\nDisplay: LED.\nAir Supply: As Per Requirements.\nAdd ons: Rotative Globe Control Valves.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "YOKOGAWA",
  },
  {
    serial: "SSNVP-23",
    name: "SS Needle Valve",
    description: "Size: As Per Requirements.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "PARKER",
  },
  {
    serial: "PRCV-VFS-24",
    name: "Pressure Reducing Control Valve",
    description:
      "Series: PMW-D3.\nSize: As Per Requirements.\nType: cage guided globe valve.\nClass: 1500.\nMedia: steam.\nInlet Pressure: As Per Requirements.\nFlow: As Per Requirements.\nAdd ons: Digital Positioner.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/Transmitters.png",
    brand: "Valtek FlowServe",
  },
  {
    serial: "SSBVK-25",
    name: "SS 304 Ball Valve",
    description: "Size: As Per Requirements.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/SSBV.webp",
    brand: "KITZ / As Per Requirements",
  },
  {
    serial: "BVY-26",
    name: "Butterfly Valve",
    description:
      "Series: YT-1000R.\nSize: As Per Requirements.\nSeat: SS. Add ons: Actuator & E/p Positioner.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/SSBV (2).webp",
    brand: "Positioner: YTC / As Per Requirements",
  },
  {
    serial: "BVY-27",
    name: "Butterfly Valve",
    description:
      "Series: YT-1000L.\nSize: As Per Requirements.\nSeat: SS. Add ons: Actuator & E/p Positioner.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/SSBV (2).webp",
    brand: "Positioner: YTC",
  },
  {
    serial: "CVY-28",
          name: "Auto Control Valve",
          description:
            "Add ons: E/P Positioner.\nPositioner Model: YT-1000L.\nLine Size: As Per Requirements. \nPositioner Type: Linear.\nPositioner Supply: 24VDC.\nPositioner Output: 4-20 mA.\nPositioner Make: YTC.",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/ACVFS.webp",
          brand: "Flowserve",
  
  
  },  
  {
    serial: "ACVM-29",
          name: " Auto Control Valve",
          description:
            "Size: customized.\nType: Globe.\n Class: 150.\n Class: 150 Body Material: MS\nTrim Material: SS.\nInput Signal: 4-20mA.Add ons: E/P Positioner & All Accessories.",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/ACV.webp",
          brand: "MOTOYAMA",
  
  
  }, 
  {
    serial: "LUVYT-30",
          name: "  Lock Up Valve ",
          description:
            "Series: YT-400.\nType: Double Acting Air.\nConnection: 1/4 NPT.\nSignal Pressure: Customized.\nSet Pressure: customized.",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/LCUV.webp",
          brand: "YOUNG TECH",
  },
  {
    serial: "BVKS-31",
          name: "Butterfly Valve",
          description:
            "Size: Customized.\nSupply: 24VDC.\nStem Temperature: Customized.\nPressure: Customized.Add ons: Pneumatic Actuator Sov Metal to Metal ",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/SSBV (2).webp",
          brand: "KEYSTONE",
  },
  // {
  //   serial: "RGCVFS-32",
  //         name: " Rotative Globe Control Valve ",
  //         description:
  //           "Media: Steam Condensate(Liquid).\nInlet Pressure: Customized.\nTemperature: Customized.\nSG: 965 KG/M.\n DN/PN: 25/10.\nFlanged Normally Close.\nAction: Liner Direct.\nPositioner Output : 4-20mA.Add ons: Positioner",
  //         industry: "Multiple",
  //         deliveryStatus: ["In Stock", "Urgent Delivery"],
  //         imageUrl: "/assets/images/Transmitters.png",
  //         brand: "FLOWSERVE",
  // },
  {
    serial: "SCSVS-33",
          name: " Single Coil Solenoid Valve 5-Way",
          description:
            "Series:VF5220\nSupply: 220 VAC.",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/SCSV5W.webp",
          brand: "SMC",
  },
  {
    serial: "SDVDH CL-34",
          name: " Solenoid Directional Valve",
          description:
            "Series:: DSG-03-3C60-N-50",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/SDV.webp",
          brand: "DEKEMA HYDRAULIC CO LTD",
  },
  {
    serial: "SVA-35",
          name: "Solenoid Valve",
          description:
            " Size: Customized.Add ons: 5-way with fitting.",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/SCSV5W.webp",
          brand: "AIRTEC",
  },
  {
    serial: "ABVA-36",
          name: "Auto Ball Valve",
          description:
            " Size: Customized.Add ons: Actuator.\nBall Body: Bolted Fitting SS.",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/ABV.webp",
          brand: "",
  },
  {
    serial: "PV-37",
          name: "Pneumatic ON/OF Valve",
          description:
            " Size: Customized.\nType: Butterfly.",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/POOV.webp",
          brand: "",
  },
  {
    serial: "PVP-38",
          name: " Ball Valve",
          description:
            " Size: Customized.",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/BVPP.webp",
          brand: "PARKER",
  },
  {
    serial: "BV-39",
          name: "Butterfly Valve",
          description:
            "Series: Positioner Model: YT1000L.\nSupply: 24VDC.\nSeat: Rubber.Add ons: E/P Positioner.",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/BVT.webp",
          brand: "TOMO",
  },
  {
    serial: "BVT-40",
          name: "Butterfly Valve",
          description:
            "Supply: 24VDC.\nSize: Customized.Add ons: ON-OFF Status & SOV.",
          industry: "Multiple",
          deliveryStatus: ["In Stock", "Urgent Delivery"],
          imageUrl: "/assets/images/BVT.webp",
          brand: "TOMO",
  },  
  {
    serial: "EPPR-41",
    name: "Electro Pneumatic Positioner",
    description:
      "Series: YT-1000.\nType: Rotary.\nModel: YT-1000R.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/YTC-1000R.webp",
    brand: "YTC",
    internationalDevlivery: "Available",
    warranty: "1 Season",
  },
  {
    serial: "EPPL-42",
    name: "Electro Pneumatic Positioner",
    description:
      "Series: YT-1000.\nType: Linear.\nModel: YT-1000L.",
    industry: "Multiple",
    deliveryStatus: ["In Stock", "Urgent Delivery"],
    imageUrl: "/assets/images/YTC-1000L.webp",
    brand: "YTC",
    internationalDevlivery: "Available",
    warranty: "1 Season",
  },
];
// Optional: Helper function to get product by serial
export const getProductBySerial = (serial: string) =>
  products.find((p) => p.serial === serial);
