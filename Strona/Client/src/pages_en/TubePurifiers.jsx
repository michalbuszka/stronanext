import React from "react";
import Header from "../components_en/Header";
import Footer from "../components_en/Footer";
import TitleSection from "../components_en/TitleSection";
import '../styles/ProductCategories.css';
import '../styles/App.css';

import AirBarSR100VImg from '../graphics/products/AirBar100V.jpg';
import AirBarSR100HImg from '../graphics/products/AirBarSR100H.jpg';
import AirBarDR250HImg from '../graphics/products/AirBarSR100H.jpg';
import AirBarDR250BImg from '../graphics/products/DR250B.jpg';
import AirBarDR250VImg from '../graphics/products/AirBarDR250VBlack.png'

import ProductBox from "../components_en/ProductBox";


function TubePurifiers () {
    return(
        <>
        <Header/>
        <TitleSection h1={'UV AIR DISINFECTION'} h2={''} height='300px'/>
        <div className='productCategories-secondSection'>
                <span className='productCategories-productGroupDescription'>
                It operates based on the airflow exposed to UV-C radiation with a wavelength of 254 nm, reducing the population of microorganisms in the purified air. During operation, people can be in the immediate vicinity of the device, as it does not emit harmful UV-C radiation or ozone. The total power of the UV-C lamps is 110W. The device is equipped with a reflector that ensures a 95% reflection of UV-C light, compared to standard solutions that achieve only 70%.
                Two highly efficient and quiet fans provide the airflow. Depending on the equipment, the device can disinfect from 100 m3/h to 250 m3/h of air.
                Optionally, the UV-C air purifier can be equipped with a HEPA filter and a PCO module.
                </span>
                <span className='productCategories-productGroupDescription'>
                HEPA Filter:
                By default, the device comes with a dust-preventing filter, which aims to prevent the interior of the reactor from becoming dirty, potentially reducing the disinfection efficiency. Optionally, the device can be equipped with a cylindrical HEPA filter that captures up to 99.95% of particles with a size ≥0.3 µm.
                </span>
                <span className='productCategories-productGroupDescription'>
                PCO - Photocatalytic Oxidation:
                This is a highly efficient air purification technology capable of destroying particles as small as 0.1 nanometers and absorbing some gaseous pollutants (e.g., toxins like cigarette smoke, benzene, or formaldehyde). The use of the PCO module provides even greater effectiveness than HEPA filters, which are typically rated only for particles with a size of 0.3 μm or larger [EN1822 Standard]. Through the illumination of the TiO2 module with UV-A light, in the presence of humidity and oxygen, ions (+OH) are generated, which destroy microorganisms, volatile organic compounds (VOC), and chemically active compounds (CAC: 13463-67-7).
                </span>
            <h3>Tube purifiers</h3>
            <div id='productCategories-productsGrid'>
            <ProductBox productPageHref={'/products/uvc-air-desinfection/tube-purifers/airbar-sr100v'} productImg={AirBarSR100VImg} productTitle='AirBar®' productSubtitle='SR100V' productCategory='productCategories-UVC'/>
                <ProductBox productPageHref={'/products/uvc-air-desinfection/tube-purifers/airbar-sr100h'} productImg={AirBarSR100HImg} productTitle='AirBar®'  productSubtitle='SR100H' productCategory='productCategories-UVC'/>
                <ProductBox productPageHref={'/products/uvc-air-desinfection/tube-purifers/airbar-dr250b'} productImg={AirBarDR250BImg} productTitle='AirBar®'  productSubtitle='DR250B' productCategory='productCategories-UVC'/>
                <ProductBox productPageHref={'/products/uvc-air-desinfection/tube-purifers/airbar-dr250v'} productImg={AirBarDR250VImg} productTitle='AirBar®'  productSubtitle='DR250V' productCategory='productCategories-UVC'/>
                <ProductBox productPageHref={'/products/uvc-air-desinfection/tube-purifers/airbar-dr250h'} productImg={AirBarDR250HImg} productTitle='AirBar®'  productSubtitle='DR250H' productCategory='productCategories-UVC'/>
            </div>
        </div>
        <Footer/>
        </>
    );
}

export default TubePurifiers;