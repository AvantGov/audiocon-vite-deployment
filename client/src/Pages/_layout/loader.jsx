// depends 

// css 
import '../../CSS/_layout/loader.css'

export default function Loader(height = '0', width = '0') {

    return(
        <div className={`loader h-${height} w-${width}`}></div>
    )
}