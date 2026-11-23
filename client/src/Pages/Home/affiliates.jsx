// depends 

// css 

export default function Affiliates() {

    return(
        <div id="Affiliates" className="w-full h-full py-8 p-6 lg:p-12 flex flex-col lg:flex-row items-center justify-around bg-primary-blue-300">
            <div className="w-full h-full lg:w-3/5 mb-12 lg:mb-0 flex items-center justify-around lg:items-start">
                <a href="https://www.linkedin.com/company/audio-contractors-llc/" target="_blank" rel="noopener noreferrer" className="w-1/3 h-full flex items-center justify-center lg:justify-start">
                    <img src="/linkedin.svg" className="w-20 h-20 border-2 rounded-2xl transition duration-250 hover:bg-contrast-pink-500" />
                </a>
                
                <a href="https://www.facebook.com/audiocontractors/" target="_blank" rel="noopener noreferrer" className="w-1/3 h-full flex items-center justify-center lg:justify-start">
                    <img src="/facebook.svg" className="w-20 h-20 border-2 rounded-full border-transparent transition duration-250 hover:bg-contrast-pink-500" />
                </a>
                
                <a href="https://www.bbb.org/us/wi/oregon/profile/electronic-equipment-dealers/audio-contractors-llc-0694-14038344" target="_blank" rel="noopener noreferrer" className="w-1/3 h-full flex items-center justify-center lg:justify-start">
                    <img src="/bbb.svg" className="w-20 h-20 border-2 rounded-full border-transparent transition duration-250 hover:bg-contrast-pink-500" />
                </a>            
            
            </div>
            
            <div className="w-3/4 lg:w-2/5 h-full flex flex-col md:flex-row items-center justify-between">
                <img src="/madison_builders.svg" className="w-full h-full lg:w-1/2 lg:h-1/2 p-4 grayscale"/>
                <img src="/control4-platinum-dealer.png" className="w-1/4 h-1/4 md:w-1/6 md:h-1/6 grayscale"/>
            </div> 
        </div>
    )
};