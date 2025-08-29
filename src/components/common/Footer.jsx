import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#1b3965] shadow-[-2px_3px_34px_#1b3965] rounded-[8px]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-14 py-16 sm:py-20 lg:py-[106px]">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center w-full gap-8 lg:gap-0 mb-[18px]">
          
          {/* Quick Links Section */}
          <div className="flex flex-col gap-6 sm:gap-8 lg:gap-[36px] justify-start items-center w-full lg:w-[8%]">
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-jost font-medium leading-[42px] text-white">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-6 sm:gap-7 lg:gap-[32px] justify-start items-start w-full mr-2">
              <li>
                <a href="#" className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white hover:text-gray-300 transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white hover:text-gray-300 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white hover:text-gray-300 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white hover:text-gray-300 transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white hover:text-gray-300 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white hover:text-gray-300 transition-colors">
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>

          {/* Main Content Section */}
          <div className="flex flex-col justify-start items-start w-full lg:w-[80%]">
            
            {/* Headers Row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full lg:w-[74%] gap-4 sm:gap-0">
              <h3 className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-jost font-medium leading-[42px] text-white">
                Popular Categories
              </h3>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full sm:w-[58%] gap-4 sm:gap-0">
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-jost font-medium leading-[42px] text-white mt-1">
                  Payment Modes
                </h3>
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-jost font-medium leading-[42px] text-white">
                  Reach us at
                </h3>
              </div>
            </div>

            {/* First Content Row */}
            <div className="flex flex-col lg:flex-row justify-between items-start w-full mt-4 gap-6 lg:gap-0">
              <p className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white">
                IT & Telecom
              </p>
              <div className="flex flex-row gap-4 sm:gap-5 justify-center items-center w-auto mt-1">
                <img src="/images/img_image_18.png" className="w-[35px] sm:w-[50px] lg:w-[70px] h-[21px] sm:h-[30px] lg:h-[42px]" alt="payment method" />
                <img src="/images/img_image_19.png" className="w-[35px] sm:w-[50px] lg:w-[70px] h-[21px] sm:h-[30px] lg:h-[42px]" alt="payment method" />
                <img src="/images/img_image_20.png" className="w-[36px] sm:w-[51px] lg:w-[72px] h-[21px] sm:h-[30px] lg:h-[42px]" alt="payment method" />
              </div>
              <div className="flex flex-row justify-between items-start self-center w-full sm:w-[36%] gap-4">
                <img src="/images/img_vector_white_a700.svg" className="w-[16px] sm:w-[24px] lg:w-[32px] h-[22px] sm:h-[33px] lg:h-[44px] mt-2 sm:mt-[10px]" alt="location icon" />
                <p className="text-xs sm:text-base md:text-lg lg:text-[24px] font-jost font-normal leading-[25px] sm:leading-[30px] lg:leading-[35px] text-white w-[84%]">
                  Survey No.204, 3rd Floor Dhananjay Complex, near Kapil Malhar, Society, Baner, Pune, Maharashtra 411045
                </p>
              </div>
            </div>

            {/* Second Content Row */}
            <div className="flex flex-col sm:flex-row justify-between items-center w-full sm:w-[48%] mt-6 gap-4 sm:gap-0">
              <p className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white">
                Consumer Goods
              </p>
              <div className="flex flex-row gap-4 sm:gap-5 justify-center items-center w-auto">
                <img src="/images/img_image_21.png" className="w-[35px] sm:w-[50px] lg:w-[70px] h-[21px] sm:h-[30px] lg:h-[42px]" alt="payment method" />
                <img src="/images/img_image_22.png" className="w-[35px] sm:w-[50px] lg:w-[70px] h-[20px] sm:h-[28px] lg:h-[40px]" alt="payment method" />
                <img src="/images/img_image_23.png" className="w-[36px] sm:w-[51px] lg:w-[72px] h-[21px] sm:h-[30px] lg:h-[42px]" alt="payment method" />
              </div>
            </div>

            {/* Third Content Row */}
            <div className="flex flex-col lg:flex-row justify-between items-center w-full lg:w-[82%] mt-6 gap-6 lg:gap-0">
              <p className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white">
                Chemical Materials
              </p>
              <div className="flex flex-row justify-between items-center w-full sm:w-[22%] gap-4 mb-1">
                <img src="/images/img_vector_white_a700_34x34.svg" className="w-[17px] sm:w-[25px] lg:w-[34px] h-[17px] sm:h-[25px] lg:h-[34px]" alt="phone icon" />
                <p className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white">
                  +1-518-618-1030
                </p>
              </div>
            </div>

            {/* Bottom Content Section */}
            <div className="flex flex-col lg:flex-row justify-between items-center w-full mt-8 lg:mt-[34px] mr-7 gap-8 lg:gap-0">
              
              {/* Categories Column */}
              <div className="flex flex-col gap-6 sm:gap-7 lg:gap-[34px] justify-start items-start w-auto mb-1.5">
                <p className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white">
                  Pharma & Healthcare
                </p>
                <p className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white">
                  Machinery & Equipment's
                </p>
                <p className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white">
                  Food and Beverages
                </p>
              </div>

              {/* Social and Contact Section */}
              <div className="flex flex-col justify-start items-start self-end w-full lg:w-[68%]">
                
                {/* Follow us and Email Row */}
                <div className="flex flex-col sm:flex-row justify-between items-start w-full gap-4 sm:gap-0">
                  <h3 className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-jost font-medium leading-[42px] text-white">
                    Follow us at
                  </h3>
                  <div className="flex flex-row justify-between items-start w-full sm:w-[52%] gap-4 mb-3.5">
                    <img src="/images/img_vector_white_a700_28x38.svg" className="w-[19px] sm:w-[28px] lg:w-[38px] h-[14px] sm:h-[21px] lg:h-[28px] mt-4 sm:mt-[18px]" alt="email icon" />
                    <p className="text-xs sm:text-base md:text-lg lg:text-[24px] font-jost font-normal leading-[25px] sm:leading-[30px] lg:leading-[35px] text-white self-center w-[84%]">
                      sales@consegicbusinessintelligence.org
                    </p>
                  </div>
                </div>

                {/* Social Icons and Website Row */}
                <div className="flex flex-col sm:flex-row justify-between items-center w-full sm:w-[78%] mt-0 sm:-mt-0.5 gap-6 sm:gap-0">
                  <div className="flex flex-row justify-center items-center w-auto gap-2">
                    <img src="/images/img_image_24.png" className="w-[32px] sm:w-[48px] lg:w-[64px] h-[33px] sm:h-[49px] lg:h-[66px]" alt="social media" />
                    <img src="/images/img_image_25.png" className="w-[48px] sm:w-[72px] lg:w-[96px] h-[48px] sm:h-[72px] lg:h-[96px]" alt="social media" />
                    <img src="/images/img_image_29.png" className="w-[33px] sm:w-[49px] lg:w-[66px] h-[33px] sm:h-[49px] lg:h-[66px] -ml-0.5" alt="social media" />
                  </div>
                  <div className="flex flex-row justify-between items-start self-end w-full sm:w-[38%] gap-4 mb-2.5">
                    <img src="/images/img_vector_white_a700_40x40.svg" className="w-[20px] sm:w-[30px] lg:w-[40px] h-[20px] sm:h-[30px] lg:h-[40px] mb-1.5" alt="website icon" />
                    <p className="text-sm sm:text-lg md:text-xl lg:text-[24px] font-jost font-normal leading-[36px] text-white self-end">
                      consegicreports.in
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;