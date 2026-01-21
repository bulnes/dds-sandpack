import { useState } from "react";
import { DDSButton, DDSLoadingIndicator } from "@dds/react";

export default function App() {
 const [isOpened, setOpen] = useState(false);
const showOverlay = () => {
  setOpen(true);
  setTimeout(() => {
    setOpen(false);
  }, 2000);
};

return (
  <>
    <DDSButton onClick={showOverlay}>Launch 2-Second Overlay</DDSButton>
    <DDSLoadingIndicator overlay={true} open={isOpened}>
      Label
    </DDSLoadingIndicator>
  </>
);
}
