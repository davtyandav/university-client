import {useEffect, useState} from "react";
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/pages/Slider.css";

const SLIDE_DURATION_MS = 5000;

const slides = [
    {
        image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1600&auto=format&fit=crop",
        titleKey: "slider.s1Title",
        descKey: "slider.s1Desc"
    },
    {
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop",
        titleKey: "slider.s2Title",
        descKey: "slider.s2Desc"
    },
    {
        image: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?q=80&w=1600&auto=format&fit=crop",
        titleKey: "slider.s3Title",
        descKey: "slider.s3Desc"
    },
];

export default function Slider() {
    const {t} = useTranslation();
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, SLIDE_DURATION_MS);

        return () => clearInterval(interval);
    }, []);

    const {image, titleKey, descKey} = slides[index];

    return (
        <div className="slider-container">
            <div className="slider">
                <img src={image} alt="slide"/>
                <div className="slider-shade"/>
                <div className="slider-content">
                    <h1>{t(titleKey)}</h1>
                    <p>{t(descKey)}</p>
                    <button>{t('slider.explore')}</button>
                </div>
                <div className="slider-dots">
                    {slides.map((slide, i) => (
                        <div
                            key={slide.titleKey}
                            onClick={() => setIndex(i)}
                            className={`dot ${i === index ? "dot-active" : "dot-inactive"}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
