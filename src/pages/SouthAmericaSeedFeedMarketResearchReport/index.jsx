import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Dropdown from '../../components/ui/Dropdown';
import Footer from '../../components/common/Footer';

const SouthAmericaSeedFeedMarketResearchReport = () => {
  const [selectedDropdown, setSelectedDropdown] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const dropdownOptions = [
    { label: 'Market Snapshot', value: 'market-snapshot' },
    { label: 'Market Overview', value: 'market-overview' },
    { label: 'Key Market Trends', value: 'key-market-trends' },
    { label: 'Competitive Landscape', value: 'competitive-landscape' },
    { label: 'Major Players', value: 'major-players' },
  ];

  const handleDropdownChange = (option) => {
    setSelectedDropdown(option?.value);
  };

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const handleGetFreeSample = () => {
    // Handle get free sample action
  };
  const handleAskExpert = () => {
    // Handle ask expert action
  };
  const handleRequestCustomization = () => {
    // Handle request customization action
  };
  const handleBuyNow = () => {
    // Handle buy now action
  };
  const handleDownloadSample = () => {
    // Handle download sample action
  };
  const handleRequestSamplePDF = () => {
    // Handle request sample PDF action
  };
  const faqData = [
    {
      question: 'What is the estimated value of the Global Mother and Child Healthcare Market?',
      answer: 'The market value details are provided in the comprehensive report.',
    },
    {
      question: 'What is the growth rate of the Global Mother and Child Healthcare Market?',
      answer: 'Growth rate information is available in the detailed market analysis.',
    },
    {
      question: 'What is the forecasted size of the Global Mother and Child Healthcare Market?',
      answer: 'Forecasted market size projections are included in the report.',
    },
    {
      question: 'Who are the key companies in the Global Mother and Child Healthcare Market?',
      answer: 'Key market players and competitive analysis are detailed in the report.',
    },
    {
      question: 'What is the growth rate of the Global Mother and Child Healthcare Market?',
      answer: 'Comprehensive growth analysis is provided in the market study.',
    },
  ];

  const marketLeaders = [
    'Cargill Inc.',
    'Purina Mills Inc.',
    'Alltech, Inc.',
    'Archer Daniels Midland',
    'Trovw Nutrition',
  ];

  const relatedReports = [
    {
      title:
        'The Global Market For Hydrophobic, Superhydrophobic, Oleophobic and Omniphobic Coatings 2023 - 2033',
      pages: '350 PAGES',
      date: 'AUGUST 2022',
      region: 'GLOBAL',
      price: '$ 957',
      image: '/images/img_image_42.png',
    },
    {
      title:
        'The Global Market For Advanced Anti - Microbial Coatings and Technologies 2023 - 2033',
      pages: '383 PAGES',
      date: 'JANUARY 2023',
      region: 'GLOBAL',
      price: '$ 950',
      image: '/images/img_image_43.png',
    },
    {
      title:
        'Growth Opportunities in Sustainable Coatings, Antimicrobial Technologies and Nano - Coatings 2023 - 2033',
      pages: '44 PAGES',
      date: 'MAY 2022',
      region: 'GLOBAL',
      price: '$ 897',
      image: '/images/img_image_44.png',
    },
  ];

  return (
    <div className="w-full bg-[#ffffff] flex flex-col justify-start items-center">
      {/* Header Section */}
      <div className="w-full flex flex-col gap-6 sm:gap-8 justify-start items-center mt-7">
        {/* Navigation Header */}
        <div className="w-full flex flex-row justify-start items-center px-4 sm:px-6 lg:px-20">
          <img
            src="/public/images/img_final_logo_01_2.png"
            className="w-[146px] sm:w-[200px] lg:w-[292px] h-[48px] sm:h-[66px] lg:h-[96px]"
            alt="company logo"
          />

          <div className="flex flex-row justify-between items-center flex-1 ml-4 sm:ml-8 lg:ml-20 mb-4">
            <div className="hidden lg:flex">
              <p className="text-lg sm:text-xl md:text-2xl lg:text-[34px] font-calibri font-bold leading-[42px] text-[#003366] ml-[296px]">
                Home Industry Insights About Contact
              </p>
            </div>
            <img
              src="/images/img_search.svg"
              className="w-[25px] sm:w-[35px] lg:w-[50px] h-[25px] sm:h-[35px] lg:h-[50px]"
              alt="search icon"
            />
          </div>
        </div>

        {/* Hero Section */}
        <div className="w-full bg-[#003366] flex flex-col justify-start items-end py-4">
          <div className="w-full flex flex-col gap-3 sm:gap-4 justify-center items-start">
            <p className="text-base sm:text-lg md:text-xl lg:text-[26px] font-calibri font-normal leading-[32px] text-white ml-4 sm:ml-6 lg:ml-20">
              Home &gt; Semiconductors and Electronics &gt; Ultra High Definition
            </p>
            <div className="w-full bg-white flex flex-row justify-center items-center p-4 sm:p-6">
              <div className="w-full max-w-[1440px] flex flex-col gap-0.5 justify-start items-start">
                <h1 className="sm:text-xl md:text-2xl lg:text-[27px] font-calibri font-bold sm:leading-[38px] lg:leading-[43px] text-[#16639e] w-full lg:w-[86%] text-sm">
                  Dental Washer-Disinfectors Market Size By Types( Benchtop Dental
                  Washer-Disinfectors, Undercounter Dental Washer-Disinfectors, Freestanding Dental
                  Washer-Disinfectors ), By Application( Dental Clinics, Hospitals, Laboratories ),
                  Market Statistics and Forecast 2023 - 2030
                </h1>
                <div className="flex flex-col lg:flex-row justify-start items-center w-full mt-8 gap-4 lg:gap-0">
                  <div className="flex flex-col sm:flex-row justify-start items-end self-end w-full lg:w-auto gap-2 sm:gap-0 mb-1.5">
                    <div className="flex flex-wrap gap-2 sm:gap-6 items-center">
                      <p className="text-base sm:text-lg lg:text-[22px] font-calibri font-normal leading-[27px] text-[#1e1e1e]">
                        Id: CBI - 169462
                      </p>
                      <p className="text-lg sm:text-xl lg:text-[24px] font-jost font-normal leading-[35px] text-black">
                        |
                      </p>
                      <p className="text-base sm:text-lg lg:text-[22px] font-calibri font-normal leading-[27px] text-[#1e1e1e]">
                        Pages: 270
                      </p>
                      <p className="text-lg sm:text-xl lg:text-[24px] font-jost font-normal leading-[35px] text-black">
                        |
                      </p>
                      <p className="text-base sm:text-lg lg:text-[22px] font-calibri font-normal leading-[27px] text-[#1e1e1e]">
                        Format : PDF
                      </p>
                      <p className="text-lg sm:text-xl lg:text-[24px] font-jost font-normal leading-[35px] text-black">
                        |
                      </p>
                      <p className="text-base sm:text-lg lg:text-[22px] font-calibri font-normal leading-[27px] text-black">
                        Published : 2023
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-start items-center w-full lg:w-auto gap-3 sm:gap-4 px-4 sm:px-12 lg:px-[74px]">
                    <Button
                      variant="primary"
                      size="medium"
                      className="w-full sm:w-auto bg-[#4d0246] text-white font-calibri text-base sm:text-lg lg:text-[24px] font-bold leading-[30px] rounded-[4px] px-6 sm:px-8 py-2"
                      onClick={handleGetFreeSample}
                    >
                      Get Free Report Sample
                    </Button>
                    <Button
                      variant="outline"
                      size="medium"
                      className="w-full sm:w-auto border border-[#4e0346] text-[#4d0246] font-calibri text-base sm:text-lg lg:text-[24px] font-bold leading-[30px] rounded-[4px] px-6 sm:px-8 py-2 ml-0 sm:ml-3.5"
                      onClick={handleAskExpert}
                    >
                      Ask An Expert
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Section */}
        <div className="w-full max-w-[1440px] flex flex-col lg:flex-row justify-start items-start px-4 sm:px-6 lg:px-20 mt-8 gap-8 lg:gap-[138px]">
          {/* Sidebar */}
          <div className="w-full lg:w-[22%] flex flex-col justify-start items-start">
            <Dropdown
              placeholder="Description"
              options={dropdownOptions}
              value={selectedDropdown}
              onChange={handleDropdownChange}
              className="w-full lg:w-[76%] mb-3"
              rightImage={{
                src: '/images/img_arrowdown.svg',
                width: 12,
                height: 8,
              }}
            />

            <div className="flex flex-col gap-2 sm:gap-2.5 mt-2.5 ml-8">
              <p className="text-base sm:text-lg lg:text-[22px] font-calibri font-normal leading-[27px] text-[#5b5b5b]">
                Market Snapshot
              </p>
              <p className="text-base sm:text-lg lg:text-[22px] font-calibri font-normal leading-[27px] text-[#5b5b5b] mt-2.5">
                Market Overview
              </p>
              <p className="text-base sm:text-lg lg:text-[22px] font-calibri font-normal leading-[27px] text-[#5b5b5b] mt-2.5">
                Key Market Trends
              </p>
              <p className="text-base sm:text-lg lg:text-[22px] font-calibri font-normal leading-[27px] text-[#5b5b5b] mt-2.5">
                Competitive Landscape
              </p>
              <p className="text-base sm:text-lg lg:text-[22px] font-calibri font-normal leading-[27px] text-[#5b5b5b] mt-2.5">
                Major Players
              </p>
              <p className="text-lg sm:text-xl lg:text-[27px] font-calibri font-bold leading-[33px] text-[#003366] mt-5">
                Table Of Content
              </p>
              <p className="text-lg sm:text-xl lg:text-[27px] font-calibri font-bold leading-[33px] text-[#003366] mt-3">
                Methodology
              </p>
              <p className="text-lg sm:text-xl lg:text-[27px] font-calibri font-bold leading-[33px] text-[#003366] mt-3.5">
                Related Reports
              </p>
              <a
                href="#"
                className="text-lg sm:text-xl lg:text-[27px] font-calibri font-bold leading-[33px] text-[#003366] mt-4"
              >
                FAQs
              </a>
            </div>

            {/* Request Card */}
            <div className="relative w-full lg:w-[82%] mt-7">
              <div className="bg-white rounded-[5px] shadow-[0px_4px_16px_#0000003f] p-3 mr-1.5">
                <div className="flex flex-col justify-center items-center w-full">
                  <div className="flex flex-col justify-start items-center w-full">
                    <img
                      src="/images/img_image_37.png"
                      className="w-[51px] sm:w-[76px] lg:w-[102px] h-[66px] sm:h-[99px] lg:h-[132px] self-start ml-4.5"
                      alt="request illustration"
                    />

                    <div className="flex flex-col gap-1.5 justify-start items-center w-full mt-3 px-6 lg:px-[30px]">
                      <p className="text-sm sm:text-base lg:text-[17px] font-calibri font-normal leading-[22px] text-[#003366]">
                        Submit Your Request For Proposal
                      </p>
                      <Button
                        variant="primary"
                        size="small"
                        className="w-full bg-[#4e0346] text-white font-calibri text-sm sm:text-base lg:text-[17px] font-bold leading-[22px] rounded-[5px] py-1.5"
                        onClick={handleRequestCustomization}
                      >
                        Request Customization
                      </Button>
                      <Button
                        variant="outline"
                        size="small"
                        className="w-full border border-[#4e0346] text-[#4d0246] font-calibri text-sm sm:text-base lg:text-[17px] font-bold leading-[22px] rounded-[5px] py-1.5"
                        onClick={handleBuyNow}
                      >
                        Buy Now
                      </Button>
                    </div>
                    <div className="w-full h-[1px] bg-[#4d0246] mt-3.5"></div>
                    <div className="relative w-full mt-1.5 px-8 lg:px-10">
                      <p className="text-sm sm:text-base lg:text-[16px] font-calibri font-normal leading-[21px] text-[#003366] ml-1.25">
                        Certificate of Quality and Trust
                      </p>
                      <div className="flex flex-row justify-start items-center w-full mt-8">
                        <img
                          src="/images/img_image_38.png"
                          className="w-[25px] sm:w-[37px] lg:w-[50px] h-[20px] sm:h-[30px] lg:h-[40px]"
                          alt="certificate"
                        />

                        <img
                          src="/images/img_image_39.png"
                          className="w-[22px] sm:w-[33px] lg:w-[44px] h-[21px] sm:h-[31px] lg:h-[42px] ml-8"
                          alt="certificate"
                        />
                      </div>
                      <img
                        src="/images/img_image_40.png"
                        className="w-[33px] sm:w-[49px] lg:w-[66px] h-[29px] sm:h-[43px] lg:h-[58px] absolute top-5 right-0"
                        alt="certificate"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <img
                src="/images/img_vector.svg"
                className="w-[6px] sm:w-[9px] lg:w-[12px] h-[7px] sm:h-[10px] lg:h-[14px] absolute top-28 right-[59px] sm:right-[88px] lg:right-[118px]"
                alt="vector"
              />

              <p className="text-base sm:text-lg lg:text-[24px] font-calibri font-bold leading-[25px] sm:leading-[30px] lg:leading-[34px] text-[#003366] w-[56%] absolute top-8 left-[134px] sm:left-[200px] lg:left-[215px]">
                Let Us Hear About Your Requirements
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="w-full lg:flex-1 flex flex-col justify-start items-center self-center">
            <p className="text-base sm:text-lg lg:text-[23px] font-calibri font-normal leading-[28px] text-[#5b5b5b] w-full">
              The market for aviation infrastructure market is anticipated to witness a CAGR of
              about 7% during the forecast period. The increase in the expansion plans for existing
              airports as well as the growing demand regarding construction of smart airports, are
              some of the factors which shall drive the market in the coming years.
            </p>

            <p className="text-base sm:text-lg lg:text-[23px] font-calibri font-normal leading-[28px] text-[#5b5b5b] w-full mt-5">
              The booming aviation sector, as well as the rise in the number of air travelers, in
              the present scenario, have to various airport operators coming up with newer expansion
              plans and strategies, to accommodate the growing number of passengers. Furthermore, in
              the present scenario, the airport operators are facing immense challenges related to
              airport expansion.
            </p>

            <p className="text-base sm:text-lg lg:text-[23px] font-calibri font-normal leading-[28px] text-[#5b5b5b] w-full mt-7.5">
              The increase in the expansion plans for existing airports as well as the growing
              demand regarding construction smart airports, are some of the factors which shall
              drive the market in the coming years.
            </p>

            <img
              src="/images/img_rectangle_21.png"
              className="w-full h-[333px] sm:h-[500px] lg:h-[666px] mt-13.5 mr-6"
              alt="market analysis chart"
            />

            <Button
              variant="secondary"
              size="large"
              className="bg-[#1b3965] text-white font-calibri text-lg sm:text-2xl lg:text-[32px] font-bold leading-[40px] rounded-[6px] mt-6"
              onClick={handleDownloadSample}
            >
              Download Free Sample
            </Button>

            <h2 className="text-xl sm:text-2xl lg:text-[33px] font-calibri font-bold leading-[41px] text-[#e16826] self-start mt-13">
              Key Market Segmentation:
            </h2>

            <p className="text-base sm:text-lg lg:text-[23px] font-calibri font-normal leading-[28px] text-[#5b5b5b] self-start w-[92%] ml-0.5">
              The publisher provides an analysis of the key trends in each sub-segment of the global
              mother and child healthcare market, along with forecasts at the global, regional and
              country level from 2022-2027. Our report has categorized the market based on services,
              maternal age and location.
            </p>

            <p className="text-base sm:text-lg lg:text-[23px] font-calibri font-normal leading-[28px] text-[#5b5b5b] w-[94%] mt-4.5">
              Significant growth in the healthcare industry is one of the key factors creating a
              positive outlook for the market. MCH is widely adopted by parents to seek consultation
              from super-specialist doctors and ensure the good health of both mother and child.
              Additionally, the widespread adoption of MCH services by pregnant women due to
              insufficient or no availability of prenatal care and delivery without assistance from
              appropriately trained health care providers is favoring the market growth. Moreover,
              the development of various nutritional and micronutrient supplementation strategies
              that include zinc, calcium, iron and early prenatal food supplementation is providing
              a thrust to the market growth.
            </p>

            <p className="text-base sm:text-lg lg:text-[23px] font-calibri font-normal leading-[28px] text-[#5b5b5b] w-[98%] mt-6">
              These supplements provide essential nutrients in the required quantities and protect
              the mother and child from infections and diseases. In line with this, the easy
              availability of digitized claim processing and healthcare policy management solutions
              is positively impacting the market growth. Other factors, including the increasing
              number of women suffering from immunodeficiency virus and other chronic illnesses,
              along with the implementation of various government initiatives to improve public
              health, are anticipated to drive the market toward growth.
            </p>

            <Button
              variant="primary"
              size="large"
              className="bg-[#4d0246] text-white font-calibri text-lg sm:text-2xl lg:text-[32px] font-bold leading-[40px] rounded-[6px] mt-4"
              onClick={handleRequestSamplePDF}
            >
              Request Sample PDF
            </Button>

            <h2 className="text-xl sm:text-2xl lg:text-[33px] font-calibri font-bold leading-[41px] text-[#e16826] self-start mt-12.5">
              South America Swine Feed Market Trends
            </h2>

            <h3 className="text-xl sm:text-2xl lg:text-[33px] font-calibri font-bold leading-[40px] text-[#5b5b5b] w-[96%] mt-2.5">
              This section covers the major market trends shaping the South America Swine Feed
              Market according to our research experts:
            </h3>

            <p className="text-base sm:text-lg lg:text-[23px] font-calibri font-normal leading-[28px] text-[#5b5b5b] self-start w-[94%] mt-4">
              Among the South American countries, Brazil leads to pig production. According to FAO,
              Brazil's pig stocks went up from 40 million heads in 2016 to 41.4 million heads in
              2018. Also, Argentina's pig stocks increased from 5.1 million heads in 2016 to 5.6
              million heads in 2018. Pork is cheaper than other meat sources which are a major
              factor for its high consumption. In Addition, its palatability, fat content, and
              texture fascinates the consumer. A large middle-class population and changing consumer
              preference are levitating the pork demand. Thus increased popularity of pork meat in
              the region is likely to drive the market for swine feed in the forecast period.
            </p>

            <Button
              variant="secondary"
              size="large"
              className="bg-[#003366] text-white font-calibri text-lg sm:text-2xl lg:text-[32px] font-bold leading-[40px] rounded-[6px] mt-5.5"
              onClick={handleDownloadSample}
            >
              Download Sample Report
            </Button>

            <h2 className="text-xl sm:text-2xl lg:text-[33px] font-calibri font-bold leading-[41px] text-[#e16826] self-start mt-10">
              Competitive Landscape:
            </h2>

            <p className="text-base sm:text-lg lg:text-[23px] font-calibri font-normal leading-[28px] text-[#5b5b5b] w-[98%] mt-2">
              The competitive landscape of the industry has also been examined along with the
              profiles of the key players being Ann & Robert Lurie Children's Hospital, Apollo
              Hospitals Enterprise Ltd., Arrowhead Regional Medical Center, Carle Foundation
              Hospital, ChristianaCare Christiana Hospital, Cincinnati Children's Hospital,
              Cleveland Clinic Institute, Cloudnine Group of Hospitals, King Faisal Specialist
              Hospital & Research Centre, Riley Hospital and The Jorvi Hospital.
            </p>

            <img
              src="/images/img_rectangle_63.png"
              className="w-full h-[289px] sm:h-[434px] lg:h-[578px] mt-8 mr-10.5"
              alt="competitive landscape chart"
            />

            <Button
              variant="primary"
              size="large"
              className="bg-[#4d0246] text-white font-calibri text-lg sm:text-2xl lg:text-[32px] font-bold leading-[40px] rounded-[6px] mt-6"
              onClick={handleDownloadSample}
            >
              Download Sample Report
            </Button>
          </div>
        </div>

        {/* Market Leaders Section */}
        <div className="w-full max-w-[1440px] flex flex-row justify-end items-center px-4 sm:px-6 lg:px-[136px] mt-10">
          <div className="flex flex-col gap-6 justify-start items-start w-auto">
            <h2 className="text-xl sm:text-2xl lg:text-[33px] font-calibri font-bold leading-[41px] text-[#e16826]">
              South America Swine Feed Market Leaders
            </h2>
            {marketLeaders?.map((leader, index) => (
              <div
                key={index}
                className="bg-[#e3e0e0] text-lg sm:text-2xl lg:text-[32px] font-calibri font-normal leading-[40px] text-[#003366] px-6 sm:px-8 py-2 sm:py-3"
              >
                {leader}
              </div>
            ))}
          </div>
          <img
            src="/images/img_image_41.png"
            className="w-[337px] sm:w-[505px] lg:w-[674px] h-[263px] sm:h-[394px] lg:h-[526px]"
            alt="market leaders visualization"
          />
        </div>

        {/* Table of Contents */}
        <h2 className="text-2xl sm:text-3xl lg:text-[45px] font-calibri font-bold italic leading-[55px] text-[#16639e] self-center mt-22.5">
          South America Swine Feed Market Report - Table of Contents
        </h2>

        <div className="text-2xl sm:text-3xl lg:text-[39px] font-calibri font-normal leading-[63px] text-[#003366] self-start mt-3.5 ml-[428px]">
          <span className="font-bold">1. INTRODUCTION</span>
          <br />
          1.1 Study Deliverables
          <br />
          1.2 Study Assumptions
          <br />
          1.3 Scope of the Study
          <br />
          2. <span className="font-bold">RESEARCH METHODOLOGY</span>
          <br />
          3. <span className="font-bold">EXECUTIVE SUMMARY</span>
          <br />4<span className="font-bold">. MARKET DYNAMICS</span>
          <br />
          4.1 Market Overview
          <br />
          4.2 Introduction to Market Drivers and Restraints
          <br />
          4.3 Market Drivers
          <br />
          4.4 Market Restraints
          <br />
          5. <span className="font-bold">MARKET SEGMENTATION</span>
          <br />
          5.1 Ingredient Type
          <br />
          5.1.1 Cereals
          <br />
          5.1.2 Cereals by-products
          <br />
          5.1.3 Oil Seed Meal
          <br />
          5.1.4 Oils
          <br />
          5.1.5 Suplements
          <br />
          5.1.6 Others
          <br />
          5.2 Supplement Type
          <br />
          5.2.1 Vitamins
          <br />
          5.2.2 Amino Acids
          <br />
          5.2.3 Antibiotics
          <br />
          5.2.4 Enzymes
          <br />
          5.2.5 Antioxidants
          <br />
          5.2.6 Acidifiers
          <br />
          5.2.7 Probiotics & Prebiotics
          <br />
          5.2.8 Others
          <br />
          5.3 Geography
          <br />
          5.3.1 Brazil
          <br />
          5.3.2 Argentina
          <br />
          5.3.3 Rest of South America
          <br />
          6. <span className="font-bold">COMPETITIVE LANDSCAPE</span>
          <br />
          6.1 Most Adopted Competitor Strategies
          <br />
          6.2 Market Share Analysis
          <br />
          6.3 Company Profiles
          <br />
          6.3.1 Cargill Inc.
          <br />
          6.3.2 Purina Mills Inc.( Land O Lakes )<br />
          6.3.3 Alltech, Inc.
          <br />
          6.3.4 Archer Daniels Midland
          <br />
          6.3.5 ForFarmers NV
          <br />
          6.3.6 De Hues
          <br />
          6.3.7 DSM NV
          <br />
          6.3.8 Lallemand Animal Nutrition
          <br />
          6.3.9 Trouw Nutrition (Nutreco NV)
          <br />
          6.3.10 Biomin
          <br />
          7. <span className="font-bold">MARKET OPPORTUNITIES AND FUTURE TRENDS</span>
          <br />
          8. <span className="font-bold">IMPACT OF COVID-19</span>
        </div>

        {/* Related Reports */}
        <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-calibri font-bold italic leading-[64px] text-[#16639e] self-start mt-12 ml-[436px]">
          Related Reports
        </h2>

        <div className="w-full max-w-[1440px] flex flex-row justify-end items-center px-4 sm:px-6 lg:px-[226px] mt-3">
          <div className="flex flex-col gap-6 sm:gap-7 justify-start items-center w-[8%]">
            {relatedReports?.map((report, index) => (
              <img
                key={index}
                src={report?.image}
                className="w-[65px] sm:w-[98px] lg:w-[130px] h-[77px] sm:h-[115px] lg:h-[154px]"
                alt={`report ${index + 1}`}
              />
            ))}
          </div>
          <div className="flex flex-col justify-start items-center w-[76%] ml-10">
            {relatedReports?.map((report, index) => (
              <div key={index} className="w-full mb-8 sm:mb-12 lg:mb-16">
                <h3 className="text-lg sm:text-xl lg:text-[30px] font-calibri font-bold leading-[36px] text-[#e16826]">
                  {report?.title}
                </h3>
                <div className="flex flex-col sm:flex-row justify-center items-center w-full mt-6 gap-4 sm:gap-0">
                  <div className="flex flex-row justify-start items-center flex-1">
                    <img
                      src="/images/img_vector_black_900.svg"
                      className="w-[13px] sm:w-[19px] lg:w-[26px] h-[17px] sm:h-[25px] lg:h-[34px]"
                      alt="report icon"
                    />

                    <p className="text-sm sm:text-lg lg:text-[25px] font-calibri font-light leading-[31px] text-black ml-6 sm:ml-[26px]">
                      REPORT
                    </p>
                    <p className="text-sm sm:text-lg lg:text-[25px] font-calibri font-light leading-[31px] text-black ml-6 sm:ml-[30px]">
                      |
                    </p>
                    <p className="text-sm sm:text-lg lg:text-[25px] font-calibri font-light leading-[31px] text-black ml-6 sm:ml-[28px]">
                      {report?.pages}
                    </p>
                    <p className="text-sm sm:text-lg lg:text-[25px] font-calibri font-light leading-[31px] text-black ml-6 sm:ml-[30px]">
                      |
                    </p>
                    <p className="text-sm sm:text-lg lg:text-[25px] font-calibri font-light leading-[31px] text-black ml-6 sm:ml-[26px]">
                      {report?.date}
                    </p>
                    <p className="text-sm sm:text-lg lg:text-[25px] font-calibri font-light leading-[31px] text-black ml-6 sm:ml-[30px]">
                      |
                    </p>
                    <p className="text-sm sm:text-lg lg:text-[25px] font-calibri font-light leading-[31px] text-black ml-6 sm:ml-[32px]">
                      {report?.region}
                    </p>
                  </div>
                  <p className="text-lg sm:text-2xl lg:text-[31px] font-calibri font-bold leading-[38px] text-black">
                    {report?.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-calibri font-bold italic leading-[64px] text-[#16639e] self-start mt-17 ml-[442px]">
          Key Questions Answered in the Report
        </h2>

        <div className="w-full max-w-[1440px] px-4 sm:px-6 lg:px-[442px] mt-6">
          {faqData?.map((faq, index) => (
            <div
              key={index}
              className="bg-[#eaeaea] flex flex-row justify-center items-center w-[74%] p-2 mt-6 sm:mt-7.5 cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex flex-row justify-start items-center w-auto">
                <p className="text-lg sm:text-xl lg:text-[28px] font-calibri font-bold leading-[35px] text-[#5b5b5b]">
                  {index + 1}.
                </p>
                <p className="text-lg sm:text-xl lg:text-[28px] font-calibri font-bold leading-[35px] text-[#5b5b5b] ml-6 sm:ml-[26px]">
                  {faq?.question}
                </p>
              </div>
              <p className="text-2xl sm:text-3xl lg:text-[43px] font-calibri font-bold leading-[53px] text-[#5b5b5b] self-end">
                {expandedFAQ === index ? '-' : '+'}
              </p>
            </div>
          ))}
        </div>

        {/* Footer and Copyright */}
        <div className="w-full flex flex-col justify-start items-center mt-11.5">
          <Footer />
          <div className="w-full bg-[#02629d] flex flex-row justify-center items-center rounded-[8px] p-2.5">
            <div className="flex flex-row gap-2 justify-center items-center self-end w-auto">
              <p className="text-sm sm:text-base lg:text-[18px] font-jost font-medium leading-[27px] text-white">
                © 2023
              </p>
              <p className="text-sm sm:text-base lg:text-[18px] font-jost font-medium leading-[27px] text-white">
                Rubix Group Ltd. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SouthAmericaSeedFeedMarketResearchReport;
