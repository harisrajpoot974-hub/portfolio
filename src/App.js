// src/App.js
import React from "react";
import Header from "./components/Header";
import LandingSection from "./components/LandingSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer"; // ✅ Import Footer
import { Box } from "@chakra-ui/react";

function App() {
  return (
    <Box>
      <Header />
      <main>
        <LandingSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer /> {/* ✅ Added Footer here */}
    </Box>
  );
}

export default App;
