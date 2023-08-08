// import React from "react";
import { Document, Page } from "react-pdf";

const ProfileDisplay = () => {
  return (
    <Document
      file={`https://drive.google.com/file/d/1caYj3ewufLasgQJ6xdisszWAK-d62LNW/view?usp=sharing`}
    >
      <Page />
    </Document>
  );
};

export default ProfileDisplay;
