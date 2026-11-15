// depends 

// css 

export default function Copyright() {

    return (
        <div id="Copyright" className=" w-full py-8 font-bold text-xl flex flex-col lg:flex-row justify-between items-center border-t border-white/35 border-dashed">
            <div>
                Copyright Audio Contractors LLC. 2026
            </div>
            <div className="flex items-center justify-around p-4 text-center">
                code and design by <a 
                    href="https://avantgov.club/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-primary-blue-500 font-bold bg-contrast-pink-500 px-4 py-2 m-2 rounded-2xl transition duration-150 hover:text-contrast-pink-500 hover:border-contrast-pink-500 hover:bg-transparent border border-transparent"
                >avantgov</a>
            </div>
        </div>
    )
}