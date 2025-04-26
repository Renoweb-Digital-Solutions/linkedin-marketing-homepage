import Headings from "./shared/Headings"
import InfiniteSlider from "./shared/InfiniteSlider"

const images = [
    '/ResultPort_1.png',
    '/ResultPort_2.png',
    '/ResultPort_3.png',
    '/ResultPort_4.png',
    '/ResultPort_5.png',
    '/ResultPort_6.png',
    '/ResultPort_7.png',
    '/ResultPort_8.png',
    '/ResultPort_9.png',
    '/ResultPort_10.png',
    '/ResultPort_11.png',
]

const Results = () => {
    return (
        <div className="pt-15">
            <Headings classname="px-5 md:px-0">Our Results</Headings>
            <div className='my-10 '>
                <InfiniteSlider images={images} />
            </div>
        </div>
    )
}

export default Results