import { createElement } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";

export function preview(props) {
    return <HelloWorldSample {...props} />;
}

export function getPreviewCss() {
    return require("./ui/Carouselcontainer.css");
}
