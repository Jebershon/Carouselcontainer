import { createElement } from "react";

import { HelloWorldSample } from "./components/HelloWorldSample";
import "./ui/Carouselcontainer.css";

export function Carouselcontainer(props) {
    return <HelloWorldSample {...props} />;
}
