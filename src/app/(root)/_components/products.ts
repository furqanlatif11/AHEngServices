export type Product = {
    serial: string;
    name: string;
    description: string;
    industry: string;
    deliveryStatus: string[];
    imageUrl: string;
    brand: string;
  };
  
  export const products: Product[] = [
    {
      serial: "PTY-01",
      name: "Pressure Transmitter",
      description:
        "Series: EJA 430.\nRange: As Per Requirements.\nAccuracy: ±0.075% of URL.\nOutput: 4-20 mA.",
      industry: "Multiple",
      deliveryStatus: ["In Stock", "Urgent Delivery"],
      imageUrl: "/assets/images/Transmitters.png",
      brand: "YOKOGAWA",
    },
    {
      serial: "PTY-02",
      name: "Pressure Transmitter",
      description:
        "Series: EJA 530.\nVariant: 530A, 530E.\nRange: As Per Requirements.\nCapsule: Low/ Medium/ High.\nSupply: 24 VDC.\nOutput: 4-20 mA.\nConnection: ½”.\nProtocol: HART/Brain.",
      industry: "Multiple",
      deliveryStatus: ["In Stock", "Urgent Delivery"],
      imageUrl: "/assets/images/Transmitters.png",
      brand: "YOKOGAWA",
    },
    {
      serial: "PTY-03",
      name: "Pressure Transmitter",
      description:
        "Series: EJA 210.\nVariant: 210A, 210E.\nRange: As Per Requirements.\nCapsule: Low/ Medium/ High.\nSupply: 24VDC.\nOutput: 4-20 mA.\nProtocol: HART/Brain.",
      industry: "Multiple",
      deliveryStatus: ["In Stock", "Urgent Delivery"],
      imageUrl: "/assets/images/Transmitters.png",
      brand: "YOKOGAWA",
    },
    {
      serial: "DPTY-04",
      name: "Differential Pressure Transmitter",
      description:
        "Series: EJA 110.\nVariant: 110A, 110E.\nRange: As Per Requirements.\nType: H.\nSupply: 24VDC.\nOutput: 4-20 mA.\nAdd ons: Manifold with Display & Calibration Key.",
      industry: "Multiple",
      deliveryStatus: ["In Stock", "Urgent Delivery"],
      imageUrl: "/assets/images/Transmitters.png",
      brand: "YOKOGAWA",
    },
    {
      serial: "DPLTY-05",
      name: "Differential Pressure Level Transmitter",
      description:
        "Series: EJA 118.\nVariant: 118E.\nRange: As Per Requirements.\nType: 2Wire.\nSupply: 24 VDC.\nOutput: 4-20 mA.\nAdd ons: Flange Mounted.\nRemote Seal Diaphragm (2Nos).\nDia: 97mm.\nCapillary Length (2x): 5 Mtr.\nPS : 4Mpa.\nFlange PCD: 153mm.\nHole Dia: 20mm x 4Nos.",
      industry: "Multiple",
      deliveryStatus: ["In Stock", "Urgent Delivery"],
      imageUrl: "/assets/images/Transmitters.png",
      brand: "YOKOGAWA",
    },
    {
      serial: "TTY-06",
      name: "Temperature Transmitter",
      description:
        "Series: YTA70.\nRange: As Per Requirements.\nSupply: 24 VDC.\nOutput: 4-20 mA.\nInput: Universal.",
      industry: "Multiple",
      deliveryStatus: ["In Stock", "Urgent Delivery"],
      imageUrl: "/assets/images/Transmitters.png",
      brand: "YOKOGAWA",
    },
    {
      serial: "TTY-07",
      name: "Temperature Transmitter",
      description:
        "Series: YT 302.\nRange: As Per Requirements.\nSupply: 24VDC.\nOutput: 4-20 mA.\nAdd ons: PC Calibrated.",
      industry: "Multiple",
      deliveryStatus: ["In Stock", "Urgent Delivery"],
      imageUrl: "/assets/images/Transmitters.png",
      brand: "YANTEC",
    },
    {
      serial: "TTR-08",
      name: "Temperature Transmitter",
      description:
        "Series: 248.\nRange: As Per Requirements.\nStem Length: As Per Requirements.\nSupply: 24VDC.\nOutput: 4-20 mA.\nInput: Universal.\nAdd ons: RTD PT-100.",
      industry: "Multiple",
      deliveryStatus: ["In Stock", "Urgent Delivery"],
      imageUrl: "/assets/images/Transmitters.png",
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
      description: "Range: As Per Requirements.\nSupply: 24VDC.\nOutput: 4-20 mA.",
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
      imageUrl: "/assets/images/Transmitters.png",
      brand: "WIKA",
    },
    {
      serial: "TGW-15",
      name: "Temperature Gauge",
      description:
        "Range: As Per Requirements.\nDial Size: As Per Requirements.\nConnection: 1/2” NPT Back.\nStem Length: As Per Requirements.\nAdd ons: Ever Angle.",
      industry: "Multiple",
      deliveryStatus: ["In Stock", "Urgent Delivery"],
      imageUrl: "/assets/images/Transmitters.png",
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
      name: "Stainless Steel Compound Gauge",
      description:
        "Range: As Per Requirements.\nDial Size: As Per Requirements.\nConnection: 1/2” NPT Male.\nConnection Location: Back.\nBody Material: 304 Stainless Steel.\nInternals: 304 Stainless Steel.\nAdd ons: Stainless Steel Internals.",
      industry: "Multiple",
      deliveryStatus: ["In Stock", "Urgent Delivery"],
      imageUrl: "/assets/images/Transmitters.png",
      brand: "WIKA",
    },
    {
      serial: "VPGW-20",
      name: "Vacuum Pressure Gauge",
      description:
        "Range: As Per Requirements.\nDial Size: As Per Requirements.\nConnection: 1/2” NPT Male.",
      industry: "Multiple",
      deliveryStatus: ["In Stock", "Urgent Delivery"],
      imageUrl: "/assets/images/Transmitters.png",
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
      imageUrl: "/assets/images/Transmitters.png",
      brand: "KITZ",
    },
    {
        serial: "BVY-26",
        name: "Butterfly Valve",
        description:
          "Series: YT-1000R.\nSize: As Per Requirements.\nSeat: SS. Add ons: Actuator & E/p Positioner.",
        industry: "Multiple",
        deliveryStatus: ["In Stock", "Urgent Delivery"],
        imageUrl: "/assets/images/Transmitters.png",
        brand: "YTC",
      },
      {
        serial: "BVY-27",
        name: "Butterfly Valve", 
        description:
          "Series: YT-1000R.\nSize: As Per Requirements.\nSeat: SS. Add ons: Actuator & E/p Positioner.",
        industry: "Multiple",
        deliveryStatus: ["In Stock", "Urgent Delivery"],
        imageUrl: "/assets/images/Transmitters.png",
        brand: "YTC",
      },
  ];
  // Optional: Helper function to get product by serial
export const getProductBySerial = (serial: string) =>
    products.find((p) => p.serial === serial);