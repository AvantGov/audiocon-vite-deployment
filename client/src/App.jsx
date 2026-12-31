// depends 
import { Routes, Route } from "react-router";

// pages
import Brands from "./Pages/Brands/_Brands";
import Careers from "./Pages/Careers/_Careers";
import CategoryIndex from "./Pages/Services/CategoryIndex";
import ContactIndex from "./Pages/Contact/ContactIndex";
import ContactSales from "./Pages/Contact/ContactSales";
import ContactSupport from "./Pages/Contact/ContactSupport";
import CustomizeNetwork from "./Pages/Contact/CustomizeNetwork";
import Home from "./Pages/Home/_Home";
import ProjectsIndex from "./Pages/Projects/ProjectsIndex";
import ProjectShow from "./Pages/Projects/ProjectShow";

import CategoryServicesIndex from "./Pages/Services/CategoryServicesIndex";
import ServiceShow from "./Pages/Services/ServiceShow.jsx";
import Team from "./Pages/Team/_Team";
// import TOBIndex from "./Pages/TOB/TOBIndex";
// TODO: payments
import NotFound from "./Pages/_layout/NotFound.jsx";


// layout 
import Nav from "./Pages/_layout/navigation/nav.jsx";
import Footer from "./Pages/_layout/footer/footer.jsx";
import ContactFloater from "./Pages/_layout/ContactFloater.jsx";

// css
import './App.css'



function App() { 

  return (
      <div id="App" className="w-full h-full bg-primary-blue-700">
        {/* <Nav /> */}
        <Nav />
        <Routes>
          <Route index element={<Home />} />
          <Route path="/brands/*" element={<Brands />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact/*" element={<ContactIndex />} />
          <Route path="/contact/sales" element={<ContactSales />} />
          <Route path="/contact/support" element={<ContactSupport />} />
          <Route path="/contact/custom-network" element={<CustomizeNetwork />} />
          <Route path="/services" element={<CategoryIndex />} />
          <Route path="/services/:category" element={<CategoryServicesIndex />} />
          <Route path="/services/:category/:service" element={<ServiceShow />} />
          <Route path="/team/*" element={<Team />} />
          {/* <Route path="/tob/*" element={<TOBIndex />} /> */}
          <Route path="/projects" element={<ProjectsIndex />} />
          <Route path="/projects/:project_id" element={<ProjectShow />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <ContactFloater />
      </div>
  )
}

export default App
