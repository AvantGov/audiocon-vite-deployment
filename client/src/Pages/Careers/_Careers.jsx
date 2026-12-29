import LazyImage from "../_layout/image/LazyImage";

export default function Careers() {

    return (
        <div id='Careers' className="bg-linear-to-b from-primary-blue-800 to-primary-blue-900">
            
            <div className="p-12 flex flex-col gap-4 bg-black/50 shadow-sm shadow-black/10"> 
                <h3 className="font-bold text-5xl text-shadow-black/50 text-shadow-xs text-center">Careers</h3>
            </div>

            <div className="p-24">

                <div className="flex bg-black/30 h-150">

                    <div className="p-12 flex flex-col justify-center gap-5 backdrop-blur-xl"> 
                        <div className="p-4 flex flex-col gap-4 text-lg font-bold">
                            <div>We are always looking for new experts to join our team. If you want to work with products at the forefront of AV and automation technologies, send us a resume at <a href="mailto:info@audiocontractorsllc.com" target="_blank" rel="nopener noreferrer" className="text-primary-blue-400 hover:underline">info@audiocontractorsllc.com</a> </div>
                            <div>Available benefits include Health Insurance, Sign On Bonus, Retirement Planning, Paid Holiday + PTO, Cell Phone Reimbursement, and more.</div>
                            <div>Variety of paid training and vendor certifications opportunities available on the job.</div>
                        </div>
                    </div>

                    <LazyImage
                        src="https://imagedelivery.net/rpS5WjBdELVvj2iH8_wiuw/ebbaff40-8772-445f-bb32-b578043a2c00/public"
                        alt="Audio Contractors project"
                        className="w-3/4 mx-auto aspect-[1242/699]"
                    />

                </div>

            </div>

        </div>
    )
}