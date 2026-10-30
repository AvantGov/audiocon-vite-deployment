// depends 
import { Routes, Route } from "react-router";

// pages
import Brands from "./Pages/Brands/_Brands";
import Careers from "./Pages/Careers/_Careers";
import ContactIndex from "./Pages/Contact/ContactIndex";
import Home from "./Pages/Home/_Home";
// import ProjectsIndex from "./Pages/Projects/ProjectsIndex";
import ServicesIndex from "./Pages/Services/ServicesIndex";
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
          <Route path="/services/*" element={<ServicesIndex />} />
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
