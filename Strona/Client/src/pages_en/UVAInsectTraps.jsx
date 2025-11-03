import React from "react";
import Header from "../components_en/Header";
import Footer from "../components_en/Footer";
import ProductBox from "../components_en/ProductBox";
import TitleSection from "../components_en/TitleSection";
import '../styles/ProductCategories.css';
import '../styles/App.css';
import UVATubesImg from '../graphics/products/UVA_tubes.jpg';
import InsectTrapImg from '../graphics/products/InsectTrap.jpg';

function UVAInsectTraps () {
    return(
        <>
        <Header/>
        <TitleSection h1={'UVA INSECT TRAPS'} h2={''} height='300px'/>
        <div className='productCategories-secondSection'>
            <div id='productCategories-productsGrid'>
                <ProductBox productPageHref={'/products/uva-insect-traps/uva-tubes'} productImg={UVATubesImg} productTitle='UVA LED tubes' productCategory='productCategories-UVA'/>
                <ProductBox productPageHref={'/products/uva-insect-traps/insect-trap'} productImg={InsectTrapImg} productTitle='Insect Trap' productCategory='productCategories-UVA'/>
            </div>
        </div>
        <Footer/>
        </>
    );
}

export default UVAInsectTraps;