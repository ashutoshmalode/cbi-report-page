import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import Dropdown from '../../components/ui/Dropdown';
import Footer from '../../components/common/Footer';

const MarketResearchReportDetailsPage = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const faqData = [
    {
      question: "What is the estimated value of the Global Mother and Child Healthcare Market?",
      answer: "The Global Mother and Child Healthcare Market is estimated to reach significant value based on comprehensive market analysis and growth projections."
    },
    {
      question: "What is the growth rate of the Global Mother and Child Healthcare Market?",
      answer: "The market shows strong growth potential with compound annual growth rate projections indicating substantial expansion over the forecast period."
    },
    {
      question: "What is the forecasted size of the Global Mother and Child Healthcare Market?",
      answer: "Market forecasts indicate continued expansion with detailed size projections available in our comprehensive market analysis report."
    },
    {
      question: "Who are the key companies in the Global Mother and Child Healthcare Market?",
      answer: "Key market players include leading healthcare organizations and companies specializing in mother and child healthcare solutions and services."
    },
    {
      question: "What is the growth rate of the Global Mother and Child Healthcare Market?",
      answer: "The market demonstrates consistent growth patterns with detailed analysis of growth drivers and market dynamics included in our research."
    }
  ];

  const relatedReports = [
    {
      title: "The Global Market For Hydrophobic, Superhydrophobic, Oleophobic and Omniphobic Coatings 2023 - 2033",
      details: "REPORT | 350 PAGES | AUGUST 2022 | GLOBAL",
      price: "$ 957"
    },
    {
      title: "The Global Market For Advanced Anti - Microbial Coatings and Technologies 2023 - 2033",
      details: "REPORT | 383 PAGES | JANUARY 2023 | GLOBAL",
      price: "$ 950"
    },
    {
      title: "Growth Opportunities in Sustainable Coatings, Antimicrobial Technologies and Nano - Coatings 2023 - 2033",
      details: "REPORT | 44 PAGES | MAY 2022 | GLOBAL",
      price: "$ 897"
    }
  ];

  const marketLeaders = [
    "Cargill Inc.",
    "Purina Mills Inc.",
    "Alltech, Inc.",
    "Archer Daniels Midland",
    "Trovw Nutrition"
  ];

  return (
    <div className="w-full bg-global-6">
      {/* Header Section */}
      <div className="w-full">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-center items-center gap-4 lg:gap-0 py-4 lg:py-8">
            {/* Logo */}
            <Button 
              className="bg-global-13 text-global-1 font-bold text-[27px] sm:text-[40px] lg:text-[54px] leading-[33px] sm:leading-[50px] lg:leading-[66px] px-[17px] sm:px-[25px] lg:px-[34px] py-[7px] sm:py-[10px] lg:py-[14px] w-auto"
              onClick={() => {}}
            >
              LOGO
            </Button>
            
            {/* Navigation */}
            <div className="flex flex-col lg:flex-row justify-between items-center w-full lg:flex-1 gap-4 lg:gap-0 lg:ml-[146px] sm:ml-[200px] md:ml-[250px]">
              <nav className="text-global-1 font-bold text-[17px] sm:text-[25px] lg:text-[34px] leading-[21px] sm:leading-[31px] lg:leading-[42px] text-center lg:text-left">
                Home      Industry      Insights      About      Contact
              </nav>
              <img 
                src="/images/img_search_gray_700.svg" 
                alt="Search" 
                className="w-[25px] h-[25px] sm:w-[37px] sm:h-[37px] lg:w-[50px] lg:h-[50px]"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Breadcrumb and Title Section */}
      <div className="w-full bg-global-10">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4 lg:py-[16px]">
            <p className="text-global-7 font-bold text-[13px] sm:text-[19px] lg:text-[26px] leading-[16px] sm:leading-[24px] lg:leading-[32px] mb-2 lg:mb-0">
              Home &gt; Semiconductors and Electronics &gt; Ultra High Definition
            </p>
            
            <div className="bg-global-6 py-[41px] sm:py-[61px] lg:py-[82px] px-[28px] sm:px-[42px] lg:px-[56px] mt-[7px] sm:mt-[10px] lg:mt-[14px]">
              <h1 className="text-global-1 font-bold text-[23px] sm:text-[34px] lg:text-[46px] leading-[28px] sm:leading-[42px] lg:leading-[57px] text-center mt-[3px] sm:mt-[4px] lg:mt-[6px]">
                Report Title With Description
              </h1>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dropdown and Navigation */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 lg:gap-0 mt-[15px] sm:mt-[22px] lg:mt-[30px] mb-[81px] sm:mb-[121px] lg:mb-[162px]">
          <Dropdown 
            placeholder="Description"
            className="bg-global-14 text-global-7 font-bold text-[13px] sm:text-[20px] lg:text-[27px] leading-[16px] sm:leading-[24px] lg:leading-[33px] px-[16px] sm:px-[24px] lg:px-[32px] py-[4px] sm:py-[6px] lg:py-[8px] rounded-[5px] w-full lg:w-[16%] gap-[6px] sm:gap-[9px] lg:gap-[12px]"
            onChange={() => {}}
            rightImage={{
              src: "/images/img_arrowdown.svg",
              width: 12,
              height: 8
            }}
          />
          <div className="w-full lg:w-[78%] h-[1px] bg-global-8"></div>
        </div>

        {/* Sidebar Navigation */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0 mb-[26px] sm:mb-[39px] lg:mb-[52px]">
          <div className="w-full lg:w-[20%] lg:pr-8">
            <div className="space-y-2 lg:space-y-[14px] mb-[14px] sm:mb-[21px] lg:mb-[28px]">
              <p className="text-global-5 text-[11px] sm:text-[16px] lg:text-[22px] leading-[13px] sm:leading-[20px] lg:leading-[27px] ml-[16px] sm:ml-[24px] lg:ml-[32px]">
                Market Snapshot
              </p>
              <div className="w-full lg:w-[80%] h-[1px] bg-global-8 ml-auto"></div>
              
              <p className="text-global-5 text-[11px] sm:text-[16px] lg:text-[22px] leading-[13px] sm:leading-[20px] lg:leading-[27px] ml-[16px] sm:ml-[24px] lg:ml-[32px]">
                Market Overview
              </p>
              <div className="w-full lg:w-[80%] h-[1px] bg-global-8 ml-auto"></div>
              
              <p className="text-global-5 text-[11px] sm:text-[16px] lg:text-[22px] leading-[13px] sm:leading-[20px] lg:leading-[27px] ml-[16px] sm:ml-[24px] lg:ml-[32px]">
                Key Market Trends
              </p>
              <div className="w-full lg:w-[80%] h-[1px] bg-global-8 ml-auto"></div>
              
              <p className="text-global-5 text-[11px] sm:text-[16px] lg:text-[22px] leading-[13px] sm:leading-[20px] lg:leading-[27px] ml-[16px] sm:ml-[24px] lg:ml-[32px]">
                Competitive Landscape
              </p>
              <div className="w-full lg:w-[80%] h-[1px] bg-global-8 ml-auto"></div>
              
              <p className="text-global-5 text-[11px] sm:text-[16px] lg:text-[22px] leading-[13px] sm:leading-[20px] lg:leading-[27px] ml-[16px] sm:ml-[24px] lg:ml-[32px]">
                Major Players
              </p>
              <div className="w-full lg:w-[80%] h-[1px] bg-global-8 ml-auto"></div>
            </div>

            <div className="space-y-2 lg:space-y-[14px] mb-[10px] sm:mb-[15px] lg:mb-[20px]">
              <h3 className="text-global-1 font-bold text-[13px] sm:text-[20px] lg:text-[27px] leading-[16px] sm:leading-[24px] lg:leading-[33px] ml-[16px] sm:ml-[24px] lg:ml-[32px]">
                Table Of Content
              </h3>
              <div className="w-full lg:w-[80%] h-[1px] bg-global-8 ml-auto mt-[4px] sm:mt-[6px] lg:mt-[8px]"></div>
            </div>

            <div className="space-y-[7px] sm:space-y-[10px] lg:space-y-[14px] mb-[14px] sm:mb-[21px] lg:mb-[28px]">
              <h3 className="text-global-1 font-bold text-[13px] sm:text-[20px] lg:text-[27px] leading-[16px] sm:leading-[24px] lg:leading-[33px] ml-[16px] sm:ml-[24px] lg:ml-[32px]">
                Methodology
              </h3>
              <h3 className="text-global-1 font-bold text-[13px] sm:text-[20px] lg:text-[27px] leading-[16px] sm:leading-[24px] lg:leading-[33px] ml-[16px] sm:ml-[24px] lg:ml-[32px]">
                Related Reports
              </h3>
              <h3 className="text-global-1 font-bold text-[13px] sm:text-[20px] lg:text-[27px] leading-[16px] sm:leading-[24px] lg:leading-[33px] ml-[16px] sm:ml-[24px] lg:ml-[32px]">
                FAQs
              </h3>
            </div>

            {/* Request Card */}
            <div className="bg-global-6 rounded-[5px] shadow-[0px_4px_16px_#0000003f] p-[6px] sm:p-[9px] lg:p-[12px] relative">
              <img 
                src="/images/img_vector.svg" 
                alt="Vector" 
                className="absolute top-[56px] sm:top-[84px] lg:top-[112px] right-[59px] sm:right-[88px] lg:right-[118px] w-[6px] sm:w-[9px] lg:w-[12px] h-[7px] sm:h-[10px] lg:h-[14px]"
              />
              
              <div className="flex flex-col items-center">
                <div className="bg-global-12 px-[13px] sm:px-[19px] lg:px-[26px] py-[24px] sm:py-[36px] lg:py-[48px] mb-[6px] sm:mb-[9px] lg:mb-[12px] ml-[9px] sm:ml-[13px] lg:ml-[18px]">
                  <p className="text-global-1 font-bold text-[9px] sm:text-[14px] lg:text-[19px] leading-[12px] sm:leading-[18px] lg:leading-[24px] text-center mt-[3px] sm:mt-[4px] lg:mt-[6px]">
                    Image
                  </p>
                </div>
                
                <div className="text-center space-y-[3px] sm:space-y-[4px] lg:space-y-[6px] px-[15px] sm:px-[22px] lg:px-[30px]">
                  <p className="text-global-1 text-[8px] sm:text-[12px] lg:text-[17px] leading-[11px] sm:leading-[16px] lg:leading-[22px]">
                    Submit Your Request For Proposal
                  </p>
                  
                  <Button 
                    className="bg-global-10 text-global-7 font-bold text-[8px] sm:text-[12px] lg:text-[17px] leading-[11px] sm:leading-[16px] lg:leading-[22px] px-[17px] sm:px-[25px] lg:px-[34px] py-[3px] sm:py-[4px] lg:py-[6px] rounded-[5px] w-full"
                    onClick={() => {}}
                  >
                    Request Customization
                  </Button>
                  
                  <Button 
                    className="bg-transparent border border-global-8 text-global-1 font-bold text-[8px] sm:text-[12px] lg:text-[17px] leading-[11px] sm:leading-[16px] lg:leading-[22px] px-[17px] sm:px-[25px] lg:px-[34px] py-[3px] sm:py-[4px] lg:py-[6px] rounded-[5px] w-full"
                    onClick={() => {}}
                  >
                    Buy Now
                  </Button>
                </div>
                
                <div className="w-full h-[1px] bg-global-3 mt-[7px] sm:mt-[10px] lg:mt-[14px]"></div>
                
                <div className="text-center mt-[3px] sm:mt-[4px] lg:mt-[6px] px-[20px] sm:px-[30px] lg:px-[40px]">
                  <p className="text-global-1 text-[8px] sm:text-[12px] lg:text-[16px] leading-[10px] sm:leading-[15px] lg:leading-[21px] mb-[3px] sm:mb-[4px] lg:mb-[6px]">
                    Certificate of Quality and Trust
                  </p>
                  
                  <div className="flex justify-center items-center gap-[16px] sm:gap-[24px] lg:gap-[32px]">
                    <img 
                      src="/images/img_image_38.png" 
                      alt="Certificate 1" 
                      className="w-[25px] sm:w-[37px] lg:w-[50px] h-[20px] sm:h-[30px] lg:h-[40px]"
                    />
                    <img 
                      src="/images/img_image_39.png" 
                      alt="Certificate 2" 
                      className="w-[22px] sm:w-[33px] lg:w-[44px] h-[21px] sm:h-[31px] lg:h-[42px]"
                    />
                  </div>
                  
                  <img 
                    src="/images/img_image_40.png" 
                    alt="Certificate 3" 
                    className="w-[33px] sm:w-[49px] lg:w-[66px] h-[29px] sm:h-[43px] lg:h-[58px] mx-auto mt-[3px] sm:mt-[4px] lg:mt-[6px]"
                  />
                </div>
              </div>
            </div>

            <p className="text-global-1 font-bold text-[12px] sm:text-[18px] lg:text-[24px] leading-[17px] sm:leading-[25px] lg:leading-[34px] text-center mt-[16px] sm:mt-[24px] lg:mt-[32px] w-[56%]">
              Let Us Hear About Your Requirements
            </p>
          </div>

          {/* Main Content Area */}
          <div className="w-full lg:w-[80%] lg:pl-8">
            {/* Sample Report Image */}
            <div className="flex flex-col items-center gap-[17px] sm:gap-[25px] lg:gap-[34px] mb-[16px] sm:mb-[24px] lg:mb-[32px] mt-[11px] sm:mt-[16px] lg:mt-[22px]">
              <div className="bg-global-12 shadow-[0px_-1px_14px_#585858] px-[28px] sm:px-[42px] lg:px-[56px] py-[146px] sm:py-[219px] lg:py-[292px] ml-[16px] sm:ml-[24px] lg:ml-[32px] w-full">
                <h2 className="text-global-1 font-bold text-[26px] sm:text-[39px] lg:text-[53px] leading-[32px] sm:leading-[48px] lg:leading-[65px] text-center mt-[7px] sm:mt-[10px] lg:mt-[14px]">
                  Sample Report Image
                </h2>
              </div>
              
              <Button 
                className="bg-global-14 text-global-7 font-bold text-[16px] sm:text-[24px] lg:text-[32px] leading-[20px] sm:leading-[30px] lg:leading-[40px] px-[17px] sm:px-[25px] lg:px-[34px] py-[6px] sm:py-[9px] lg:py-[12px] rounded-[6px]"
                onClick={() => {}}
              >
                Download Free Sample
              </Button>
            </div>

            {/* Key Market Segmentation */}
            <h2 className="text-global-1 font-bold text-[16px] sm:text-[24px] lg:text-[33px] leading-[20px] sm:leading-[30px] lg:leading-[41px] mb-[15px] sm:mb-[22px] lg:mb-[30px]">
              Key Market Segmentation:
            </h2>

            {/* Segmentation Lines */}
            <div className="space-y-[29px] sm:space-y-[43px] lg:space-y-[58px] mb-[24px] sm:mb-[36px] lg:mb-[48px]">
              {[...Array(7)]?.map((_, index) => (
                <div key={index} className="w-[78%] h-[1px] bg-global-8 ml-auto"></div>
              ))}
            </div>

            <Button 
              className="bg-global-14 text-global-7 font-bold text-[16px] sm:text-[24px] lg:text-[32px] leading-[20px] sm:leading-[30px] lg:leading-[40px] px-[17px] sm:px-[25px] lg:px-[34px] py-[6px] sm:py-[9px] lg:py-[12px] rounded-[6px] mb-[21px] sm:mb-[31px] lg:mb-[42px] ml-auto block"
              onClick={() => {}}
            >
              Request Sample PDF
            </Button>

            {/* South America Swine Feed Market Trends */}
            <h2 className="text-global-1 font-bold text-[17px] sm:text-[26px] lg:text-[35px] leading-[21px] sm:leading-[32px] lg:leading-[43px] mb-[8px] sm:mb-[12px] lg:mb-[16px]">
              South America Swine Feed Market Trends
            </h2>

            <p className="text-global-5 font-bold text-[16px] sm:text-[24px] lg:text-[33px] leading-[20px] sm:leading-[30px] lg:leading-[40px] mb-[14px] sm:mb-[21px] lg:mb-[28px] w-[74%]">
              This section covers the major market trends shaping the South America Swine Feed Market according to our research experts:
            </p>

            {/* Trend Lines */}
            <div className="space-y-[21px] sm:space-y-[31px] lg:space-y-[42px] mb-[13px] sm:mb-[19px] lg:mb-[26px]">
              {[...Array(4)]?.map((_, index) => (
                <div key={index} className="w-[74%] h-[1px] bg-global-8"></div>
              ))}
            </div>

            <Button 
              className="bg-global-14 text-global-7 font-bold text-[16px] sm:text-[24px] lg:text-[32px] leading-[20px] sm:leading-[30px] lg:leading-[40px] px-[17px] sm:px-[25px] lg:px-[34px] py-[6px] sm:py-[9px] lg:py-[12px] rounded-[6px] mb-[10px] sm:mb-[15px] lg:mb-[20px] ml-auto block"
              onClick={() => {}}
            >
              Download Sample Report
            </Button>

            {/* Competitive Landscape */}
            <h2 className="text-global-1 font-bold text-[16px] sm:text-[24px] lg:text-[33px] leading-[20px] sm:leading-[30px] lg:leading-[41px] mb-[3px] sm:mb-[4px] lg:mb-[6px]">
              Competitive Landscape:
            </h2>

            {/* Competitive Lines */}
            <div className="space-y-[21px] sm:space-y-[31px] lg:space-y-[42px] mb-[16px] sm:mb-[24px] lg:mb-[32px]">
              {[...Array(4)]?.map((_, index) => (
                <div key={index} className="w-[74%] h-[1px] bg-global-8"></div>
              ))}
            </div>

            {/* Report Details Image */}
            <div className="bg-global-12 px-[28px] sm:px-[42px] lg:px-[56px] py-[123px] sm:py-[184px] lg:py-[246px] mb-[12px] sm:mb-[18px] lg:mb-[24px] w-[74%]">
              <h2 className="text-global-1 font-bold text-[26px] sm:text-[39px] lg:text-[52px] leading-[32px] sm:leading-[48px] lg:leading-[64px] text-center mt-[5px] sm:mt-[7px] lg:mt-[10px]">
                Report Details Image
              </h2>
            </div>

            <Button 
              className="bg-global-14 text-global-7 font-bold text-[16px] sm:text-[24px] lg:text-[32px] leading-[20px] sm:leading-[30px] lg:leading-[40px] px-[17px] sm:px-[25px] lg:px-[34px] py-[6px] sm:py-[9px] lg:py-[12px] rounded-[6px] mb-[20px] sm:mb-[30px] lg:mb-[40px] ml-auto block"
              onClick={() => {}}
            >
              Download Sample Report
            </Button>

            {/* Market Leaders Section */}
            <div className="flex flex-col lg:flex-row justify-end items-center gap-8 lg:gap-0 mb-[50px] sm:mb-[75px] lg:mb-[100px]">
              <div className="w-full lg:w-auto space-y-[12px] sm:space-y-[18px] lg:space-y-[24px]">
                <h2 className="text-global-1 font-bold text-[16px] sm:text-[24px] lg:text-[33px] leading-[20px] sm:leading-[30px] lg:leading-[41px]">
                  South America Swine Feed Market Leaders
                </h2>
                
                {marketLeaders?.map((leader, index) => (
                  <div key={index} className="bg-global-4 px-[17px] sm:px-[25px] lg:px-[34px] py-[6px] sm:py-[9px] lg:py-[12px] text-global-1 text-[16px] sm:text-[24px] lg:text-[32px] leading-[20px] sm:leading-[30px] lg:leading-[40px]">
                    {leader}
                  </div>
                ))}
              </div>
              
              <div className="bg-global-12 px-[28px] sm:px-[42px] lg:px-[56px] py-[112px] sm:py-[168px] lg:py-[224px] w-full lg:w-[40%]">
                <p className="text-global-1 font-bold text-[26px] sm:text-[39px] lg:text-[52px] leading-[32px] sm:leading-[48px] lg:leading-[64px] text-right">
                  IMAGE
                </p>
              </div>
            </div>

            {/* Table of Contents */}
            <h2 className="text-global-1 font-bold italic text-[22px] sm:text-[33px] lg:text-[45px] leading-[27px] sm:leading-[41px] lg:leading-[55px] mb-[28px] sm:mb-[42px] lg:mb-[56px]">
              South America Swine Feed Market Report - Table of Contents
            </h2>

            <div className="bg-global-13 w-[66%] h-[1478px] sm:h-[2217px] lg:h-[2956px] mb-[31px] sm:mb-[46px] lg:mb-[62px]"></div>

            {/* Related Reports */}
            <h2 className="text-global-1 font-bold italic text-[26px] sm:text-[39px] lg:text-[52px] leading-[32px] sm:leading-[48px] lg:leading-[64px] mb-[6px] sm:mb-[9px] lg:mb-[12px]">
              Related Reports
            </h2>

            <div className="flex flex-col lg:flex-row justify-end items-center gap-8 lg:gap-0 mb-[34px] sm:mb-[51px] lg:mb-[68px]">
              <div className="flex flex-col gap-[13px] sm:gap-[19px] lg:gap-[26px] w-full lg:w-[8%]">
                {[...Array(3)]?.map((_, index) => (
                  <div key={index} className={`bg-global-12 shadow-[0px_4px_4px_#0000003f] ${index === 0 ? 'h-[77px] sm:h-[115px] lg:h-[154px]' : index === 1 ? 'h-[88px] sm:h-[132px] lg:h-[176px]' : 'h-[97px] sm:h-[145px] lg:h-[194px]'}`}></div>
                ))}
              </div>
              
              <div className="w-full lg:w-[76%] lg:ml-[20px] sm:ml-[30px] md:ml-[40px] space-y-[36px] sm:space-y-[54px] lg:space-y-[72px]">
                {relatedReports?.map((report, index) => (
                  <div key={index}>
                    <h3 className="text-global-1 font-bold text-[15px] sm:text-[22px] lg:text-[30px] leading-[18px] sm:leading-[27px] lg:leading-[36px] mb-[12px] sm:mb-[18px] lg:mb-[24px]">
                      {report?.title}
                    </h3>
                    
                    <div className="flex flex-col lg:flex-row justify-center items-start lg:items-center gap-4 lg:gap-0">
                      <div className="flex flex-wrap items-center gap-[13px] sm:gap-[19px] lg:gap-[26px] text-global-1 text-[12px] sm:text-[18px] lg:text-[25px] leading-[15px] sm:leading-[23px] lg:leading-[31px] font-light">
                        <img 
                          src="/images/img_vector_black_900.svg" 
                          alt="Report icon" 
                          className="w-[13px] sm:w-[19px] lg:w-[26px] h-[17px] sm:h-[25px] lg:h-[34px]"
                        />
                        <span>REPORT</span>
                        <span>|</span>
                        <span>{report?.details?.split(' | ')?.[1]}</span>
                        <span>|</span>
                        <span>{report?.details?.split(' | ')?.[2]}</span>
                        <span>|</span>
                        <span>{report?.details?.split(' | ')?.[3]}</span>
                      </div>
                      
                      <p className="text-global-1 font-bold text-[15px] sm:text-[23px] lg:text-[31px] leading-[19px] sm:leading-[28px] lg:leading-[38px] lg:mt-[9px] sm:mt-[13px] md:mt-[18px]">
                        {report?.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            <h2 className="text-global-1 font-bold italic text-[26px] sm:text-[39px] lg:text-[52px] leading-[32px] sm:leading-[48px] lg:leading-[64px] mb-[12px] sm:mb-[18px] lg:mb-[24px]">
              Key Questions Answered in the Report
            </h2>

            <div className="space-y-[15px] sm:space-y-[22px] lg:space-y-[30px] w-[74%]">
              {faqData?.map((faq, index) => (
                <div key={index} className="bg-global-5 px-[4px] sm:px-[6px] lg:px-[8px] py-[4px] sm:py-[6px] lg:py-[8px]">
                  <div className="flex justify-center items-center cursor-pointer" onClick={() => toggleFAQ(index)}>
                    <div className="flex justify-start items-center w-full">
                      <span className="text-global-5 font-bold text-[14px] sm:text-[21px] lg:text-[28px] leading-[17px] sm:leading-[26px] lg:leading-[35px] mr-[13px] sm:mr-[19px] lg:mr-[26px]">
                        {index + 1}.
                      </span>
                      <p className="text-global-5 font-bold text-[14px] sm:text-[21px] lg:text-[28px] leading-[17px] sm:leading-[26px] lg:leading-[35px]">
                        {faq?.question}
                      </p>
                    </div>
                    <span className="text-global-5 font-bold text-[21px] sm:text-[32px] lg:text-[43px] leading-[26px] sm:leading-[39px] lg:leading-[53px]">
                      {expandedFAQ === index ? '-' : '+'}
                    </span>
                  </div>
                  
                  {expandedFAQ === index && (
                    <div className="mt-4 px-[29px] sm:px-[43px] lg:px-[58px]">
                      <p className="text-global-5 text-[12px] sm:text-[18px] lg:text-[24px] leading-[15px] sm:leading-[22px] lg:leading-[30px]">
                        {faq?.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <div className="w-full bg-global-11 mt-[23px] sm:mt-[34px] lg:mt-[46px]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-[164px] sm:py-[246px] lg:py-[328px]">
            <h2 className="text-global-1 text-[29px] sm:text-[43px] lg:text-[58px] leading-[42px] sm:leading-[63px] lg:leading-[85px] font-medium text-center">
              FAT FOOTER
            </h2>
            
            <div className="bg-global-9 rounded-[8px] px-[5px] sm:px-[7px] lg:px-[10px] py-[5px] sm:py-[7px] lg:py-[10px] mt-[241px] sm:mt-[361px] lg:mt-[482px]">
              <p className="text-global-7 text-[9px] sm:text-[13px] lg:text-[18px] leading-[13px] sm:leading-[20px] lg:leading-[27px] font-medium text-center mt-[2px] sm:mt-[3px] lg:mt-[4px]">
                Rubix Group Ltd. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketResearchReportDetailsPage;