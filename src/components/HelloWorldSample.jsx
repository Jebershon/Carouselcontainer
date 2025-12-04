import { createElement } from "react";
import AliceCarousel from "react-alice-carousel";

export function HelloWorldSample(props) {
    const {
        arrows,
        dots,
        autoplay,
        autoplaySpeed,
        infinite,
        fade,
        animationDuration,
        draggable,
        slideList
    } = props;

    // Convert slide list to carousel items
    const items = slideList?.map((slide, index) => (
        <div className="carousel-slide-opt" key={index}>
            {/* Render slide content */}
            {slide.content}
        </div>
    )) ?? [];

    return (
        <div className="carousel-wrapper-opt">
            <AliceCarousel
                items={items}

                // Options from XML
                autoPlay={autoplay}
                autoPlayInterval={autoplaySpeed}
                infinite={infinite}
                animationDuration={animationDuration}

                // Alice Carousel flags
                mouseTracking={draggable}
                disableDotsControls={!dots}
                disableButtonsControls={!arrows}

                // Fade support (AliceCarousel → animationType)
                animationType={fade ? "fadeout" : "slide"}
            />
        </div>
    );
}
