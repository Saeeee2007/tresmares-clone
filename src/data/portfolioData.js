const base = "https://www.tresmarescapital.com/wp-content/uploads/2025/12/";

export const portfolioData = [
  { name:"Salupro", slug:"salupro", image:`${base}Salupro1-1.jpg`, logo:`${base}Salupro-logo-200x200.png`, strategy:"Direct Lending", state:"Portfolio", geography:"Spain", industry:"Healthcare" },
  { name:"BDF", slug:"bdf", image:`${base}BDF2-1.jpg`, logo:`${base}BDF-logo-200x200.png`, strategy:"Direct Lending", state:"Portfolio", geography:"Spain", industry:"Industrials and manufacturing" },
  { name:"Nclave", slug:"nclave", image:`${base}NClave1-1.jpg`, logo:`${base}Nclave-logo-200x200.png`, strategy:"Direct Lending", state:"Portfolio", geography:"Spain", industry:"Energy and infrastructure" },
  { name:"Vintae", slug:"vintae", image:`${base}Vintae2-1.jpg`, logo:`${base}Vintae-logo-200x200.png`, strategy:"Ordinary Private Equity", state:"Portfolio", geography:"Spain", industry:"Food and agri" },
  { name:"Convey", slug:"convey", image:`${base}Convey1.jpg`, logo:`${base}Convey-logo-200x200.png`, strategy:"Direct Lending", state:"Portfolio", geography:"Spain", industry:"Technology" },
  { name:"Factum", slug:"factum", image:`${base}Factum2-1.jpg`, logo:`${base}Factum-logo-200x200.png`, strategy:"Direct Lending", state:"Portfolio", geography:"Spain", industry:"Professional services" },
  { name:"Cicrosa", slug:"cicrosa", image:`${base}Cicrosa1-1.jpg`, logo:`${base}Cicrosa-logo-200x200.png`, strategy:"Direct Lending", state:"Portfolio", geography:"Spain", industry:"Industrials and manufacturing" },
  { name:"Proteos", slug:"proteos", image:`${base}Proteos2-1.jpg`, logo:`${base}proteos-logo-200x200.png`, strategy:"Preferred Private Equity", state:"Portfolio", geography:"Spain", industry:"Healthcare" },
  { name:"Royal Protein", slug:"royal-protein", image:`${base}RoyalProtein3-1.jpg`, logo:`${base}Royal-protein-logo-200x200.png`, strategy:"Direct Lending", state:"Portfolio", geography:"Spain", industry:"Food and agri" },
  { name:"Rioja Nature Pharma", slug:"rioja-nature-pharma", image:`${base}RiojaNaturePharma2-1.jpg`, logo:`${base}Nature-Pharma-logo-200x200.png`, strategy:"Preferred Private Equity", state:"Portfolio", geography:"Spain", industry:"Healthcare" },
  { name:"Plymag", slug:"plymag", image:`${base}Plymag1.jpg`, logo:`${base}Plymag-logo-200x200.png`, strategy:"Direct Lending", state:"Portfolio", geography:"Spain", industry:"Food and agri" },
  { name:"Kids Planet", slug:"kids-planet", image:`${base}KidsPlanet3.jpg`, logo:`${base}Kids-Planet-logo-200x200.png`, strategy:"Direct Lending", state:"Portfolio", geography:"United Kingdom", industry:"Education" },
  { name:"SAMY Alliance", slug:"samy-alliance", image:`${base}Samy1-1.jpg`, logo:`${base}SAMY-logo-1-200x200.png`, strategy:"Direct Lending", state:"Portfolio", geography:"Spain", industry:"Technology" },
  { name:"AIG", slug:"aig", image:`${base}AIG1.jpg`, logo:`${base}AIG-logo-200x200.png`, strategy:"Direct Lending", state:"Realised", geography:"Spain", industry:"Financial services and insurance" },
  { name:"Formaspack", slug:"formaspack", image:`${base}Formaspack1-1.jpg`, logo:`${base}ClientFormaspack-200x200.png`, strategy:"Direct Lending", state:"Realised", geography:"Spain", industry:"Industrials and manufacturing" },
];

export const filterOptions = {
  strategy: ["Direct Lending", "Ordinary Private Equity", "Preferred Private Equity"],
  state: ["Portfolio", "Realised"], geography: ["Spain", "United Kingdom"],
  industry: ["Consumer and Retail", "Education", "Energy and infrastructure", "Financial services and insurance", "Food and agri", "Healthcare", "Industrials and manufacturing", "Professional services", "Technology"],
};
