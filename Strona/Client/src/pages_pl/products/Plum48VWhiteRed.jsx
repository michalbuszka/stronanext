import React from "react";
import Header from "../../components_pl/Header";
import Footer from "../../components_pl/Footer";
import TitleSection from "../../components_en/TitleSection";
import '../../styles/ProductCategories.css';
import '../../styles/App.css';

import dimensionsIconImg from '../../graphics/icons/dimensionsIcon.png';
import powerIconImg from '../../graphics/icons/powerIcon.jpg';
import CE_IconImg from '../../graphics/icons/CE_icon.png';
import weightIcon from '../../graphics/icons/weightIcon.jpg';
import plum48VWhiteImg from '../../graphics/products/plum-48v-white.jpg';
import ProductSlider from "../../components_en/ProductSlider";


function Plum48VWhiteRed () {
    return(
        <>
            <Header/>
            <TitleSection h1={'Plum 48V White + Blue - Plum biało-czerwony'} h2={''} height='300px'/>
            <div className='productCategories-secondSection'>
            <div className='productCategories-productPageContainer'>
                <h3>Nadaje się do każdego rodzaju hodowli</h3>
                <div className='productCategories-descriptionAndParameters'>
                    <div className='productCategories-description'>
                            <ul className="productCategories-secondSectionList">
                                <li>Biało-czerwona lampa z płynną regulacją jasności</li>
                                <li>Możliwość ustawienia intensywności jasności od 0 do 100%</li>
                                <li>Wysoki stopień odporności na kurz i wodę</li>
                                <li>Przewody zaciskowe umożliwiające szybki montaż bez ingerencji w wnętrze lampy</li>
                                <li>Czerwone światło stosowane w kurniku pozwala zmniejszyć zachowania kanibalistyczne ptaków, a także redukuje agresję, dziobanie piór innych ptaków i zmniejsza intensywność walk hierarchicznych. Dodatkowo czerwone światło istotnie wspomaga zdolność znoszenia jaj przez kury.</li>
                            </ul>
                    </div>
                    <ProductSlider productImages={[plum48VWhiteImg]}/>
                </div>
                <div className='productCategories-productParameters'>
                        <div className='productCategories-productParametersBox'>
                            <img className='productParametersIcon' src={dimensionsIconImg} alt='icon'/>
                            <p>Wymiary:</p>
                            <p>H: 117mm</p>
                            <p>W: 125mm</p>
                            <p>D: 183mm</p>
                        </div>
                        <div className='productCategories-productParametersBox'>
                            <img className='productParametersIcon' src={weightIcon} alt='icon'/>
                            <p>Waga: 314g</p>
                            <p>Ściemnialna</p>
                        </div>
                        <div className='productCategories-productParametersBox'>
                            <img className='productParametersIcon' src={powerIconImg} alt='icon'/>
                            <p>Napięcie znamionowe: 48V DC</p>
                            <p>Moc: 9.3W white, 3,3W red</p>
                            <p>IP69 (IEC 60529)</p>
                            <p>Żywotność źródła świata: LED 50 tys. godzin</p>
                            <p>Parametry świetlne: 1080lm white, 135lm czerwony, biały 3000K</p>
                            <p>Biały 3000K</p>
                            <p>Czerwony 630nm</p>
                            <p>Kąt rozsyłu 200°</p>
                            <p>CRI: 80</p>
                        </div>
                        <div className='productCategories-productParametersBox'>
                            <p>Standardy:</p>
                            <p>Bezpieczeństwo EN 60598-1, EN 62471</p>
                            <p>Lampa spełnia wymogi bezpieczeństwa zgodnie z przepisami normy IEC 62560</p>
                            <p>Lampa spełnia wymogi bezpieczeństwa w zakresie temperatur pracy: -10 do 40˚C  </p>
                            <img className='productParametersIcon' src={CE_IconImg} alt='icon'/>
                        </div>
                </div>
                </div>
            </div>
        <Footer/>
        </>
    );
}

export default Plum48VWhiteRed;