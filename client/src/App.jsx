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
// import ProjectsIndex from "./Pages/Projects/ProjectsIndex";
import CategoryServicesIndex from "./Pages/Services/CategoryServicesIndex";
import ServicesShow from './Pages/Services/ServicesShow';
import Team from "./Pages/Team/_Team";
import TOBIndex from "./Pages/TOB/TOBIndex";
// TODO: payments
// TODO: 404 page 


// layout 
import Nav from "./Pages/_layout/nav";
import Footer from "./Pages/_layout/footer";

// css
import './App.css'



function App() { 

  return (
      <div id="App" className="w-full h-full">
        <Nav />
        <Routes>
          <Route index element={<Home />} />
          <Route path="/brands/*" element={<Brands />} />
          <Route path="/careers/*" element={<Careers />} />
          <Route path="/contact/*" element={<ContactIndex />} />
          <Route path="/contact/sales" element={<ContactSales />} />
          <Route path="/contact/support" element={<ContactSupport />} />
          <Route path="/contact/custom-network" element={<CustomizeNetwork />} />
          <Route path="/services" element={<CategoryIndex />} />
          <Route path="/services/:category" element={<CategoryServicesIndex />} />
          <Route path="/services/:category/:service" element={<ServicesShow />} />
          <Route path="/team/*" element={<Team />} />
          <Route path="/tob/*" element={<TOBIndex />} />
          {/* <Route path="/projects/*" element={<ProjectsIndex />} /> */}

          {/* 
            home 
            careers
            contact
              getting started form 
              contact sales 
              contact support 
            team  
            services 
              residential 
              commercial 
              home technology 
            brands 
            TOB 
              TOB guides 
            Projects 
              project view 
          */}

        </Routes>
        <Footer />
      </div>
  )
}

export default App
