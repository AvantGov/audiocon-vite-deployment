import LazyImage from "../_layout/image/LazyImage";

export default function Careers() {

    return (
        <div id='Careers' className="flex flex-col items-center justify-around gap-y-8 p-24">
            <h3 className="text-5xl font-bold">Careers</h3>
                <div className="flex flex-col gap-4 font-light w-3/4">
                    <div>We are always looking for new experts to join our team. If you want to work with products at the forefront of AV and automation technologies, send us a resume at <a href="mailto:info@audiocontractorsllc.com" target="_blank" rel="nopener noreferrer" className="text-primary-blue-400 hover:underline">info@audiocontractorsllc.com</a> </div>
                    <div>Available benefits include Health Insurance, Sign On Bonus, Retirement Planning, Paid Holiday + PTO, Cell Phone Reimbursement, and more.</div>
                    <div>Variety of paid training and vendor certifications opportunities available on the job.</div>
                </div>
            <LazyImage
                src="/hero.jpg"
                alt="Audio Contractors project"
                className="w-3/4 mx-auto aspect-[1242/699]"
            />
        </div>
    )
}